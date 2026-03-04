-- LinkDrop Initial Schema
-- Run with: supabase db push (or supabase migration up)

-- Profiles (extends Supabase Auth users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, username, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', SPLIT_PART(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'display_name', SPLIT_PART(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Drops (collections)
CREATE TABLE drops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  cover_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT false,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_drops_user_id ON drops(user_id);
CREATE INDEX idx_drops_is_public ON drops(is_public) WHERE is_public = true;

ALTER TABLE drops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public drops are viewable by everyone"
  ON drops FOR SELECT USING (is_public = true OR auth.uid() = user_id);

CREATE POLICY "Users can create own drops"
  ON drops FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own drops"
  ON drops FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own drops"
  ON drops FOR DELETE USING (auth.uid() = user_id);

-- Links (saved bookmarks)
CREATE TABLE links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  drop_id UUID NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  og_image_url TEXT,
  favicon_url TEXT,
  domain TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_links_drop_id ON links(drop_id);
CREATE INDEX idx_links_user_id ON links(user_id);

ALTER TABLE links ENABLE ROW LEVEL SECURITY;

-- Links visible if the parent drop is public or owned by the user
CREATE POLICY "Links viewable via drop visibility"
  ON links FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM drops
      WHERE drops.id = links.drop_id
      AND (drops.is_public = true OR drops.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can create links in own drops"
  ON links FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own links"
  ON links FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own links"
  ON links FOR DELETE USING (auth.uid() = user_id);

-- Tags
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL
);

ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tags are viewable by everyone"
  ON tags FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create tags"
  ON tags FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Link-Tag junction
CREATE TABLE link_tags (
  link_id UUID NOT NULL REFERENCES links(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (link_id, tag_id)
);

ALTER TABLE link_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Link tags viewable via link visibility"
  ON link_tags FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM links
      JOIN drops ON drops.id = links.drop_id
      WHERE links.id = link_tags.link_id
      AND (drops.is_public = true OR drops.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can manage own link tags"
  ON link_tags FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM links WHERE links.id = link_tags.link_id AND links.user_id = auth.uid())
  );

CREATE POLICY "Users can delete own link tags"
  ON link_tags FOR DELETE USING (
    EXISTS (SELECT 1 FROM links WHERE links.id = link_tags.link_id AND links.user_id = auth.uid())
  );

-- Follows (users follow drops)
CREATE TABLE follows (
  follower_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  drop_id UUID NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, drop_id)
);

CREATE INDEX idx_follows_drop_id ON follows(drop_id);

ALTER TABLE follows ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Follows are viewable by everyone"
  ON follows FOR SELECT USING (true);

CREATE POLICY "Users can follow drops"
  ON follows FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow drops"
  ON follows FOR DELETE USING (auth.uid() = follower_id);
