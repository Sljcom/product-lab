-- Row Level Security for PaletteSnap

-- Profiles: users can only read/update their own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Brand kits: users can only CRUD their own kits
ALTER TABLE brand_kits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "brand_kits_select_own" ON brand_kits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "brand_kits_insert_own" ON brand_kits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "brand_kits_update_own" ON brand_kits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "brand_kits_delete_own" ON brand_kits
  FOR DELETE USING (auth.uid() = user_id);
