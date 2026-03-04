-- Milestones table
CREATE TABLE public.milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  badge_name TEXT NOT NULL,        -- "1 Day", "1 Week", "30 Days", etc.
  days_count INTEGER NOT NULL,     -- 1, 3, 7, 14, 30, 90, 180, 365
  awarded_at TIMESTAMPTZ DEFAULT NOW(),
  shared BOOLEAN DEFAULT FALSE,
  UNIQUE (habit_id, days_count)    -- One milestone per day threshold per habit
);

-- Index for fast lookup by habit
CREATE INDEX milestones_habit_id_idx ON public.milestones(habit_id);
