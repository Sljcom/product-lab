-- BeatDrop Supabase Schema
-- Run this SQL in your Supabase SQL Editor to set up the database.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ===========================
-- Profiles table
-- ===========================
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text not null default 'User',
  avatar_seed text not null default '',
  plan text not null default 'free' check (plan in ('free', 'pro', 'creator')),
  streak_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on user signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, display_name, avatar_seed)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    new.id::text
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ===========================
-- Beats table
-- ===========================
create table if not exists beats (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null default 'Untitled Beat',
  bpm int not null default 120 check (bpm >= 60 and bpm <= 200),
  kit_id text not null default '808-trap',
  pattern jsonb not null default '[[],[],[],[]]',
  is_published boolean not null default false,
  remixed_from uuid references beats(id) on delete set null,
  play_count int not null default 0,
  vote_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists beats_user_id_idx on beats(user_id);
create index if not exists beats_is_published_idx on beats(is_published) where is_published = true;
create index if not exists beats_created_at_idx on beats(created_at desc);
create index if not exists beats_vote_count_idx on beats(vote_count desc);

-- ===========================
-- Beat votes table
-- ===========================
create table if not exists beat_votes (
  id uuid not null default uuid_generate_v4() primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  beat_id uuid not null references beats(id) on delete cascade,
  value int not null default 1 check (value in (1, -1)),
  created_at timestamptz not null default now(),
  unique(user_id, beat_id)
);

create index if not exists beat_votes_beat_id_idx on beat_votes(beat_id);

-- Auto-update vote_count on beats when votes change
create or replace function update_beat_vote_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update beats set vote_count = vote_count + new.value where id = new.beat_id;
    return new;
  elsif TG_OP = 'DELETE' then
    update beats set vote_count = vote_count - old.value where id = old.beat_id;
    return old;
  end if;
  return null;
end;
$$ language plpgsql security definer;

drop trigger if exists on_vote_change on beat_votes;
create trigger on_vote_change
  after insert or delete on beat_votes
  for each row execute function update_beat_vote_count();

-- ===========================
-- Jam rooms table
-- ===========================
create table if not exists jam_rooms (
  id uuid not null default uuid_generate_v4() primary key,
  code text not null unique default substring(md5(random()::text) from 1 for 6),
  name text not null default 'Jam Room',
  host_id uuid not null references profiles(id) on delete cascade,
  kit_id text not null default '808-trap',
  bpm int not null default 120,
  is_public boolean not null default true,
  max_players int not null default 4,
  created_at timestamptz not null default now(),
  closed_at timestamptz
);

create index if not exists jam_rooms_code_idx on jam_rooms(code);
create index if not exists jam_rooms_is_public_idx on jam_rooms(is_public) where is_public = true and closed_at is null;

-- ===========================
-- RPC: Increment play count
-- ===========================
create or replace function increment_play_count(beat_id_param uuid)
returns void as $$
begin
  update beats set play_count = play_count + 1 where id = beat_id_param;
end;
$$ language plpgsql security definer;

-- ===========================
-- Row Level Security (RLS)
-- ===========================

-- Enable RLS on all tables
alter table profiles enable row level security;
alter table beats enable row level security;
alter table beat_votes enable row level security;
alter table jam_rooms enable row level security;

-- Profiles: users can read all, update own
create policy "profiles_select" on profiles for select using (true);
create policy "profiles_update" on profiles for update using (auth.uid() = id);
create policy "profiles_delete" on profiles for delete using (auth.uid() = id);

-- Beats: anyone can read published, owners can CRUD their own
create policy "beats_select_published" on beats for select using (is_published = true or auth.uid() = user_id);
create policy "beats_insert" on beats for insert with check (auth.uid() = user_id);
create policy "beats_update" on beats for update using (auth.uid() = user_id);
create policy "beats_delete" on beats for delete using (auth.uid() = user_id);

-- Votes: authenticated users can vote, anyone can read
create policy "votes_select" on beat_votes for select using (true);
create policy "votes_insert" on beat_votes for insert with check (auth.uid() = user_id);
create policy "votes_delete" on beat_votes for delete using (auth.uid() = user_id);

-- Jam rooms: anyone can read public, hosts can update/delete
create policy "rooms_select" on jam_rooms for select using (is_public = true or auth.uid() = host_id);
create policy "rooms_insert" on jam_rooms for insert with check (auth.uid() = host_id);
create policy "rooms_update" on jam_rooms for update using (auth.uid() = host_id);
create policy "rooms_delete" on jam_rooms for delete using (auth.uid() = host_id);

-- ===========================
-- Updated_at auto-trigger
-- ===========================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger beats_updated_at before update on beats
  for each row execute function update_updated_at();

create trigger profiles_updated_at before update on profiles
  for each row execute function update_updated_at();
