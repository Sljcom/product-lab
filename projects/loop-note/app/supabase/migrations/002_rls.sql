-- LoopNote: Row Level Security

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read and update their own profile
CREATE POLICY "profiles_select_own"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Journal entries: users can read, insert, and delete their own entries
CREATE POLICY "entries_select_own"
  ON journal_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "entries_insert_own"
  ON journal_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "entries_delete_own"
  ON journal_entries FOR DELETE
  USING (auth.uid() = user_id);
