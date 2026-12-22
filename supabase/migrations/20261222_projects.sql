-- Run in Supabase Dashboard → SQL Editor after review.
-- Adds case-study projects for /projects and /projects/[slug].

create table if not exists projects (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  title          text not null,
  location       text,
  problem        text,
  solution       text,
  materials_used text,
  image_urls     text[] default '{}',
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

alter table projects enable row level security;

drop policy if exists "public read projects" on projects;
create policy "public read projects" on projects
  for select using (true);

drop policy if exists "auth all projects" on projects;
create policy "auth all projects" on projects
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create index if not exists projects_created_at_idx on projects (created_at desc);
