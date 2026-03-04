-- DraftTable Initial Schema
-- AI-powered DM companion for tabletop RPGs

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extends Supabase auth.users)
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  subscription_tier text not null default 'free' check (subscription_tier in ('free', 'pro', 'team')),
  subscription_expires_at timestamptz,
  stripe_customer_id text,
  daily_generations_used int not null default 0,
  daily_generations_reset_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Campaigns
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  game_system text not null check (game_system in ('dnd5e', 'pf2e', 'generic')),
  setting_description text,
  tone text not null default 'high_fantasy' check (tone in ('high_fantasy', 'dark', 'humorous', 'custom')),
  custom_tone text,
  party_size int,
  party_level int,
  party_classes text[] default '{}',
  context_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Generated NPCs
create table npcs (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  name text not null,
  race text,
  gender text,
  age text,
  occupation text,
  importance text not null default 'supporting' check (importance in ('minor', 'supporting', 'major')),
  personality_traits text[] default '{}',
  backstory text,
  secret text,
  appearance text,
  voice_notes text,
  stat_block jsonb,
  is_saved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Generated Encounters
create table encounters (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  difficulty text not null,
  environment text,
  narrative_hook text,
  monsters jsonb not null default '[]',
  terrain_details text,
  tactical_notes text,
  xp_reward int,
  is_saved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Generated Loot Tables
create table loot_tables (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  loot_type text not null check (loot_type in ('hoard', 'individual', 'shop')),
  party_level int,
  items jsonb not null default '[]',
  total_value text,
  is_saved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Session Recaps
create table session_recaps (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  session_number int,
  raw_notes text not null,
  summary text,
  key_events text[] default '{}',
  new_npcs text[] default '{}',
  new_locations text[] default '{}',
  unresolved_threads text[] default '{}',
  created_at timestamptz not null default now()
);

-- Generation usage tracking
create table generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  campaign_id uuid references campaigns(id) on delete set null,
  generation_type text not null check (generation_type in ('npc', 'encounter', 'loot', 'recap')),
  tokens_used int not null default 0,
  model_used text not null,
  created_at timestamptz not null default now()
);

-- Indexes
create index idx_campaigns_user_id on campaigns(user_id);
create index idx_npcs_campaign_id on npcs(campaign_id);
create index idx_npcs_is_saved on npcs(campaign_id, is_saved);
create index idx_encounters_campaign_id on encounters(campaign_id);
create index idx_loot_tables_campaign_id on loot_tables(campaign_id);
create index idx_session_recaps_campaign_id on session_recaps(campaign_id);
create index idx_generations_user_id on generations(user_id);
create index idx_generations_created_at on generations(user_id, created_at);

-- Row Level Security
alter table profiles enable row level security;
alter table campaigns enable row level security;
alter table npcs enable row level security;
alter table encounters enable row level security;
alter table loot_tables enable row level security;
alter table session_recaps enable row level security;
alter table generations enable row level security;

-- Profiles: users can only access their own profile
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile"
  on profiles for insert with check (auth.uid() = id);

-- Campaigns: users can only access their own campaigns
create policy "Users can view own campaigns"
  on campaigns for select using (auth.uid() = user_id);
create policy "Users can insert own campaigns"
  on campaigns for insert with check (auth.uid() = user_id);
create policy "Users can update own campaigns"
  on campaigns for update using (auth.uid() = user_id);
create policy "Users can delete own campaigns"
  on campaigns for delete using (auth.uid() = user_id);

-- NPCs: users can access NPCs in their campaigns
create policy "Users can view own npcs"
  on npcs for select using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can insert own npcs"
  on npcs for insert with check (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can update own npcs"
  on npcs for update using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can delete own npcs"
  on npcs for delete using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );

-- Encounters: same pattern
create policy "Users can view own encounters"
  on encounters for select using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can insert own encounters"
  on encounters for insert with check (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can update own encounters"
  on encounters for update using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can delete own encounters"
  on encounters for delete using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );

-- Loot tables: same pattern
create policy "Users can view own loot"
  on loot_tables for select using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can insert own loot"
  on loot_tables for insert with check (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can update own loot"
  on loot_tables for update using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can delete own loot"
  on loot_tables for delete using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );

-- Session recaps: same pattern
create policy "Users can view own recaps"
  on session_recaps for select using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can insert own recaps"
  on session_recaps for insert with check (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can update own recaps"
  on session_recaps for update using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );
create policy "Users can delete own recaps"
  on session_recaps for delete using (
    campaign_id in (select id from campaigns where user_id = auth.uid())
  );

-- Generations: users can only see their own usage
create policy "Users can view own generations"
  on generations for select using (auth.uid() = user_id);
create policy "Users can insert own generations"
  on generations for insert with check (auth.uid() = user_id);

-- Function: auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Function: auto-update updated_at timestamp
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute procedure update_updated_at();

create trigger campaigns_updated_at
  before update on campaigns
  for each row execute procedure update_updated_at();
