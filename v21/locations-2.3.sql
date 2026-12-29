-- StockFlow 2.3 | jalankan sekali pada proyek StockFlow yang sudah memakai v2.1.
-- Tidak mengubah saldo atau lokasi lama. NULL = lokasi sederhana, {} = rinci tanpa alokasi.
begin;
alter table public.variants add column if not exists sf_bins jsonb,
 add column if not exists sf_rev bigint not null default 0;
alter table public.stock_batches add column if not exists sf_plan jsonb;

create table if not exists public.sf_location_log (
 id uuid primary key default gen_random_uuid(),
 variant_id uuid not null references public.variants(id),
 actor_id uuid references public.profiles(user_id),
 created_at timestamptz not null default now(),
 action text not null, src text, dst text, qty bigint,
 stock bigint not null, previous jsonb, current_map jsonb
);
create index if not exists sf_location_history on public.sf_location_log(variant_id,created_at desc);
alter table public.sf_location_log enable row level security;
revoke all on public.sf_location_log from public,anon,authenticated;
grant select on public.sf_location_log to authenticated;
drop policy if exists sf_location_read on public.sf_location_log;
create policy sf_location_read on public.sf_location_log for select to authenticated using (public.my_role() in ('leader','staff'));

-- Guard applies to stock counts, older clients and all new location operations.
create or replace function public.sf23_guard() returns trigger
language plpgsql security definer set search_path='' as $$
declare assigned numeric; n int; unique_n int;
begin
 if new.stock=old.stock and new.location=old.location and new.sf_bins is not distinct from old.sf_bins then return new; end if;
 new.sf_rev:=old.sf_rev+1;
 if new.sf_bins is null then return new; end if;
 if jsonb_typeof(new.sf_bins)<>'object' or new.location<>'' then raise exception 'Rincian tidak valid'; end if;
 if exists(select 1 from jsonb_each(new.sf_bins) e
   where e.key<>btrim(e.key) or length(e.key) not between 1 and 80 or e.key ~ '[[:cntrl:]]'
   or lower(e.key)='belum ditempatkan' or jsonb_typeof(e.value)<>'number' or e.value::text !~ '^[1-9][0-9]{0,14}$')
 then raise exception 'Cek nama lokasi dan jumlah unit'; end if;
 select count(*),count(distinct lower(key)),coalesce(sum(value::bigint),0)
 into n,unique_n,assigned from jsonb_each_text(new.sf_bins);
 if n>50 or n<>unique_n then raise exception 'Maksimal 50 lokasi dengan nama berbeda'; end if;
 if assigned>new.stock then
  if new.stock<old.stock and new.sf_bins=old.sf_bins then
   -- No reliable source after an older client or physical count lowered the total.
   insert into public.sf_location_log(variant_id,actor_id,action,stock,previous,current_map)
    values(new.id,auth.uid(),'reset',new.stock,old.sf_bins,'{}');
   new.sf_bins:='{}';
  else raise exception 'Jumlah di lokasi melebihi total stok'; end if;
 end if;
 return new;
end $$;
revoke all on function public.sf23_guard() from public,anon,authenticated;
drop trigger if exists sf23_guard on public.variants;
create trigger sf23_guard before update of sf_bins,location,stock on public.variants
 for each row execute function public.sf23_guard();

-- A revision check makes stale writes and accidental double taps harmless.
create or replace function public.sf23_location(p_variant_id uuid,p_rev bigint,p_change jsonb)
returns bigint language plpgsql security definer set search_path='' as $$
declare v public.variants%rowtype; b jsonb; loc_name text; src text; dst text; q bigint; available bigint; rev bigint; op text:=p_change->>'op';
begin
 if coalesce(public.my_role(),'') not in ('leader','staff') then raise exception 'Akses ditolak'; end if;
 select * into v from public.variants where id=p_variant_id for update;
 if not found or v.sf_rev is distinct from p_rev then raise exception 'Stok atau lokasi berubah. Tutup dan perbarui dulu.'; end if;
 if op='set' then
  loc_name:=btrim(coalesce(p_change->>'label',''));
  if length(loc_name)>80 or loc_name ~ '[[:cntrl:]]' then raise exception 'Nama lokasi tidak valid'; end if;
  b:=nullif(p_change->'bins','null'::jsonb);
 elsif op='transfer' then
  src:=btrim(p_change->>'from');dst:=btrim(p_change->>'to');q:=(p_change->>'qty')::bigint;
  if v.sf_bins is null or src is null or dst is null or lower(src)=lower(dst) or q is null or q<=0 then raise exception 'Cek asal, tujuan dan jumlah'; end if;
  b:=v.sf_bins;loc_name:='';
  if src='' then
   select v.stock-coalesce(sum(value::bigint),0) into available from jsonb_each_text(b);
  else available:=coalesce((b->>src)::bigint,0); end if;
  if q>available then raise exception 'Stok di lokasi asal tidak cukup'; end if;
  if src<>'' then b:=case when q=available then b-src else jsonb_set(b,array[src],to_jsonb(available-q)) end; end if;
  if dst<>'' then b:=jsonb_set(b,array[dst],to_jsonb(coalesce((b->>dst)::bigint,0)+q)); end if;
 else raise exception 'Operasi tidak dikenal'; end if;
 if v.location=loc_name and v.sf_bins is not distinct from b then return v.sf_rev; end if;
 update public.variants set location=loc_name,sf_bins=b where id=v.id returning sf_rev into rev;
 insert into public.sf_location_log(variant_id,actor_id,action,src,dst,qty,stock,previous,current_map)
 values(v.id,auth.uid(),op,src,dst,q,v.stock,coalesce(v.sf_bins,to_jsonb(v.location)),coalesce(b,to_jsonb(loc_name)));
 return rev;
