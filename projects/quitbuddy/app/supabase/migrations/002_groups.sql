-- Groups table
CREATE TABLE public.groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  habit_category TEXT NOT NULL CHECK (habit_category IN ('smoking', 'alcohol', 'social_media', 'sugar', 'gambling', 'other')),
  is_private BOOLEAN DEFAULT FALSE,
  max_members INT DEFAULT 10,
  invite_code TEXT UNIQUE,
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Group members table
CREATE TABLE public.group_members (
  group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

-- Seed some public groups
INSERT INTO public.groups (name, habit_category, is_private) VALUES
  ('Smoke-Free Circle', 'smoking', false),
  ('Vape-Free Squad', 'smoking', false),
  ('Dry January (Year-Round)', 'alcohol', false),
  ('Sober Curious', 'alcohol', false),
  ('Offline Hours', 'social_media', false),
  ('Screen-Free Weekends', 'social_media', false),
  ('Sugar-Free Support', 'sugar', false),
  ('No Sugar Club', 'sugar', false),
  ('Gambling-Free Group', 'gambling', false),
  ('General Habit Breakers', 'other', false);
