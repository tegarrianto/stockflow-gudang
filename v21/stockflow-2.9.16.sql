-- StockFlow 2.9.16 | Katalog tanpa stok. Untuk proyek tim dengan StockFlow 2.7.1 atau lebih baru.
-- Aktivasi tidak mengimpor data. Semua SKU yang sudah ada tetap seperti sebelumnya.
begin;
set local lock_timeout='5s';
alter table public.variants
 add column if not exists sf_import uuid,
 add column if not exists sf_waiting boolean not null default false;
alter table public.stock_counts add column if not exists sf_open boolean not null default false;
create index if not exists sf2916_batch on public.variants(sf_import) where sf_import is not null;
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


create or replace function public.sf2916_import(p_batch uuid,p_items jsonb)
returns integer language plpgsql security definer set search_path='' as $$
declare
 x jsonb; n integer; written integer; a text; b text; used text; keys16 text[];
begin
 if public.my_role() is distinct from 'leader' then raise exception 'Hanya Leader yang bisa mengimpor katalog.'; end if;
 if p_batch is null and p_items is null then return 0; end if;
 if p_batch is null or jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 1000 or octet_length(p_items::text)>2000000 then
  raise exception 'Pilih 1 sampai 1.000 varian.'; end if;
 n:=jsonb_array_length(p_items);
 for x in select value from jsonb_array_elements(p_items) loop
  if jsonb_typeof(x)<>'object' or not (x ?& array['name','label','category','location','min']) or
   x-array['name','label','category','location','min']::text[]<>'{}'::jsonb or
   jsonb_typeof(x->'name')<>'string' or jsonb_typeof(x->'label')<>'string' or
   jsonb_typeof(x->'category')<>'string' or jsonb_typeof(x->'location')<>'string' or
   jsonb_typeof(x->'min')<>'number' or (x->>'min') !~ '^[0-9]{1,9}$' or
   length(btrim(x->>'name')) not between 1 and 120 or length(btrim(x->>'label')) not between 1 and 120 or
   length(x->>'category')>80 or length(x->>'location')>80 or (x->>'category') ~ '[⟦⟧]' or
   concat(x->>'name',x->>'label',x->>'category',x->>'location') ~ '[[:cntrl:]]'
   then raise exception 'Cek nama, varian, lokasi, kategori dan minimum.'; end if;
  a:=lower(btrim(regexp_replace(x->>'name','[[:space:]]+',' ','g')));
  b:=lower(btrim(regexp_replace(x->>'label','[[:space:]]+',' ','g')));
  if a='' or b='' or b like '[sf27:%' or
    (a in ('toples cupang','cupang') and b like '%tutup%') or
    (a='pot lulur' and b like '%glossy%' and split_part(b,' · ',1)<>'glossy putih') or
    (a in ('tutup cupang','tutup toples cupang') and split_part(b,' · ',1)<>'datar merah') or
    (a='tutup botol' and split_part(b,' · ',1) !~ '^(besar (hitam|putih)|kecil (hitam|putih|merah|biru tua|biru muda|hijau|kuning))$')
   then raise exception 'Cek varian % / %.',a,b; end if;
 end loop;
 if exists(select 1 from jsonb_array_elements(p_items) e group by lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g')))
   having count(distinct nullif(lower(btrim(e->>'category')),''))>1) then raise exception 'Samakan kategori per produk.'; end if;
 select array_agg(public.sf2915_key(e->>'name',e->>'label')) into keys16 from jsonb_array_elements(p_items) e;
 if (select count(distinct z) from unnest(keys16) z)<>n then raise exception 'Ada varian ganda dalam file.'; end if;
 perform pg_advisory_xact_lock(272,772);
 lock table public.products,public.variants in share row exclusive mode;
 if exists(select 1 from public.variants where sf_import=p_batch) then raise exception 'Impor sudah tersimpan. Perbarui katalog.'; end if;
 select v.sku into used from public.variants v join public.products p on p.id=v.product_id
   where public.sf2915_key(p.name,v.label) in (select unnest(keys16)) limit 1;
 if found then raise exception 'SKU % sudah ada. Perbarui katalog lalu pilih file lagi.',used; end if;
 if to_regclass('public.sf272_batches') is not null then if exists(select 1 from public.sf272_batches t cross join lateral jsonb_array_elements(t.items) e
   where t.status='pending' and public.sf2915_key(e->>'name',e->>'label') in (select unnest(keys16))) then
  raise exception 'Ada varian di antrean stok awal. Tinjau kiriman tim dulu.'; end if; end if;
 if exists(select 1 from public.products p where lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g'))) in
   (select lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g'))) from jsonb_array_elements(p_items) e)
   group by lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g'))) having count(*)>1)
  then raise exception 'Ada nama produk ganda. Rapikan katalog dulu.'; end if;
 with incoming as (
  select lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g'))) nm,min(btrim(e->>'name')) product_name,max(btrim(e->>'category')) cat
   from jsonb_array_elements(p_items) e group by 1
 )
 insert into public.products(name,category) select product_name,cat from incoming i
 where not exists(select 1 from public.products p where lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g')))=i.nm);
 with inputs as (
   select p.id pid,e,pos from jsonb_array_elements(p_items) with ordinality as x(e,pos)
    join public.products p on lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g')))=lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g')))
 ), serials as (select *, nextval('public.stockflow_sku_seq')::text sn from inputs order by pos)
 insert into public.variants(product_id,sku,label,location,minimum_stock,sf_import,sf_waiting)
 select pid,'STF-'||lpad(sn,greatest(6,length(sn)),'0'),btrim(e->>'label'),btrim(e->>'location'),(e->>'min')::bigint,p_batch,true from serials;
 get diagnostics written=row_count;
 if written<>n then raise exception 'Katalog berubah. Periksa lagi.'; end if;
 return written;
