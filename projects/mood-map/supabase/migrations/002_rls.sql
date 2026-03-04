-- MoodMap: Row-Level Security policies

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_entries ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only see and update their own profile
CREATE POLICY "profiles_select_own" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Mood entries: users can only CRUD their own entries
CREATE POLICY "entries_select_own" ON mood_entries
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "entries_insert_own" ON mood_entries
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "entries_delete_own" ON mood_entries
  FOR DELETE USING (auth.uid() = user_id);

-- No public read — mood data is always private
