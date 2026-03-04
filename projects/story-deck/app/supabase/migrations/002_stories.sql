-- StoryDeck: Stories and story nodes
-- Migration 002: Core story data model

create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  opening_scene_id uuid, -- FK to story_nodes, set after first node is created
  is_public boolean not null default false,
  share_slug text unique, -- short slug for public read links (/read/:slug)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.story_nodes (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.stories(id) on delete cascade,
  parent_node_id uuid references public.story_nodes(id) on delete cascade,
  parent_choice_index integer check (parent_choice_index in (0, 1)), -- which choice from parent led here
  content text not null default '',
  choice_a_label text, -- first choice option text
  choice_b_label text, -- second choice option text
  is_leaf boolean not null default true, -- true = no children (story ends here)
  created_at timestamptz not null default now()
);

-- Add FK from stories to story_nodes (after both tables exist)
alter table public.stories
  add constraint stories_opening_scene_id_fkey
  foreign key (opening_scene_id)
  references public.story_nodes(id)
  on delete set null;

-- Index for fast lookups by story
create index if not exists story_nodes_story_id_idx on public.story_nodes(story_id);
create index if not exists stories_user_id_idx on public.stories(user_id);
create index if not exists stories_share_slug_idx on public.stories(share_slug) where share_slug is not null;

-- Auto-update updated_at on stories
create or replace function public.update_story_timestamp()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace trigger on_story_updated
  before update on public.stories
  for each row execute procedure public.update_story_timestamp();

-- Also update story.updated_at when a node changes
create or replace function public.update_story_on_node_change()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  update public.stories
  set updated_at = now()
  where id = coalesce(new.story_id, old.story_id);
  return coalesce(new, old);
end;
$$;

create or replace trigger on_story_node_changed
  after insert or update or delete on public.story_nodes
  for each row execute procedure public.update_story_on_node_change();
