-- VoiceJournal Initial Schema
-- Supabase (PostgreSQL) with Row Level Security

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  subscription_tier text not null default 'free' check (subscription_tier in ('free', 'premium')),
  stripe_customer_id text unique,
  entries_this_week integer not null default 0,
  week_reset_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Entries table (journal entries)
create table public.entries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  transcription text not null,
  formatted_entry text not null,
  mood_primary text not null,
  mood_secondary text[] not null default '{}',
  mood_intensity real not null default 0.5 check (mood_intensity >= 0 and mood_intensity <= 1),
  tags text[] not null default '{}',
  duration_seconds integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Mood daily aggregates (pre-computed for dashboard)
create table public.mood_daily (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  dominant_mood text not null,
  mood_counts jsonb not null default '{}',
  entry_count integer not null default 0,
  unique (user_id, date)
);

-- Weekly insights (premium, AI-generated)
create table public.weekly_insights (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_start date not null,
  insight_text text not null,
  patterns jsonb not null default '{}',
  generated_at timestamptz not null default now(),
  unique (user_id, week_start)
);

-- Indexes for performance
create index idx_entries_user_created on public.entries(user_id, created_at desc);
create index idx_entries_user_mood on public.entries(user_id, mood_primary);
create index idx_mood_daily_user_date on public.mood_daily(user_id, date desc);
create index idx_weekly_insights_user_week on public.weekly_insights(user_id, week_start desc);

-- Updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger set_entries_updated_at
  before update on public.entries
  for each row execute function public.handle_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Update mood_daily aggregate when entry is created
create or replace function public.update_mood_daily()
returns trigger as $$
declare
  day_date date;
  mood_counts_json jsonb;
  dominant text;
  max_count integer;
begin
  day_date := date(new.created_at);

  -- Get all moods for this user on this day
  select
    jsonb_object_agg(mood_primary, cnt),
    mood_primary
  into mood_counts_json, dominant
  from (
    select mood_primary, count(*) as cnt
    from public.entries
    where user_id = new.user_id
      and date(created_at) = day_date
    group by mood_primary
    order by cnt desc
    limit 1
  ) sub;

  -- Recompute full mood counts
  select jsonb_object_agg(mood_primary, cnt)
  into mood_counts_json
  from (
    select mood_primary, count(*) as cnt
    from public.entries
    where user_id = new.user_id
      and date(created_at) = day_date
    group by mood_primary
  ) sub;

  -- Upsert mood_daily
  insert into public.mood_daily (user_id, date, dominant_mood, mood_counts, entry_count)
  values (
    new.user_id,
    day_date,
    dominant,
    coalesce(mood_counts_json, '{}'),
    (select count(*) from public.entries where user_id = new.user_id and date(created_at) = day_date)
  )
  on conflict (user_id, date) do update set
    dominant_mood = excluded.dominant_mood,
    mood_counts = excluded.mood_counts,
    entry_count = excluded.entry_count;

  return new;
end;
$$ language plpgsql security definer;

create trigger on_entry_created
  after insert on public.entries
  for each row execute function public.update_mood_daily();

-- Increment entries_this_week counter
create or replace function public.increment_weekly_entries()
returns trigger as $$
begin
  -- Reset counter if week has rolled over (Monday start)
  update public.profiles
  set
    entries_this_week = case
      when week_reset_at < date_trunc('week', now()) then 1
      else entries_this_week + 1
    end,
    week_reset_at = case
      when week_reset_at < date_trunc('week', now()) then now()
      else week_reset_at
    end
  where id = new.user_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_entry_created_count
  after insert on public.entries
  for each row execute function public.increment_weekly_entries();

-- ============================================
-- Row Level Security (RLS) Policies
-- ============================================

alter table public.profiles enable row level security;
alter table public.entries enable row level security;
alter table public.mood_daily enable row level security;
alter table public.weekly_insights enable row level security;

-- Profiles: users can only read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Entries: users can only CRUD their own entries
create policy "Users can view own entries"
  on public.entries for select
  using (auth.uid() = user_id);

create policy "Users can create own entries"
  on public.entries for insert
  with check (auth.uid() = user_id);

create policy "Users can update own entries"
  on public.entries for update
  using (auth.uid() = user_id);

create policy "Users can delete own entries"
  on public.entries for delete
  using (auth.uid() = user_id);

-- Mood daily: users can view their own aggregates
create policy "Users can view own mood_daily"
  on public.mood_daily for select
  using (auth.uid() = user_id);

-- Weekly insights: users can view their own insights
create policy "Users can view own insights"
  on public.weekly_insights for select
  using (auth.uid() = user_id);
