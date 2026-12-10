create extension if not exists pgcrypto;

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  groom_name text not null,
  bride_name text not null,
  event_date timestamptz not null,
  venue text not null,
  address text,
  map_url text,
  message text,
  theme_id integer not null default 1 check (theme_id between 1 and 10),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists invitations_status_event_date_idx on public.invitations(status, event_date);
alter table public.invitations enable row level security;

-- Published invitations are viewable without a guest account. No guest response data is collected.
create policy "Anyone can view published invitations" on public.invitations
  for select to anon, authenticated using (status = 'published');

-- Only an account explicitly marked by the project owner as an admin can manage all invitations.
create policy "Admins can manage invitations" on public.invitations
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

grant select on public.invitations to anon, authenticated;
grant insert, update, delete on public.invitations to authenticated;
