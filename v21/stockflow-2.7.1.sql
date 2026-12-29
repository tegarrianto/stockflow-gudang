-- StockFlow 2.7.1 | Jalankan satu kali pada proyek StockFlow 2.7, sebelum stockflow-team.
-- Akun lama tetap aktif dengan email yang sama. Tidak ada perubahan jumlah stok.
begin;
set local lock_timeout='5s';
alter table public.profiles
 add column if not exists sf_username text,
 add column if not exists sf_active boolean not null default true,
 add column if not exists sf_version integer not null default 0;
create unique index if not exists sf271_unique_username on public.profiles(lower(sf_username));
revoke insert,update,delete,truncate on public.profiles from anon,authenticated,public;
grant select on public.profiles to authenticated;
grant select on public.profiles to service_role;

create or replace function public.my_role() returns text
 language sql stable security definer set search_path='' as $$
 select role from public.profiles where user_id=auth.uid() and sf_active
$$;
revoke all on function public.my_role() from public,anon;
grant execute on function public.my_role() to authenticated;

-- Existing sessions also lose query access when their profile is disabled.
do $$
declare t text;
begin
 foreach t in array array['profiles','products','variants','stock_movements','stock_counts','stock_batches','sf_location_log'] loop
  if to_regclass('public.'||t) is null then continue; end if;
  execute format('drop policy if exists sf271_only_active on public.%I',t);
  execute format('create policy sf271_only_active on public.%I as restrictive for select to authenticated using ((select public.my_role()) in (''leader'',''staff''))',t);
 end loop;
end $$;

-- Guard the original bulk writer as well as v2.3's location-aware transactions.
create or replace function public.sf271_stock_guard() returns trigger
 language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is not null and public.my_role() is null then raise exception 'Akses tim tidak aktif'; end if;
 return new;
end $$;
revoke all on function public.sf271_stock_guard() from public,anon,authenticated;
create or replace trigger sf271_stock_guard before update of stock on public.variants
 for each row execute function public.sf271_stock_guard();

-- New users are attached only after the Edge Function created a new Auth identity.
-- A team member can never supply the actor or choose an identity to attach.
create or replace function public.sf271_member(
 p_actor uuid,p_target uuid,p_version integer,p_username text,p_name text,p_role text,p_active boolean
) returns void language plpgsql security definer set search_path='' as $$
declare v public.profiles%rowtype;
begin
 perform pg_advisory_xact_lock(271,702);
 if p_actor is null or p_target is null or not exists(
  select 1 from public.profiles where user_id=p_actor and role='leader' and sf_active
 ) then raise exception 'Akses leader diperlukan'; end if;
 if p_username is not null and (p_username !~ '^[a-z0-9][a-z0-9._-]{2,23}$') then raise exception 'Username tidak valid'; end if;
 if coalesce(length(btrim(p_name)),0) not between 1 and 60 or p_name ~ '[[:cntrl:]]' or
    coalesce(p_role,'') not in ('leader','staff') or p_active is null then raise exception 'Periksa data anggota'; end if;
 if p_actor=p_target and (not p_active or p_role<>'leader') then raise exception 'Tidak bisa mengubah akses sendiri'; end if;
 if p_version is null then
  if p_username is null or not p_active or p_role<>'staff' then raise exception 'Anggota baru dimulai sebagai staff'; end if;
  insert into public.profiles(user_id,display_name,role,sf_username,sf_active)
   values(p_target,btrim(p_name),'staff',p_username,true);
 else
  select * into v from public.profiles where user_id=p_target for update;
  if not found or v.sf_version<>p_version then raise exception 'Data berubah. Muat ulang daftar tim.'; end if;
  if v.sf_username is not null and p_username is null then raise exception 'Username tidak boleh dikosongkan'; end if;
  update public.profiles set display_name=btrim(p_name),sf_username=p_username,role=p_role,
   sf_active=p_active,sf_version=sf_version+1 where user_id=p_target;
 end if;
end $$;
revoke all on function public.sf271_member(uuid,uuid,integer,text,text,text,boolean) from public,anon,authenticated;
grant execute on function public.sf271_member(uuid,uuid,integer,text,text,text,boolean) to service_role;

-- Password sign-in attempts are limited per existing username. No credentials are logged.
create table if not exists public.sf271_attempts(
 uid uuid primary key references public.profiles(user_id) on delete cascade,
 started timestamptz not null, hits integer not null
);
alter table public.sf271_attempts enable row level security;
revoke all on public.sf271_attempts from public,anon,authenticated;
create or replace function public.sf271_login(p_username text) returns uuid
 language plpgsql security definer set search_path='' as $$
declare k uuid; n integer; t timestamptz:=clock_timestamp();
begin
 select user_id into k from public.profiles where sf_username=p_username and sf_active;
 if k is null then return null; end if;
 insert into public.sf271_attempts as a(uid,started,hits) values(k,t,1)
 on conflict(uid) do update set
  started=case when a.started<=t-interval '5 minutes' then t else a.started end,
  hits=case when a.started<=t-interval '5 minutes' then 1 else least(16,a.hits+1) end
 returning hits into n;
 if n<=15 then return k; end if;
 return null;
end $$;
revoke all on function public.sf271_login(text) from public,anon,authenticated;
grant execute on function public.sf271_login(text) to service_role;
notify pgrst,'reload schema';
commit;
