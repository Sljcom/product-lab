-- Meal plans table for cloud sync (Pro users)
create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  week_start date not null,
  slots jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id, week_start)
);

create index if not exists idx_meal_plans_user_id on public.meal_plans(user_id);

alter table public.meal_plans enable row level security;
