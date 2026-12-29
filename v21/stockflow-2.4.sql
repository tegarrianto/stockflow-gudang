-- StockFlow 2.4, after 2.3. Additive upgrade. Existing inventory is untouched.
begin;
set local lock_timeout='5s';
alter table public.variants add column if not exists archived_at timestamptz,
 add column if not exists sf_catalog_rev bigint not null default 0;
alter table public.stock_counts add column if not exists sf_batch_id uuid;
create index if not exists sf24_count_batch on public.stock_counts(counted_by,sf_batch_id) where sf_batch_id is not null;
create index if not exists sf24_pending_variant on public.stock_counts(variant_id) where status='pending';

-- Keep older clients from moving archived stock or submitting late counts.
create or replace function public.sf24_guard() returns trigger
language plpgsql security definer set search_path='' as $$
declare a timestamptz; s bigint;
begin
 if tg_table_name='stock_counts' then
   select archived_at,stock into a,s from public.variants where id=new.variant_id for update;
   if not found or a is not null then raise exception 'SKU tidak aktif. Perbarui katalog.'; end if;
   if new.snapshot_qty<>s then raise exception 'Stok berubah. Hitung ulang.'; end if;
   if exists(select 1 from public.stock_counts where variant_id=new.variant_id and status='pending') then
     raise exception 'SKU ini masih menunggu persetujuan opname.';
   end if;
 elsif old.archived_at is not null then
   raise exception 'Pulihkan SKU dari arsip terlebih dahulu.';
 end if;
 return new;
end $$;
revoke all on function public.sf24_guard() from public,anon,authenticated;
create or replace trigger sf24_protect_archive before update of stock,sf_bins,location,last_verified_at on public.variants
 for each row execute function public.sf24_guard();
create or replace trigger sf24_check_count before insert on public.stock_counts
 for each row execute function public.sf24_guard();

create or replace function public.sf24_catalog(p_id uuid,p_rev bigint,p_edit jsonb)
returns void language plpgsql security definer set search_path='' as $$
declare v public.variants%rowtype; p public.products%rowtype; op text:=p_edit->>'op';
 nm text:=btrim(p_edit->>'name'); cat text:=btrim(coalesce(p_edit->>'category','')); lbl text:=btrim(p_edit->>'label');
begin
 if public.my_role() is distinct from 'leader' then raise exception 'Hanya Leader yang bisa mengelola katalog.'; end if;
 select * into v from public.variants where id=p_id for update;
 if not found or p_rev is distinct from v.sf_catalog_rev then raise exception 'Katalog berubah. Perbarui lalu coba lagi.'; end if;
 if op='edit' and v.archived_at is null then
   select * into p from public.products where id=v.product_id for update;
   if p.name is distinct from (p_edit->>'original_name') or p.category is distinct from (p_edit->>'original_category') then
    raise exception 'Produk sudah diedit. Perbarui sebelum menyimpan.';
   end if;
   if coalesce(length(nm),0) not between 1 and 120 or length(cat)>80 or coalesce(length(lbl),0) not between 1 and 120
      or coalesce(p_edit->>'minimum','') !~ '^[0-9]{1,9}$' then raise exception 'Cek nama, varian, kategori dan stok minimum.'; end if;
   if exists(select 1 from public.products where id<>p.id and lower(btrim(name))=lower(nm)) then raise exception 'Nama produk sudah dipakai.'; end if;
   if exists(select 1 from public.variants where id<>v.id and product_id=p.id and lower(btrim(label))=lower(lbl)) then raise exception 'Varian sudah ada. Cek juga arsip.'; end if;
   update public.products set name=nm,category=cat where id=p.id;
   update public.variants set label=lbl,minimum_stock=(p_edit->>'minimum')::bigint,sf_catalog_rev=sf_catalog_rev+1 where id=v.id;
 elsif op='archive' and v.archived_at is null then
   if v.stock<>0 then raise exception 'Stok harus nol sebelum diarsipkan.'; end if;
   if exists(select 1 from public.stock_counts where variant_id=v.id and status='pending') then raise exception 'Selesaikan opname SKU ini terlebih dahulu.'; end if;
   update public.variants set archived_at=now(),sf_catalog_rev=sf_catalog_rev+1 where id=v.id;
 elsif op='restore' and v.archived_at is not null then
   update public.variants set archived_at=null,sf_catalog_rev=sf_catalog_rev+1 where id=v.id;
 else raise exception 'Status SKU berubah. Perbarui katalog.'; end if;
end $$;

-- Validate an entire count together. Approval still uses review_count for each SKU.
create or replace function public.sf24_counts(p_rows jsonb,p_request uuid,p_note text)
returns integer language plpgsql security definer set search_path='' as $$
declare row_data jsonb; v public.variants%rowtype; prev int; memo text:=left(coalesce(p_note,''),250);
begin
 if coalesce(public.my_role(),'') not in ('staff','leader') or p_request is null then raise exception 'Akses ditolak'; end if;
 if jsonb_typeof(p_rows) is distinct from 'array' or jsonb_array_length(p_rows) not between 1 and 100 then raise exception 'Pilih 1–100 SKU.'; end if;
 if exists(select 1 from jsonb_array_elements(p_rows) x where coalesce(x->>'qty','') !~ '^[0-9]{1,9}$' or coalesce(x->>'stock','') !~ '^[0-9]{1,18}$' or x->>'id' is null)
   or (select count(distinct (x->>'id')::uuid) from jsonb_array_elements(p_rows) x)<>jsonb_array_length(p_rows)
   then raise exception 'Cek jumlah fisik atau SKU ganda.'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_request::text,24));
 select count(*) into prev from public.stock_counts where counted_by=auth.uid() and sf_batch_id=p_request;
 if prev>0 then
   if prev<>jsonb_array_length(p_rows) or exists(select 1 from jsonb_array_elements(p_rows) x where not exists(
    select 1 from public.stock_counts c where c.sf_batch_id=p_request and c.counted_by=auth.uid() and c.variant_id=(x->>'id')::uuid
      and c.counted_qty=(x->>'qty')::bigint and c.snapshot_qty=(x->>'stock')::bigint and c.note=memo))
    then raise exception 'ID pengajuan sudah digunakan.'; end if;
   return prev;
 end if;
 for row_data in select value from jsonb_array_elements(p_rows) order by (value->>'id')::uuid loop
   select * into v from public.variants where id=(row_data->>'id')::uuid for update;
   if not found or v.archived_at is not null then raise exception 'SKU tidak aktif. Perbarui daftar.'; end if;
   if v.stock<>(row_data->>'stock')::bigint or v.sf_rev::text is distinct from (row_data->>'rev') then
    raise exception 'Stok atau lokasi % berubah. Perbarui dan hitung ulang.',v.sku; end if;
   if exists(select 1 from public.stock_counts where variant_id=v.id and status='pending') then
    raise exception 'Opname % masih menunggu. Keluarkan SKU ini dari daftar.',v.sku; end if;
   insert into public.stock_counts(variant_id,counted_qty,snapshot_qty,counted_by,note,sf_batch_id)
   values(v.id,(row_data->>'qty')::bigint,v.stock,auth.uid(),memo,p_request);
 end loop;
 return jsonb_array_length(p_rows);
end $$;
revoke all on function public.sf24_counts(jsonb,uuid,text),public.sf24_catalog(uuid,bigint,jsonb) from public,anon;
grant execute on function public.sf24_counts(jsonb,uuid,text),public.sf24_catalog(uuid,bigint,jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
