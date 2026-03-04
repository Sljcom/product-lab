-- Recipes table for cloud sync (Pro users)
create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  local_id text not null,
  title text not null,
  description text default '',
  servings int not null default 4,
  prep_minutes int default 0,
  cook_minutes int default 0,
  ingredients jsonb not null default '[]'::jsonb,
  instructions jsonb not null default '[]'::jsonb,
  tags text[] default '{}',
  cover_photo_url text,
  is_public boolean not null default false,
  public_slug text unique,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_recipes_user_id on public.recipes(user_id);
create index if not exists idx_recipes_updated_at on public.recipes(updated_at);
create unique index if not exists idx_recipes_user_local on public.recipes(user_id, local_id);

alter table public.recipes enable row level security;
