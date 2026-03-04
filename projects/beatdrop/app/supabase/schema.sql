-- BeatDrop Database Schema
-- Run this in your Supabase SQL editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- TABLES
-- ========================================

-- User profiles (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_seed TEXT DEFAULT gen_random_uuid()::TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'creator')),
  streak_count INT DEFAULT 0,
  streak_last_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Published beats
CREATE TABLE beats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  bpm INT NOT NULL DEFAULT 120,
  kit_id TEXT NOT NULL DEFAULT '808-trap',
  pattern JSONB NOT NULL,
  is_published BOOLEAN DEFAULT FALSE,
  remixed_from UUID REFERENCES beats(id) ON DELETE SET NULL,
  play_count INT DEFAULT 0,
  vote_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Beat votes (1 vote per user per beat)
CREATE TABLE beat_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  beat_id UUID NOT NULL REFERENCES beats(id) ON DELETE CASCADE,
  value INT NOT NULL DEFAULT 1 CHECK (value IN (-1, 1)),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, beat_id)
);

-- Jam rooms
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  kit_id TEXT NOT NULL DEFAULT '808-trap',
  bpm INT NOT NULL DEFAULT 120,
  pattern JSONB NOT NULL DEFAULT '[[],[],[],[]]'::JSONB,
  is_public BOOLEAN DEFAULT TRUE,
  max_players INT DEFAULT 4,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Room members
CREATE TABLE room_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  track_index INT CHECK (track_index >= 0 AND track_index < 4),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(room_id, user_id),
  UNIQUE(room_id, track_index)
);

-- Daily challenges
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  constraints JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenge submissions
CREATE TABLE challenge_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  beat_id UUID NOT NULL REFERENCES beats(id) ON DELETE CASCADE,
  vote_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(challenge_id, user_id)
);

-- ========================================
-- INDEXES
-- ========================================

CREATE INDEX idx_beats_user ON beats(user_id);
CREATE INDEX idx_beats_published ON beats(is_published, created_at DESC);
CREATE INDEX idx_beats_votes ON beats(is_published, vote_count DESC);
CREATE INDEX idx_beat_votes_beat ON beat_votes(beat_id);
CREATE INDEX idx_beat_votes_user ON beat_votes(user_id);
CREATE INDEX idx_rooms_status ON rooms(status, is_public);
CREATE INDEX idx_rooms_code ON rooms(code);
CREATE INDEX idx_room_members_room ON room_members(room_id);
CREATE INDEX idx_challenges_date ON challenges(date DESC);
CREATE INDEX idx_challenge_submissions_challenge ON challenge_submissions(challenge_id);

-- ========================================
-- ROW LEVEL SECURITY
-- ========================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE beats ENABLE ROW LEVEL SECURITY;
ALTER TABLE beat_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenge_submissions ENABLE ROW LEVEL SECURITY;

-- Profiles: anyone can read, users can update their own
CREATE POLICY profiles_read ON profiles FOR SELECT USING (true);
CREATE POLICY profiles_insert ON profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY profiles_update ON profiles FOR UPDATE USING (id = auth.uid());

-- Beats: published beats are public, users can CRUD their own
CREATE POLICY beats_read_published ON beats FOR SELECT USING (is_published = true OR user_id = auth.uid());
CREATE POLICY beats_insert ON beats FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY beats_update ON beats FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY beats_delete ON beats FOR DELETE USING (user_id = auth.uid());

-- Beat votes: anyone logged in can vote, read all votes
CREATE POLICY beat_votes_read ON beat_votes FOR SELECT USING (true);
CREATE POLICY beat_votes_insert ON beat_votes FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY beat_votes_delete ON beat_votes FOR DELETE USING (user_id = auth.uid());

-- Rooms: public rooms visible to all, users can CRUD rooms they host
CREATE POLICY rooms_read ON rooms FOR SELECT USING (is_public = true OR host_id = auth.uid());
CREATE POLICY rooms_insert ON rooms FOR INSERT WITH CHECK (host_id = auth.uid());
CREATE POLICY rooms_update ON rooms FOR UPDATE USING (host_id = auth.uid());
CREATE POLICY rooms_delete ON rooms FOR DELETE USING (host_id = auth.uid());

-- Room members: visible to room participants, users can join/leave
CREATE POLICY room_members_read ON room_members FOR SELECT USING (true);
CREATE POLICY room_members_insert ON room_members FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY room_members_delete ON room_members FOR DELETE USING (user_id = auth.uid());

-- Challenges: public read
CREATE POLICY challenges_read ON challenges FOR SELECT USING (true);

-- Challenge submissions: public read, users submit their own
CREATE POLICY challenge_subs_read ON challenge_submissions FOR SELECT USING (true);
CREATE POLICY challenge_subs_insert ON challenge_submissions FOR INSERT WITH CHECK (user_id = auth.uid());

-- ========================================
-- FUNCTIONS
-- ========================================

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', 'BeatDropper'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER beats_updated_at BEFORE UPDATE ON beats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER rooms_updated_at BEFORE UPDATE ON rooms
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Increment/decrement vote count on beats
CREATE OR REPLACE FUNCTION update_beat_vote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE beats SET vote_count = vote_count + NEW.value WHERE id = NEW.beat_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE beats SET vote_count = vote_count - OLD.value WHERE id = OLD.beat_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER beat_votes_count
  AFTER INSERT OR DELETE ON beat_votes
  FOR EACH ROW EXECUTE FUNCTION update_beat_vote_count();

-- Generate room code (6 chars uppercase alphanumeric)
CREATE OR REPLACE FUNCTION generate_room_code()
RETURNS TRIGGER AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code TEXT := '';
  i INT;
BEGIN
  IF NEW.code IS NULL OR NEW.code = '' THEN
    FOR i IN 1..6 LOOP
      code := code || substr(chars, floor(random() * length(chars) + 1)::INT, 1);
    END LOOP;
    NEW.code := code;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER rooms_generate_code
  BEFORE INSERT ON rooms
  FOR EACH ROW EXECUTE FUNCTION generate_room_code();

-- Enable Realtime for rooms and room_members
ALTER PUBLICATION supabase_realtime ADD TABLE rooms;
ALTER PUBLICATION supabase_realtime ADD TABLE room_members;
