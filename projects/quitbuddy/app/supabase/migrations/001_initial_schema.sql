-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  is_pro BOOLEAN DEFAULT FALSE,
  pro_expires_at TIMESTAMPTZ,
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habits table
CREATE TABLE public.habits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('smoking', 'alcohol', 'social_media', 'sugar', 'gambling', 'other')),
  quit_date DATE NOT NULL,
  daily_cost_usd NUMERIC(6, 2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Streaks table (one per habit)
CREATE TABLE public.streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID UNIQUE NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  current_streak_days INT DEFAULT 0,
  longest_streak_days INT DEFAULT 0,
  total_slip_count INT DEFAULT 0,
  last_checkin_date DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Milestones table
CREATE TABLE public.milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  habit_id UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  badge_name TEXT NOT NULL,
  days_count INT NOT NULL,
  awarded_at TIMESTAMPTZ DEFAULT NOW(),
  shared BOOLEAN DEFAULT FALSE
);

-- Trigger: auto-create streak row when habit is created
CREATE OR REPLACE FUNCTION create_habit_streak()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.streaks (habit_id, current_streak_days, last_checkin_date)
  VALUES (NEW.id, 0, NULL);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_habit_created
  AFTER INSERT ON public.habits
  FOR EACH ROW EXECUTE FUNCTION create_habit_streak();

-- Trigger: auto-create user profile on auth.users signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  generated_username TEXT;
BEGIN
  generated_username := COALESCE(
    NEW.raw_user_meta_data->>'username',
    'User' || substring(NEW.id::TEXT from 1 for 8)
  );
  INSERT INTO public.users (id, username)
  VALUES (NEW.id, generated_username)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to increment slip count
CREATE OR REPLACE FUNCTION increment_slip(habit_id UUID)
RETURNS INT AS $$
DECLARE
  current_count INT;
BEGIN
  SELECT total_slip_count INTO current_count
  FROM public.streaks
  WHERE streaks.habit_id = increment_slip.habit_id;
  RETURN COALESCE(current_count, 0) + 1;
END;
$$ LANGUAGE plpgsql;
