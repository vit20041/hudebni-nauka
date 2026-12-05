-- Připomínky testerů: spusť celé v Supabase → SQL Editor → New query → Run.
-- Testeři se přihlašují anonymně (každý prohlížeč = jeden anonymní účet), vidí jen své připomínky.
-- Správce (účet v tabulce spravci) vidí a upravuje všechny.

create table if not exists public.pripominky (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nick text not null check (char_length(nick) between 1 and 40),
  druh text not null check (druh in ('chyba', 'reseni', 'nejasne', 'napad', 'jine', 'hodnoceni')),
  hodnoceni smallint check (hodnoceni in (-1, 1)),
  stranka text check (char_length(stranka) <= 100),
  nazev text check (char_length(nazev) <= 200),
  cviceni text check (char_length(cviceni) <= 100),
  text text check (char_length(text) <= 4000),
  prohlizec text check (char_length(prohlizec) <= 200),
  klient_kdy timestamptz,
  stav text not null default 'nova' check (stav in ('nova', 'resi_se', 'hotovo', 'zamitnuto')),
  odpoved text check (char_length(odpoved) <= 4000),
  odpoved_kdy timestamptz
);
create index if not exists pripominky_user on public.pripominky (user_id);
create index if not exists pripominky_cas on public.pripominky (created_at desc);

create table if not exists public.spravci (
  user_id uuid primary key references auth.users on delete cascade
);

create or replace function public.je_spravce() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.spravci where user_id = (select auth.uid()));
$$;

-- nové projekty nevystavují tabulky z SQL automaticky: přístup pro přihlášené (i anonymní) uživatele, řádky dál hlídá RLS
grant select, insert, update, delete on public.pripominky to authenticated;
grant select on public.spravci to authenticated;
grant execute on function public.je_spravce() to authenticated;

alter table public.pripominky enable row level security;
alter table public.spravci enable row level security;

drop policy if exists "tester vklada svoje" on public.pripominky;
create policy "tester vklada svoje" on public.pripominky for insert to authenticated
  with check (user_id = (select auth.uid()) and stav = 'nova' and odpoved is null and odpoved_kdy is null);

drop policy if exists "cte svoje nebo spravce" on public.pripominky;
create policy "cte svoje nebo spravce" on public.pripominky for select to authenticated
  using (user_id = (select auth.uid()) or (select public.je_spravce()));

drop policy if exists "spravce upravuje" on public.pripominky;
create policy "spravce upravuje" on public.pripominky for update to authenticated
  using ((select public.je_spravce())) with check ((select public.je_spravce()));

drop policy if exists "spravce maze" on public.pripominky;
create policy "spravce maze" on public.pripominky for delete to authenticated
  using ((select public.je_spravce()));

drop policy if exists "spravce vidi sebe" on public.spravci;
create policy "spravce vidi sebe" on public.spravci for select to authenticated
  using (user_id = (select auth.uid()));

-- Po vytvoření účtu správce (Authentication → Users → Add user) spusť s jeho e-mailem:
-- insert into public.spravci (user_id) select id from auth.users where email = 'TVUJ@EMAIL.CZ';