end $$;

-- Prevent ordinary stock transactions and counts from using uncounted SKUs, even on older clients.
create or replace function public.sf2916_guard() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_table_name='stock_counts' then
   if (select sf_waiting from public.variants where id=new.variant_id for update) is distinct from new.sf_open then
    raise exception 'Status berubah. Buka Hitung katalog untuk SKU yang belum dihitung.'; end if;
 elsif old.sf_waiting and new.sf_waiting then
   if new.stock<>0 or new.last_verified_at is not null or new.sf_bins is not null then
    raise exception 'Hitung stok awal SKU ini terlebih dahulu.'; end if;
   if exists(select 1 from public.stock_counts where variant_id=old.id and status='pending') then
    raise exception 'Tinjau hitungan tim sebelum mengubah varian.'; end if;
 end if;
 return new;
end $$;
revoke all on function public.sf2916_guard() from public,anon,authenticated;
create or replace trigger sf2916_hold before update on public.variants for each row execute function public.sf2916_guard();
create or replace trigger sf2916_hold_count before insert on public.stock_counts for each row execute function public.sf2916_guard();

-- Save a leader's physical count directly. Staff use the existing review queue.
create or replace function public.sf2916_count(p_id uuid,p_rev bigint,p_name text,p_qty bigint,p_review uuid default null)
returns text language plpgsql security definer set search_path='' as $$
declare
 v public.variants%rowtype; c public.stock_counts%rowtype; r text:=public.my_role(); me uuid:=auth.uid();
begin
 if coalesce(r,'') not in ('leader','staff') or (p_review is not null and r<>'leader') then raise exception 'Akses ditolak.'; end if;
 if p_qty is null or p_qty not between 0 and 999999999 then raise exception 'Periksa jumlah fisik.'; end if;
 if p_review is not null then
  select * into c from public.stock_counts where id=p_review and variant_id=p_id and sf_open and status='pending' for update;
  if not found or c.counted_qty<>p_qty then raise exception 'Hitungan sudah ditinjau atau berubah. Perbarui daftar.'; end if;
 end if;
 select * into v from public.variants where id=p_id for update;
 if not found or not v.sf_waiting or v.archived_at is not null or v.stock<>0 or v.sf_catalog_rev is distinct from p_rev or
    p_name is distinct from (select name from public.products where id=v.product_id)
 then raise exception 'SKU sudah dihitung atau berubah. Perbarui daftar.'; end if;
 if p_review is null then
  insert into public.stock_counts(variant_id,counted_qty,snapshot_qty,counted_by,note,sf_open)
   values(v.id,p_qty,0,me,'Hitung awal katalog',true) returning * into c;
  if r='staff' then return 'pending'; end if;
 end if;
 update public.variants set stock=p_qty,sf_waiting=false,last_verified_at=now(),sf_catalog_rev=sf_catalog_rev+1 where id=v.id;
 if p_qty>0 then
  insert into public.stock_movements(variant_id,kind,delta,balance_after,actor_id,note,request_id)
    values(v.id,'OPENING',p_qty,p_qty,c.counted_by,'Hitung awal katalog',c.id);
 end if;
 update public.stock_counts set status='approved',reviewed_by=me,reviewed_at=now() where id=c.id;
 return 'approved';
end $$;
revoke all on function public.sf2916_import(uuid,jsonb),public.sf2916_count(uuid,bigint,text,bigint,uuid) from public,anon,authenticated;
grant execute on function public.sf2916_import(uuid,jsonb),public.sf2916_count(uuid,bigint,text,bigint,uuid) to authenticated;
notify pgrst,'reload schema';
commit;
