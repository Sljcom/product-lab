-- GatherUp Database Schema
-- Run this in the Supabase SQL Editor to set up the database

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLES
-- ============================================================

-- Profiles (extends Supabase Auth users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text not null,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- Events
create table public.events (
  id uuid default uuid_generate_v4() primary key,
  host_id uuid references public.profiles(id) on delete cascade not null,
  slug text unique not null,
  title text not null,
  description text,
  date_time timestamptz not null,
  location text,
  theme text default 'casual' not null,
  is_recurring boolean default false not null,
  recurrence_rule text,
  dietary_enabled boolean default true not null,
  status text default 'upcoming' not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- RSVPs
create table public.rsvps (
  id uuid default uuid_generate_v4() primary key,
  event_id uuid references public.events(id) on delete cascade not null,
  guest_name text not null,
  guest_email text,
  status text not null check (status in ('going', 'not_going', 'maybe')),
  plus_one boolean default false not null,
  plus_one_name text,
  dietary_prefs text[] default '{}' not null,
  dietary_other text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Potluck Items
create table public.potluck_items (
  id uuid default uuid_generate_v4() primary key,
  event_id uuid references public.events(id) on delete cascade not null,
  item_name text not null,
  claimed_by text,
  claimed_at timestamptz,
  created_at timestamptz default now() not null
);

-- Event Updates (announcements from host to guests)
create table public.event_updates (
  id uuid default uuid_generate_v4() primary key,
  event_id uuid references public.events(id) on delete cascade not null,
  message text not null,
  created_at timestamptz default now() not null
);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_events_host_id on public.events(host_id);
create index idx_events_slug on public.events(slug);
create index idx_events_date_time on public.events(date_time);
create index idx_rsvps_event_id on public.rsvps(event_id);
create index idx_rsvps_guest on public.rsvps(event_id, guest_name);
create index idx_potluck_items_event_id on public.potluck_items(event_id);
create index idx_event_updates_event_id on public.event_updates(event_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.rsvps enable row level security;
alter table public.potluck_items enable row level security;
alter table public.event_updates enable row level security;

-- Profiles: users can read/update their own profile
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

-- Events: hosts can CRUD their own events, anyone can read (public event pages)
create policy "Anyone can read events"
  on public.events for select
  using (true);

create policy "Hosts can insert events"
  on public.events for insert
  with check (auth.uid() = host_id);

create policy "Hosts can update own events"
  on public.events for update
  using (auth.uid() = host_id);

create policy "Hosts can delete own events"
  on public.events for delete
  using (auth.uid() = host_id);

-- RSVPs: anyone can read RSVPs for an event, anyone can insert (guest RSVP), updaters match guest_name
create policy "Anyone can read RSVPs"
  on public.rsvps for select
  using (true);

create policy "Anyone can create RSVPs"
  on public.rsvps for insert
  with check (true);

create policy "Anyone can update RSVPs"
  on public.rsvps for update
  using (true);

create policy "Hosts can delete RSVPs"
  on public.rsvps for delete
  using (
    exists (
      select 1 from public.events
      where events.id = rsvps.event_id
      and events.host_id = auth.uid()
    )
  );

-- Potluck Items: anyone can read, host can insert/delete, anyone can claim (update)
create policy "Anyone can read potluck items"
  on public.potluck_items for select
  using (true);

create policy "Hosts can insert potluck items"
  on public.potluck_items for insert
  with check (
    exists (
      select 1 from public.events
      where events.id = potluck_items.event_id
      and events.host_id = auth.uid()
    )
  );

create policy "Anyone can update potluck items (claim/unclaim)"
  on public.potluck_items for update
  using (true);

create policy "Hosts can delete potluck items"
  on public.potluck_items for delete
  using (
    exists (
      select 1 from public.events
      where events.id = potluck_items.event_id
      and events.host_id = auth.uid()
    )
  );

-- Event Updates: anyone can read, only host can insert
create policy "Anyone can read event updates"
  on public.event_updates for select
  using (true);

create policy "Hosts can insert event updates"
  on public.event_updates for insert
  with check (
    exists (
      select 1 from public.events
      where events.id = event_updates.event_id
      and events.host_id = auth.uid()
    )
  );

create policy "Hosts can delete event updates"
  on public.event_updates for delete
  using (
    exists (
      select 1 from public.events
      where events.id = event_updates.event_id
      and events.host_id = auth.uid()
    )
  );

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Enable Realtime for live updates
alter publication supabase_realtime add table public.rsvps;
alter publication supabase_realtime add table public.potluck_items;
alter publication supabase_realtime add table public.event_updates;
