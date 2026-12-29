-- StockFlow 2.7.2 | Stok awal. Jalankan di SQL Editor proyek StockFlow 2.7.1.
-- Tidak mereset katalog, stok, akses tim, atau riwayat.
begin;
set local lock_timeout='5s';
create table if not exists public.sf272_batches(
 id uuid primary key,
 actor uuid not null references public.profiles(user_id),
 created_at timestamptz not null default now(),
 status text not null check(status in ('pending','approved','returned')),
 items jsonb not null,
 n integer not null,
 units bigint not null,
 reviewer uuid references public.profiles(user_id),
 reviewed_at timestamptz,
 reason text not null default ''
);
alter table public.sf272_batches enable row level security;
revoke all on public.sf272_batches from anon,authenticated,public;
grant select on public.sf272_batches to authenticated;
drop policy if exists sf272_view on public.sf272_batches;
create policy sf272_view on public.sf272_batches for select to authenticated
 using ((select public.my_role())='leader' or (actor=(select auth.uid()) and (select public.my_role())='staff'));
create index if not exists sf272_queue on public.sf272_batches(status,created_at);
create or replace function public.sf272_key(s text) returns text
 language sql immutable strict set search_path='' as $$
 select lower(btrim(regexp_replace(s,'[[:space:]]+',' ','g')))
$$;
revoke all on function public.sf272_key(text) from public, anon, authenticated;

create or replace function public.sf272_open(p_action text,p_id uuid,p_items jsonb default null,p_reason text default '')
returns text language plpgsql security definer set search_path='' as $$
declare
 me uuid:=auth.uid(); r text; b public.sf272_batches%rowtype; x jsonb;
 data_rows jsonb; conflict_name text; total bigint; cnt int; written int;
