-- SoundShelf: Row Level Security
-- 002_rls.sql

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.shelves enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Shelves policies
create policy "Users can view their own shelves"
  on public.shelves for select
  using (auth.uid() = user_id);

create policy "Anyone can view public shelves"
  on public.shelves for select
  using (visibility = 'public');

create policy "Users can insert their own shelves"
  on public.shelves for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own shelves"
  on public.shelves for update
  using (auth.uid() = user_id);

create policy "Users can delete their own shelves"
  on public.shelves for delete
  using (auth.uid() = user_id);
