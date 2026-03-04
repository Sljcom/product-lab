-- LoopNote: Initial schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  display_name TEXT,
  is_pro BOOLEAN NOT NULL DEFAULT FALSE,
  stripe_customer_id TEXT,
  streak_count INTEGER NOT NULL DEFAULT 0,
  last_entry_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Journal entries
CREATE TABLE IF NOT EXISTS journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  mood_rating SMALLINT CHECK (mood_rating BETWEEN 1 AND 5),
  entry_type TEXT NOT NULL DEFAULT 'voice' CHECK (entry_type IN ('voice', 'text')),
  word_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast user queries
CREATE INDEX IF NOT EXISTS idx_journal_entries_user_id_created
  ON journal_entries (user_id, created_at DESC);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update streak on entry save
CREATE OR REPLACE FUNCTION update_streak()
RETURNS TRIGGER AS $$
DECLARE
  last_date DATE;
  today DATE := CURRENT_DATE;
BEGIN
  SELECT last_entry_date INTO last_date FROM profiles WHERE id = NEW.user_id;

  IF last_date IS NULL THEN
    UPDATE profiles SET streak_count = 1, last_entry_date = today WHERE id = NEW.user_id;
  ELSIF last_date = today THEN
    -- Same day, no change
    NULL;
  ELSIF last_date = today - 1 THEN
    -- Consecutive day
    UPDATE profiles SET streak_count = streak_count + 1, last_entry_date = today WHERE id = NEW.user_id;
  ELSE
    -- Streak broken
    UPDATE profiles SET streak_count = 1, last_entry_date = today WHERE id = NEW.user_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_entry_created ON journal_entries;
CREATE TRIGGER on_entry_created
  AFTER INSERT ON journal_entries
  FOR EACH ROW EXECUTE FUNCTION update_streak();
