-- Messages du formulaire de contact FEVYORA.
-- À coller dans Supabase → SQL Editor → Run.
-- La clé service_role (worker) ignore le RLS. La clé anon ne peut ni lire ni écrire cette table.

create table if not exists public.fevyora_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  contact text not null,
  message text not null,
  handled boolean not null default false
);

create index if not exists fevyora_messages_created_at_idx on public.fevyora_messages (created_at desc);

alter table public.fevyora_messages enable row level security;