begin
 if me is null or p_id is null or coalesce(p_action,'') not in ('submit','commit','approve','return') then raise exception 'Permintaan tidak valid.'; end if;
 perform pg_advisory_xact_lock(272,772);
 select role into r from public.profiles where user_id=me and sf_active for share;
 if coalesce(r,'') not in ('leader','staff') or (p_action<>'submit' and r<>'leader') then raise exception 'Akses ditolak.'; end if;
 select * into b from public.sf272_batches where id=p_id for update;
 if p_action in ('submit','commit') then
   if found then
     if b.actor<>me or b.items is distinct from p_items then raise exception 'ID sudah terpakai. Cek daftar tim.'; end if;
     return b.status;
   end if;
   data_rows:=p_items;
 else
   if not found then raise exception 'Pengajuan tidak ditemukan.'; end if;
   if b.status<>'pending' then return b.status; end if;
   if p_action='return' then
     if coalesce(length(btrim(p_reason)),0) not between 1 and 180 then raise exception 'Isi alasan pengembalian.'; end if;
     update public.sf272_batches set status='returned',reviewer=me,reviewed_at=now(),reason=btrim(p_reason) where id=p_id;
     return 'returned';
   end if;
   data_rows:=b.items;
 end if;
 if jsonb_typeof(data_rows) is distinct from 'array' or jsonb_array_length(data_rows) not between 1 and 1000 or octet_length(data_rows::text)>2000000 then
    raise exception 'Kirim 1 sampai 1.000 varian.'; end if;
 cnt:=jsonb_array_length(data_rows);
 for x in select value from jsonb_array_elements(data_rows) loop
   if jsonb_typeof(x) is distinct from 'object' or
      not (x ?& array['name','label','category','location','qty','min']) or
      x-array['name','label','category','location','qty','min']::text[] <> '{}'::jsonb or
      jsonb_typeof(x->'name')<>'string' or jsonb_typeof(x->'label')<>'string' or
      jsonb_typeof(x->'category')<>'string' or jsonb_typeof(x->'location')<>'string' or
      jsonb_typeof(x->'qty')<>'number' or jsonb_typeof(x->'min')<>'number' or
      length(x->>'name')>120 or length(x->>'label')>120 or length(x->>'category')>80 or length(x->>'location')>80 or
      public.sf272_key(x->>'name')='' or public.sf272_key(x->>'label')='' or public.sf272_key(x->>'label') like '[sf27:%' or
      concat(x->>'name',x->>'label',x->>'category',x->>'location') ~ '[[:cntrl:]]' or
      (x->>'qty') !~ '^[0-9]{1,9}$' or (x->>'min') !~ '^[0-9]{1,9}$'
      then raise exception 'Periksa produk, varian dan jumlah stok awal.'; end if;
 end loop;
 select sum((e->>'qty')::bigint) into total from jsonb_array_elements(data_rows) e;
 if exists(select 1 from jsonb_array_elements(data_rows) e group by public.sf272_key(e->>'name'), public.sf272_key(e->>'label') having count(*)>1)
 then raise exception 'Produk dan varian ganda dalam daftar.'; end if;
 if exists(select 1 from jsonb_array_elements(data_rows) e group by public.sf272_key(e->>'name') having count(distinct nullif(public.sf272_key(e->>'category'),''))>1)
 then raise exception 'Gunakan satu kategori untuk produk yang sama.'; end if;
 -- Serialize catalog writes from earlier app versions during validation and creation.
 lock table public.products,public.variants in share row exclusive mode;
 with incoming as (select public.sf272_key(e->>'name') nm,public.sf272_key(e->>'label') lbl from jsonb_array_elements(data_rows) e),
 used as (
  select public.sf272_key(p.name) nm,public.sf272_key(v.label) lbl from public.products p join public.variants v on v.product_id=p.id
  union all
  select public.sf272_key(z->>'name'),public.sf272_key(z->>'label') from public.sf272_batches t
  cross join lateral jsonb_array_elements(t.items) z where t.status='pending' and t.id<>p_id
 )
 select i.nm||' / '||i.lbl into conflict_name from incoming i join used u using(nm,lbl) limit 1;
 if found then raise exception '% sudah ada di katalog, arsip, atau antrean tim. Cek sebelum mengirim lagi.',conflict_name; end if;
 if exists(select 1 from public.products p join (select distinct public.sf272_key(e->>'name') nm from jsonb_array_elements(data_rows) e) k
   on public.sf272_key(p.name)=k.nm group by k.nm having count(*)>1)
 then raise exception 'Ada nama produk ganda di katalog. Rapikan lebih dulu.'; end if;
 if p_action in ('submit','commit') then
   insert into public.sf272_batches(id,actor,status,items,n,units) values(p_id,me,'pending',data_rows,cnt,total) returning * into b;
   if p_action='submit' then return 'pending'; end if;
 end if;
 with incoming as (
   select public.sf272_key(e->>'name') nm,min(btrim(e->>'name')) product_name,max(btrim(e->>'category')) cat
   from jsonb_array_elements(data_rows) e group by 1
 )
 insert into public.products(name,category)
 select product_name,cat from incoming i where not exists(select 1 from public.products p where public.sf272_key(p.name)=i.nm);
 with inputs as (
   select p.id pid, e, nrow from jsonb_array_elements(data_rows) with ordinality as a(e,nrow)
   join public.products p on public.sf272_key(p.name)=public.sf272_key(e->>'name') order by nrow
 ), serials as (
   select *, nextval('public.stockflow_sku_seq')::text sn from inputs order by nrow
 ), created as (
   insert into public.variants(product_id,sku,label,location,stock,minimum_stock,last_verified_at)
   select pid,'STF-'||lpad(sn,greatest(6,length(sn)),'0'),btrim(e->>'label'),btrim(e->>'location'),
     (e->>'qty')::bigint,(e->>'min')::bigint,now() from serials
   returning id,stock
 ), movements as (
   insert into public.stock_movements(variant_id,kind,delta,balance_after,actor_id,note,request_id)
   select id,'OPENING',stock,stock,b.actor,'Hitung awal · '||p_id::text,gen_random_uuid() from created where stock>0
 )
 select count(*) into written from created;
 if written<>cnt then raise exception 'Data katalog berubah. Muat ulang dan periksa lagi.'; end if;
 update public.sf272_batches set status='approved',reviewer=me,reviewed_at=now() where id=p_id;
 return 'approved';
end $$;
revoke all on function public.sf272_open(text,uuid,jsonb,text) from public,anon,authenticated;
grant execute on function public.sf272_open(text,uuid,jsonb,text) to authenticated;
notify pgrst,'reload schema';
commit;
