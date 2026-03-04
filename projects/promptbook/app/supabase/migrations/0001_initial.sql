-- Promptbook initial schema
-- Run locally: supabase start && supabase db push
-- Run in production: supabase db push --linked

-- ============================================================
-- PROFILES
-- ============================================================
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  username text unique,
  display_name text,
  bio text,
  subscription_tier text not null default 'free' check (subscription_tier in ('free', 'pro')),
  subscription_status text,
  stripe_customer_id text,
  prompt_count integer not null default 0,
  is_public_profile boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- PROMPTS
-- ============================================================
create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null check (char_length(title) <= 200),
  body text not null check (char_length(body) <= 10000),
  description text check (char_length(description) <= 500),
  ai_model text check (ai_model in ('chatgpt','claude','gemini','midjourney','dalle','runway','general')),
  is_public boolean not null default false,
  copy_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.prompts enable row level security;

create policy "Users can manage their own prompts"
  on public.prompts for all
  using (auth.uid() = user_id);

create policy "Public prompts are readable by anyone"
  on public.prompts for select
  using (is_public = true);

-- Auto-update updated_at
create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger prompts_updated_at
  before update on public.prompts
  for each row execute procedure public.touch_updated_at();

-- Update prompt_count on insert/delete
create or replace function public.sync_prompt_count()
returns trigger as $$
begin
  if tg_op = 'INSERT' then
    update public.profiles set prompt_count = prompt_count + 1 where id = new.user_id;
  elsif tg_op = 'DELETE' then
    update public.profiles set prompt_count = greatest(0, prompt_count - 1) where id = old.user_id;
  end if;
  return null;
end;
$$ language plpgsql security definer;

create or replace trigger sync_prompt_count_trigger
  after insert or delete on public.prompts
  for each row execute procedure public.sync_prompt_count();

-- ============================================================
-- TAGS
-- ============================================================
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null check (char_length(name) <= 50),
  color text,
  unique(user_id, name)
);

alter table public.tags enable row level security;

create policy "Users can manage their own tags"
  on public.tags for all
  using (auth.uid() = user_id);

-- ============================================================
-- PROMPT_TAGS (junction)
-- ============================================================
create table if not exists public.prompt_tags (
  prompt_id uuid references public.prompts(id) on delete cascade not null,
  tag_id uuid references public.tags(id) on delete cascade not null,
  primary key (prompt_id, tag_id)
);

alter table public.prompt_tags enable row level security;

create policy "Users can manage their own prompt tags"
  on public.prompt_tags for all
  using (
    exists (
      select 1 from public.prompts
      where id = prompt_id and user_id = auth.uid()
    )
  );

-- ============================================================
-- CONSENT LOG (GDPR)
-- ============================================================
create table if not exists public.consent_log (
  id uuid primary key default gen_random_uuid(),
  session_id text,
  consent_given boolean not null,
  created_at timestamptz not null default now()
);

alter table public.consent_log enable row level security;

create policy "Anyone can insert consent records"
  on public.consent_log for insert
  with check (true);
