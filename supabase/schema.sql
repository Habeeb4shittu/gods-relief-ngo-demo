-- Run once in the SQL Editor of your own Supabase project.
-- This is a new PostgreSQL table; it does not migrate the former Cloudflare D1 data.
create table if not exists public.grf_submissions (
  id uuid primary key,
  kind text not null check (kind in ('volunteer', 'partner', 'pledge', 'newsletter')),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 200),
  interest text not null check (interest in ('Education','Livelihoods','Community','Where most needed','Updates')),
  message text not null default '' check (char_length(message) <= 2000),
  amount bigint,
  frequency text,
  consent boolean not null check (consent = true),
  created_at timestamptz not null default now(),
  constraint grf_pledge_details check (
    (kind = 'pledge' and amount is not null and amount between 100 and 100000000
      and frequency is not null and frequency in ('Once','Monthly'))
    or (kind <> 'pledge' and amount is null and frequency is null)
  ),
  constraint grf_interest_message check (kind not in ('volunteer','partner') or char_length(trim(message)) > 0)
);
alter table public.grf_submissions enable row level security;
revoke all on public.grf_submissions from public, anon, authenticated;
grant usage on schema public to service_role;
grant insert on public.grf_submissions to service_role;
-- There are deliberately no browser-facing read or write policies.
-- View and manage records in your authenticated Supabase dashboard.
