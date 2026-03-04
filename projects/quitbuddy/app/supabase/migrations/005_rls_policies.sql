-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reactions ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can read their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Habits policies
CREATE POLICY "Users manage their own habits" ON public.habits
  FOR ALL USING (auth.uid() = user_id);

-- Streaks policies
CREATE POLICY "Users manage their own streaks" ON public.streaks
  FOR ALL USING (
    habit_id IN (SELECT id FROM public.habits WHERE user_id = auth.uid())
  );

-- Milestones policies
CREATE POLICY "Users read their own milestones" ON public.milestones
  FOR SELECT USING (
    habit_id IN (SELECT id FROM public.habits WHERE user_id = auth.uid())
  );

-- Groups policies — public groups visible to all authenticated users
CREATE POLICY "All users can read public groups" ON public.groups
  FOR SELECT USING (NOT is_private OR created_by = auth.uid() OR
    id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid())
  );

CREATE POLICY "Pro users can create groups" ON public.groups
  FOR INSERT WITH CHECK (
    auth.uid() = created_by AND
    (SELECT is_pro FROM public.users WHERE id = auth.uid()) = true
  );

-- Group members policies
CREATE POLICY "Members can read group membership" ON public.group_members
  FOR SELECT USING (
    group_id IN (SELECT group_id FROM public.group_members WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can join groups" ON public.group_members
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave groups" ON public.group_members
  FOR DELETE USING (auth.uid() = user_id);

-- Check-ins policies
CREATE POLICY "Group members can read check-ins" ON public.check_ins
  FOR SELECT USING (
    group_id IN (
      SELECT group_id FROM public.group_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Group members can post check-ins" ON public.check_ins
  FOR INSERT WITH CHECK (
    auth.uid() = user_id AND
    group_id IN (
      SELECT group_id FROM public.group_members WHERE user_id = auth.uid()
    )
  );

-- Reactions policies
CREATE POLICY "Group members can react" ON public.reactions
  FOR INSERT WITH CHECK (
    auth.uid() = user_id AND
    check_in_id IN (
      SELECT id FROM public.check_ins WHERE group_id IN (
        SELECT group_id FROM public.group_members WHERE user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Group members can read reactions" ON public.reactions
  FOR SELECT USING (
    check_in_id IN (
      SELECT id FROM public.check_ins WHERE group_id IN (
        SELECT group_id FROM public.group_members WHERE user_id = auth.uid()
      )
    )
  );
