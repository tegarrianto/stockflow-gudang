-- StockFlow 2.9.17 · Kelola katalog. Jalankan sekali sesudah aktivasi 2.9.16.
-- Pemasangan hanya menambahkan fungsi. Tidak ada produk atau stok yang diubah.
begin;
set local lock_timeout='5s';
do $check$
begin
 if to_regprocedure('public.sf2916_import(uuid,jsonb)') is null
    or to_regclass('public.sf272_batches') is null then
  raise exception 'Aktifkan stok awal 2.7.2 dan impor katalog 2.9.16 dahulu.';
 end if;
end $check$;

-- A null expected plan only previews. Applying recomputes the complete selection
-- under the same catalogue locks as import/move. Never skip a protected row.
create or replace function public.sf2917_manage(p_action text,p_ids uuid[],p_expected jsonb)
returns jsonb language plpgsql security definer set search_path='' set lock_timeout='5s' as $fn$
declare
 parent public.products%rowtype;
 targets uuid[]; report jsonb; blocked boolean; changed integer;
begin
 perform 1 from public.profiles where user_id=auth.uid() and sf_active and role='leader' for share;
 if not found then raise exception 'Hanya Leader aktif yang bisa mengelola katalog.'; end if;
 if p_action='check' then return '{"ready":true}'::jsonb; end if;
 if p_action is null or p_action not in ('delete','archive','product')
   or coalesce(cardinality(p_ids),0)=0 or array_ndims(p_ids)<>1
   or cardinality(p_ids)<>(select count(distinct k) from unnest(p_ids) k)
   or (p_action='product' and cardinality(p_ids)<>1)
 then raise exception 'Periksa pilihan katalog.'; end if;

 if p_expected is not null then
  lock table public.products,public.variants in share row exclusive mode;
 end if;
 if p_action='product' then
  select * into parent from public.products where id=p_ids[1];
  if not found then raise exception 'Produk sudah berubah. Sinkronkan katalog.';end if;
  if exists(select 1 from public.sf272_batches b cross join lateral jsonb_array_elements(b.items) e
   where b.status='pending' and public.sf272_key(e->>'name')=public.sf272_key(parent.name))
   then raise exception 'Selesaikan kiriman stok awal untuk produk ini terlebih dahulu.'; end if;
  select coalesce(array_agg(id),'{}'::uuid[]) into targets from public.variants where product_id=parent.id;
 else
  targets:=p_ids;
 end if;

 with chosen as (
  select v.*,p.name,p.category from public.variants v join public.products p on p.id=v.product_id
    where v.id=any(targets)
 ), reviewed as (
  select v.*,case
   when v.label ~* '^\[SF27:' then 'SKU khusus retur atau barang rusak.'
   when p_action='archive' and v.archived_at is not null then 'Sudah diarsipkan.'
   when v.stock<>0 then 'Stok masih ada.'
   when exists(select 1 from public.stock_counts c where c.variant_id=v.id and c.status='pending') then 'Ada opname menunggu persetujuan.'
   when exists(select 1 from public.products p where right(p.category,length(v.sku)+2)='@'||v.sku||'⟧') then 'Dipakai sebagai komponen produk.'
   when exists(select 1 from public.variants x where x.label in ('[SF27:R:'||v.sku||']','[SF27:D:'||v.sku||']')
     and (p_action<>'archive' or x.stock<>0)) then 'Terhubung ke data retur atau rusak.'
   when exists(select 1 from public.sf272_batches b cross join lateral jsonb_array_elements(b.items) e
     where b.status='pending' and public.sf2915_key(e->>'name',e->>'label')=public.sf2915_key(v.name,v.label)) then 'Ada pengajuan stok awal.'
   when p_action='archive' then null
   when exists(select 1 from public.stock_movements m where m.variant_id=v.id) then 'Ada riwayat transaksi.'
   when v.last_verified_at is not null or exists(select 1 from public.stock_counts c where c.variant_id=v.id) then 'Ada riwayat hitung fisik.'
   when v.sf_bins is not null or exists(select 1 from public.sf_location_log l where l.variant_id=v.id) then 'Ada rincian atau riwayat lokasi.'
  end reason from chosen v
 )
 select jsonb_build_object('action',p_action,'product',case when parent.id is not null then
  jsonb_build_object('id',parent.id,'name',parent.name,'category',parent.category) end,
  'items',coalesce(jsonb_agg(jsonb_build_object('id',id,'sku',sku,'name',name,'label',label,'product_id',product_id,
   'category',category,'stock',stock,'waiting',sf_waiting,'archive',archived_at,'rev',sf_rev,'catalog',sf_catalog_rev,
   'reason',reason) order by sku),'[]'::jsonb)),coalesce(bool_or(reason is not null),false)
 into report,blocked from reviewed;
 if jsonb_array_length(report->'items')<>cardinality(targets) then
  raise exception 'Ada SKU yang tidak ditemukan. Sinkronkan katalog.'; end if;
 if p_expected is null then return report;end if;
 if report is distinct from p_expected then raise exception 'Katalog berubah. Periksa ulang pilihan sebelum melanjutkan.';end if;
 if blocked then raise exception 'Pilihan masih memuat SKU yang dilindungi.';end if;

 if p_action='archive' then
  update public.variants set archived_at=now(),sf_catalog_rev=sf_catalog_rev+1 where id=any(targets);
 else
  delete from public.variants where id=any(targets);
 end if;
 get diagnostics changed=row_count;
 if changed<>cardinality(targets) then raise exception 'Jumlah SKU berubah. Proses dibatalkan.'; end if;
 if p_action='product' then
  delete from public.products where id=parent.id;
  if not found then raise exception 'Produk sudah berubah.';end if;
 end if;
 return jsonb_build_object('done',true,'changed',changed,'action',p_action);
end $fn$;
revoke all on function public.sf2917_manage(text,uuid[],jsonb) from public,anon,authenticated;
grant execute on function public.sf2917_manage(text,uuid[],jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
