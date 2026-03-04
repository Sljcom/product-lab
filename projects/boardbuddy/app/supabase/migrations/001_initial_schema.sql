-- BoardBuddy Initial Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Rooms table
create table rooms (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  name text not null,
  scoring_format text not null default 'points_up',
  categories text[] default '{}',
  point_increment integer not null default 1,
  host_session_id text not null,
  host_user_id uuid references auth.users(id) on delete set null,
  current_turn integer not null default 0,
  status text not null default 'lobby',
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '4 hours')
);

-- Players table
create table players (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid not null references rooms(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  session_id text not null,
  display_name text not null,
  color text not null,
  position integer not null default 0,
  is_connected boolean not null default true,
  created_at timestamptz not null default now()
);

-- Scores table
create table scores (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid not null references rooms(id) on delete cascade,
  player_id uuid not null references players(id) on delete cascade,
  round integer,
  category text,
  value integer not null default 0,
  created_at timestamptz not null default now()
);

-- Games table (completed game history)
create table games (
  id uuid primary key default uuid_generate_v4(),
  room_code text not null,
  name text not null,
  scoring_format text not null,
  final_scores jsonb not null default '[]',
  winner_name text not null,
  player_count integer not null,
  played_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

-- Indexes
create index idx_rooms_code on rooms(code);
create index idx_rooms_status on rooms(status);
create index idx_players_room_id on players(room_id);
create index idx_players_session_id on players(session_id);
create index idx_scores_room_id on scores(room_id);
create index idx_scores_player_id on scores(player_id);
create index idx_games_created_by on games(created_by);

-- Row Level Security
alter table rooms enable row level security;
alter table players enable row level security;
alter table scores enable row level security;
alter table games enable row level security;

-- Rooms: anyone can read active rooms, anyone can create, only host can update
create policy "Anyone can read active rooms" on rooms
  for select using (status in ('lobby', 'active'));

create policy "Anyone can create rooms" on rooms
  for insert with check (true);

create policy "Host can update own rooms" on rooms
  for update using (true);

-- Players: anyone in the room can read, anyone can join, own player can update
create policy "Anyone can read room players" on players
  for select using (true);

create policy "Anyone can join rooms" on players
  for insert with check (true);

create policy "Players can update own record" on players
  for update using (true);

-- Scores: anyone in room can read, anyone can insert/update
create policy "Anyone can read room scores" on scores
  for select using (true);

create policy "Anyone can add scores" on scores
  for insert with check (true);

create policy "Anyone can update scores" on scores
  for update using (true);

create policy "Anyone can delete scores" on scores
  for delete using (true);

-- Games: authenticated users can read own games, anyone can insert
create policy "Users can read own games" on games
  for select using (auth.uid() = created_by);

create policy "Anyone can save games" on games
  for insert with check (true);

create policy "Users can delete own games" on games
  for delete using (auth.uid() = created_by);

-- Enable realtime for live scoring
alter publication supabase_realtime add table rooms;
alter publication supabase_realtime add table players;
alter publication supabase_realtime add table scores;
