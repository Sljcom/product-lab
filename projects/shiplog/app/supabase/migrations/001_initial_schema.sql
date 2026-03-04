-- ShipLog database schema
-- Users, projects, releases, and changelog entries

-- =============================================================
-- PROFILES (extends Supabase auth.users)
-- =============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  github_username text not null unique,
  display_name text not null,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  stripe_customer_id text unique,
  generations_used_this_month int not null default 0,
  generations_reset_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup via trigger
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, github_username, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'user_name', new.raw_user_meta_data ->> 'preferred_username', 'user'),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', 'User'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', null)
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================
-- PROJECTS (connected GitHub repos)
-- =============================================================
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text not null,
  github_repo_full_name text not null,
  github_repo_id bigint not null,
  default_branch text not null default 'main',
  is_public boolean not null default true,
  custom_domain text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique (user_id, slug),
  unique (user_id, github_repo_id)
);

create index idx_projects_user_id on public.projects(user_id);

-- =============================================================
-- RELEASES (versions/changelogs)
-- =============================================================
create table public.releases (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  version text not null,
  title text,
  published_at timestamptz,
  is_draft boolean not null default true,
  commit_range_start text,
  commit_range_end text,
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique (project_id, version)
);

create index idx_releases_project_id on public.releases(project_id);
create index idx_releases_published_at on public.releases(published_at desc nulls last);

-- =============================================================
-- ENTRIES (individual changelog items)
-- =============================================================
create table public.entries (
  id uuid primary key default gen_random_uuid(),
  release_id uuid not null references public.releases(id) on delete cascade,
  category text not null check (category in ('feature', 'fix', 'improvement', 'breaking', 'removed', 'security')),
  title text not null,
  description text,
  sort_order int not null default 0,
  source_type text not null default 'manual' check (source_type in ('commit', 'pr', 'manual')),
  source_ref text,
  created_at timestamptz not null default now()
);

create index idx_entries_release_id on public.entries(release_id);

-- =============================================================
-- ROW LEVEL SECURITY
-- =============================================================

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.releases enable row level security;
alter table public.entries enable row level security;

-- Profiles: users can read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Projects: owners can CRUD, anyone can read public projects
create policy "Owners can manage projects"
  on public.projects for all
  using (auth.uid() = user_id);

create policy "Public projects are readable"
  on public.projects for select
  using (is_public = true);

-- Releases: owners can CRUD, published releases on public projects are readable
create policy "Project owners can manage releases"
  on public.releases for all
  using (
    exists (
      select 1 from public.projects
      where projects.id = releases.project_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Published releases on public projects are readable"
  on public.releases for select
  using (
    is_draft = false
    and exists (
      select 1 from public.projects
      where projects.id = releases.project_id
      and projects.is_public = true
    )
  );

-- Entries: owners can CRUD, entries on published releases on public projects are readable
create policy "Project owners can manage entries"
  on public.entries for all
  using (
    exists (
      select 1 from public.releases
      join public.projects on projects.id = releases.project_id
      where releases.id = entries.release_id
      and projects.user_id = auth.uid()
    )
  );

create policy "Entries on published public releases are readable"
  on public.entries for select
  using (
    exists (
      select 1 from public.releases
      join public.projects on projects.id = releases.project_id
      where releases.id = entries.release_id
      and releases.is_draft = false
      and projects.is_public = true
    )
  );

-- =============================================================
-- HELPER FUNCTIONS
-- =============================================================

-- Increment release view count (callable from public pages)
create or replace function public.increment_view_count(release_id_param uuid)
returns void as $$
begin
  update public.releases
  set view_count = view_count + 1
  where id = release_id_param
  and is_draft = false;
end;
$$ language plpgsql security definer;