end $$;

-- Apply shelf and global stock atomically, including batches mixing simple and detailed SKUs.
create or replace function public.sf23_stock(p_items jsonb,p_request_id uuid,p_note text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare item jsonb; v public.variants%rowtype; batch public.stock_batches%rowtype; q bigint; z text; avail bigint; result_data jsonb; plan jsonb;
begin
 if coalesce(public.my_role(),'') not in ('leader','staff') or p_request_id is null then raise exception 'Akses ditolak'; end if;
 if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 100 then raise exception 'Pilih 1 sampai 100 varian'; end if;
 plan:=jsonb_build_array(p_items,p_note);
 perform pg_advisory_xact_lock(hashtextextended(p_request_id::text,0));
 select * into batch from public.stock_batches where request_id=p_request_id;
 if found then
  if batch.actor_id<>auth.uid() or batch.sf_plan is distinct from plan then raise exception 'ID transaksi sudah dipakai'; end if;
  return batch.result;
 end if;
 for item in select value from jsonb_array_elements(p_items) order by value->>'variant_id' loop
  if (item->>'variant_id') is null or coalesce(item->>'kind','') not in ('IN','OUT') or coalesce(item->>'qty','') !~ '^[1-9][0-9]{0,8}$' then raise exception 'Data transaksi tidak valid'; end if;
  select * into v from public.variants where id=(item->>'variant_id')::uuid for update;
  if not found then raise exception 'Varian tidak ditemukan'; end if;
  if v.sf_bins is null and not(item ? 'zone') then continue; end if;
  z:=item->>'zone'; q:=(item->>'qty')::bigint;
  if v.sf_bins is null or z is null or v.sf_rev::text is distinct from (item->>'rev') then raise exception 'Lokasi % berubah. Perbarui lalu pilih lagi.',v.sku; end if;
  if item->>'kind'='OUT' then
   if z='' then select v.stock-coalesce(sum(value::bigint),0) into avail from jsonb_each_text(v.sf_bins);
   else avail:=coalesce((v.sf_bins->>z)::bigint,0); end if;
   if avail<q then raise exception 'Stok % di lokasi asal tidak cukup',v.sku; end if;
   if z<>'' then
    update public.variants set sf_bins=case when q=avail then sf_bins-z else jsonb_set(sf_bins,array[z],to_jsonb(avail-q)) end where id=v.id;
   end if;
  end if;
 end loop;
 result_data:=public.bulk_move_stock(p_items,p_request_id,p_note);
 for item in select value from jsonb_array_elements(p_items) where value ? 'zone' loop
  z:=item->>'zone';q:=(item->>'qty')::bigint;
  select * into v from public.variants where id=(item->>'variant_id')::uuid;
  if item->>'kind'='IN' and z<>'' then
   update public.variants set sf_bins=jsonb_set(sf_bins,array[z],to_jsonb(coalesce((sf_bins->>z)::bigint,0)+q)) where id=v.id;
  end if;
  insert into public.sf_location_log(variant_id,actor_id,action,src,dst,qty,stock)
  values(v.id,auth.uid(),item->>'kind',case when item->>'kind'='OUT' then z end,case when item->>'kind'='IN' then z end,q,v.stock);
 end loop;
 update public.stock_batches set sf_plan=plan where request_id=p_request_id;
 return result_data;
end $$;
revoke all on function public.sf23_location(uuid,bigint,jsonb),public.sf23_stock(jsonb,uuid,text) from public,anon;
grant execute on function public.sf23_location(uuid,bigint,jsonb),public.sf23_stock(jsonb,uuid,text) to authenticated;
notify pgrst,'reload schema';
commit;
