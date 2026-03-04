-- SkillSprint Database Schema
-- Run this migration against your Supabase project

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  total_xp integer not null default 0,
  level integer not null default 1,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_session_date date,
  streak_freezes integer not null default 0,
  subscription_tier text not null default 'free' check (subscription_tier in ('free', 'pro')),
  stripe_customer_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated at trigger
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.update_updated_at();

-- ============================================================
-- SPRINTS
-- ============================================================
create table public.sprints (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null default '',
  category text not null check (category in ('finance', 'cooking', 'home-repair', 'car-care', 'health', 'social-skills')),
  difficulty text not null default 'beginner' check (difficulty in ('beginner', 'intermediate', 'advanced')),
  estimated_weeks integer not null default 2,
  cards jsonb not null default '[]'::jsonb,
  rating_avg numeric not null default 0,
  rating_count integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.sprints enable row level security;

-- Sprints are publicly readable (catalog browsing)
create policy "Anyone can read published sprints"
  on public.sprints for select
  using (is_published = true);

-- ============================================================
-- USER_SPRINTS
-- ============================================================
create table public.user_sprints (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  sprint_id uuid not null references public.sprints(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'completed', 'abandoned')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  cards_completed integer not null default 0,
  cards_total integer not null default 0,
  unique (user_id, sprint_id)
);

alter table public.user_sprints enable row level security;

create policy "Users can read own sprints"
  on public.user_sprints for select
  using (auth.uid() = user_id);

create policy "Users can insert own sprints"
  on public.user_sprints for insert
  with check (auth.uid() = user_id);

create policy "Users can update own sprints"
  on public.user_sprints for update
  using (auth.uid() = user_id);

create policy "Users can delete own sprints"
  on public.user_sprints for delete
  using (auth.uid() = user_id);

-- ============================================================
-- CARD_PROGRESS
-- ============================================================
create table public.card_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  sprint_id uuid not null references public.sprints(id) on delete cascade,
  card_id text not null,
  ease_factor numeric not null default 2.5,
  interval_days integer not null default 0,
  repetitions integer not null default 0,
  next_review date not null default current_date,
  is_mastered boolean not null default false,
  last_reviewed timestamptz not null default now(),
  unique (user_id, sprint_id, card_id)
);

alter table public.card_progress enable row level security;

create policy "Users can read own card progress"
  on public.card_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own card progress"
  on public.card_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own card progress"
  on public.card_progress for update
  using (auth.uid() = user_id);

create policy "Users can delete own card progress"
  on public.card_progress for delete
  using (auth.uid() = user_id);

-- ============================================================
-- SESSIONS
-- ============================================================
create table public.sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  sprint_id uuid not null references public.sprints(id) on delete cascade,
  cards_reviewed integer not null default 0,
  xp_earned integer not null default 0,
  completed_at timestamptz not null default now()
);

alter table public.sessions enable row level security;

create policy "Users can read own sessions"
  on public.sessions for select
  using (auth.uid() = user_id);

create policy "Users can insert own sessions"
  on public.sessions for insert
  with check (auth.uid() = user_id);

-- Indexes for common queries
create index idx_user_sprints_user_id on public.user_sprints(user_id);
create index idx_user_sprints_status on public.user_sprints(user_id, status);
create index idx_card_progress_user_sprint on public.card_progress(user_id, sprint_id);
create index idx_card_progress_review on public.card_progress(user_id, next_review) where is_mastered = false;
create index idx_sessions_user_id on public.sessions(user_id);
create index idx_sessions_completed on public.sessions(user_id, completed_at);
