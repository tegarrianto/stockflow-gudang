-- StockFlow 2.9.15 | Pindahkan varian. Jalankan sekali di SQL Editor proyek gudang.
-- Hanya memasang fungsi. Langkah aktivasi tidak memindahkan barang atau mengubah stok.
begin;
set local lock_timeout='5s';

-- Same product + variant identity as the catalogue, ignoring pack metadata.
create or replace function public.sf2915_key(product_name text, variant_label text)
returns text language plpgsql immutable strict set search_path='' as $$
declare
 n text:=lower(btrim(regexp_replace(product_name,'[[:space:]]+',' ','g')));
 l text:=lower(btrim(regexp_replace(variant_label,'[[:space:]]+',' ','g')));
begin
 l:=regexp_replace(l,' · [1-9][0-9]{0,8} pcs/(dus|plastik|kantong|kemasan)( · [1-9][0-9]{0,8} kantong/dus)?$','');
 if n ~ '\mkabel *(ties?|tis|tys?)\M|\mcable *ties?\M' then
  l:=regexp_replace(l,'([0-9])[,.]([0-9])','\1.\2','g');
  l:=regexp_replace(l,' *mm *[x×*] *','mm×','g');
  l:=regexp_replace(regexp_replace(l,' *mm\M','mm','g'),' */ *','/','g');
 end if;
 if n='ks' then n:='kabel spiral'; end if;
 if n='cupang' then n:='toples cupang'; end if;
 if n='toples cupang' then l:=regexp_replace(l,' (pakai|tanpa) tutup$',''); end if;
 if n='pot lulur' and l='bening' then l:='kecil natural'; end if;
 if n='kale' or n like 'botol %' then l:=regexp_replace(n,'^botol ','')||' '||l; n:='botol'; end if;
 if n='botol' then l:=regexp_replace(l,' transparan',''); end if;
 return jsonb_build_array(n,regexp_replace(l,'([0-9]) +(ml|l)\M','\1\2','g'))::text;
end $$;
revoke all on function public.sf2915_key(text,text) from public,anon,authenticated;

create or replace function public.sf2915_move(p_id uuid,p_from uuid,p_to uuid,p_rev bigint,p_expected jsonb,p_apply boolean)
returns text language plpgsql security definer set search_path='' as $$
declare
 v public.variants%rowtype; src public.products%rowtype; dst public.products%rowtype;
 markers text[]; n text; l text; part text;
begin
 if public.my_role() is distinct from 'leader' then raise exception 'Hanya Leader yang bisa memindahkan varian.'; end if;
 if p_apply is false then return 'ready'; end if;
 if p_apply is not true or p_id is null or p_from is null or p_to is null or p_to=p_from then
  raise exception 'Pilih produk tujuan yang berbeda.'; end if;

 -- Serialize with stock opening batches and concurrent catalogue edits.
 lock table public.products,public.variants in share row exclusive mode;
 select * into v from public.variants where id=p_id;
 if not found or v.product_id<>p_from or v.archived_at is not null or v.sf_catalog_rev is distinct from p_rev
    or v.label ~ '^\[SF27:' then raise exception 'Varian berubah atau tidak aktif. Perbarui katalog.'; end if;
 select * into src from public.products where id=p_from;
 select * into dst from public.products where id=p_to;
 if src.id is null or dst.id is null or
    p_expected is distinct from jsonb_build_array(src.name,src.category,dst.name,dst.category)
    then raise exception 'Produk berubah. Perbarui katalog lalu pilih lagi.'; end if;

 n:=lower(btrim(regexp_replace(dst.name,'[[:space:]]+',' ','g')));
 l:=regexp_replace(lower(btrim(regexp_replace(v.label,'[[:space:]]+',' ','g'))),
   ' · [1-9][0-9]{0,8} pcs/(dus|plastik|kantong|kemasan)( · [1-9][0-9]{0,8} kantong/dus)?$','');
 if (n in ('cupang','toples cupang') and l like '%tutup%')
    or (n in ('tutup cupang','tutup toples cupang') and l<>'datar merah')
    or (n='tutup botol' and l !~ '^(besar (hitam|putih)|kecil (hitam|putih|merah|biru tua|biru muda|hijau|kuning))$')
    or (n='pot lulur' and l like '%glossy%' and l<>'glossy putih')
    then raise exception 'Nama varian tidak cocok dengan produk tujuan. Edit namanya dulu.'; end if;

 if exists(select 1 from public.variants x join public.products p on p.id=x.product_id
   where x.id<>v.id and public.sf2915_key(p.name,x.label)=public.sf2915_key(dst.name,v.label))
   then raise exception 'Varian ini sudah ada. Periksa juga SKU yang diarsipkan.'; end if;

 -- Components cannot become their own parent or form a nested kit.
 part:=substring(dst.category from '@(STF-[0-9]+)⟧$');
 if part is not null and (part=v.sku or not exists(
   select 1 from public.variants x join public.products p on p.id=x.product_id
   where x.sku=part and x.archived_at is null and x.product_id<>dst.id and x.label !~ '^\[SF27:'
   and p.category !~ '@STF-[0-9]+⟧$' and lower(btrim(p.name)) !~ '^(botol|kale)\M|^(toples )?cupang$'))
   then raise exception 'Komponen produk tujuan tidak valid. Cek pengaturan produk.'; end if;
 if (part is not null or n ~ '^(botol|kale)\M|^(toples )?cupang$') and exists(
   select 1 from public.products p where right(p.category,length(v.sku)+2)='@'||v.sku||'⟧')
   then raise exception 'SKU masih menjadi komponen produk lain. Lepaskan kaitannya dulu.'; end if;

 markers:=array['[SF27:R:'||v.sku||']','[SF27:D:'||v.sku||']'];
 if exists(select 1 from public.variants x where x.label=any(markers) and x.product_id<>src.id)
   then raise exception 'Data retur atau rusak tidak konsisten. Periksa SKU terlebih dahulu.'; end if;
 update public.variants set product_id=dst.id,sf_catalog_rev=sf_catalog_rev+1
 where product_id=src.id and (id=v.id or label=any(markers));
 return 'moved';
end $$;
revoke all on function public.sf2915_move(uuid,uuid,uuid,bigint,jsonb,boolean) from public,anon,authenticated;
grant execute on function public.sf2915_move(uuid,uuid,uuid,bigint,jsonb,boolean) to authenticated;
notify pgrst,'reload schema';
commit;
