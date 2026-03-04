-- StoryDeck: Row Level Security policies
-- Migration 003: RLS — each user sees only their own data

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.stories enable row level security;
alter table public.story_nodes enable row level security;

-- ============================================================
-- PROFILES
-- ============================================================

-- Users can read their own profile
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ============================================================
-- STORIES
-- ============================================================

-- Users can select their own stories
create policy "stories_select_own"
  on public.stories for select
  using (auth.uid() = user_id);

-- Public stories can be read by anyone (for share links)
create policy "stories_select_public"
  on public.stories for select
  using (is_public = true);

-- Users can create stories for themselves
create policy "stories_insert_own"
  on public.stories for insert
  with check (auth.uid() = user_id);

-- Users can update their own stories
create policy "stories_update_own"
  on public.stories for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can delete their own stories (cascades to nodes)
create policy "stories_delete_own"
  on public.stories for delete
  using (auth.uid() = user_id);

-- ============================================================
-- STORY_NODES
-- ============================================================

-- Users can read nodes belonging to their own stories
create policy "story_nodes_select_own"
  on public.story_nodes for select
  using (
    exists (
      select 1 from public.stories
      where stories.id = story_nodes.story_id
        and stories.user_id = auth.uid()
    )
  );

-- Anyone can read nodes of public stories (for share links)
create policy "story_nodes_select_public"
  on public.story_nodes for select
  using (
    exists (
      select 1 from public.stories
      where stories.id = story_nodes.story_id
        and stories.is_public = true
    )
  );

-- Users can insert nodes into their own stories
-- Free tier enforcement: max 10 nodes per story
create policy "story_nodes_insert_own"
  on public.story_nodes for insert
  with check (
    exists (
      select 1 from public.stories
      where stories.id = story_nodes.story_id
        and stories.user_id = auth.uid()
    )
    and (
      -- Pro users: unlimited
      exists (
        select 1 from public.profiles
        where profiles.id = auth.uid()
          and profiles.subscription_tier = 'pro'
      )
      or
      -- Free users: max 10 nodes
      (
        select count(*) from public.story_nodes as existing
        where existing.story_id = story_nodes.story_id
      ) < 10
    )
  );

-- Users can update nodes in their own stories
create policy "story_nodes_update_own"
  on public.story_nodes for update
  using (
    exists (
      select 1 from public.stories
      where stories.id = story_nodes.story_id
        and stories.user_id = auth.uid()
    )
  );

-- Users can delete nodes from their own stories
create policy "story_nodes_delete_own"
  on public.story_nodes for delete
  using (
    exists (
      select 1 from public.stories
      where stories.id = story_nodes.story_id
        and stories.user_id = auth.uid()
    )
  );

-- ============================================================
-- FREE TIER: Story count enforcement (via insert policy)
-- Free users: max 3 stories
-- ============================================================

-- Override the basic insert policy to add story count check
drop policy if exists "stories_insert_own" on public.stories;

create policy "stories_insert_own"
  on public.stories for insert
  with check (
    auth.uid() = user_id
    and (
      -- Pro users: unlimited
      exists (
        select 1 from public.profiles
        where profiles.id = auth.uid()
          and profiles.subscription_tier = 'pro'
      )
      or
      -- Free users: max 3 stories
      (
        select count(*) from public.stories as existing
        where existing.user_id = auth.uid()
      ) < 3
    )
  );
