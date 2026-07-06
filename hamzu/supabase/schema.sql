-- Run this in the Supabase SQL editor (Project -> SQL Editor -> New query)

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  preferred_scent text,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- No public policies are created on purpose: the app only ever writes
-- to this table from the server-side API route using the service role
-- key, which bypasses RLS. This keeps the table unreadable/unwritable
-- directly from the browser.
