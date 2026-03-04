-- SprintFit Database Schema
-- Run this migration against your Supabase project

-- Users (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  streak_days INTEGER DEFAULT 0,
  streak_last_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenges
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  activity_type TEXT NOT NULL,
  custom_activity_name TEXT,
  unit TEXT NOT NULL DEFAULT 'minutes',
  daily_goal NUMERIC,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  slug TEXT UNIQUE NOT NULL,
  participant_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenge Participants
CREATE TABLE challenge_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  total_value NUMERIC DEFAULT 0,
  UNIQUE(challenge_id, user_id)
);

-- Activity Logs
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  value NUMERIC NOT NULL,
  note TEXT,
  photo_url TEXT,
  logged_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(challenge_id, user_id, logged_date)
);

-- Reactions
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_log_id UUID NOT NULL REFERENCES activity_logs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(activity_log_id, user_id, emoji)
);

-- Badges
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_type TEXT NOT NULL,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_type)
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  data JSONB,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cookie Consents (GDPR)
CREATE TABLE cookie_consents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  session_id TEXT,
  analytics BOOLEAN DEFAULT FALSE,
  marketing BOOLEAN DEFAULT FALSE,
  consented_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public challenges viewable by all" ON challenges FOR SELECT USING (is_public = true);
CREATE POLICY "Private challenges viewable by participants" ON challenges FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants WHERE challenge_id = id AND user_id = auth.uid()));
CREATE POLICY "Creator can view own challenges" ON challenges FOR SELECT USING (creator_id = auth.uid());
CREATE POLICY "Authenticated users can create" ON challenges FOR INSERT WITH CHECK (auth.uid() = creator_id);
CREATE POLICY "Creator can update" ON challenges FOR UPDATE USING (auth.uid() = creator_id);

ALTER TABLE challenge_participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Participants viewable by challenge members" ON challenge_participants FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants cp WHERE cp.challenge_id = challenge_id AND cp.user_id = auth.uid()));
CREATE POLICY "Users can join" ON challenge_participants FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can leave" ON challenge_participants FOR DELETE USING (auth.uid() = user_id);

ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Activity viewable by challenge members" ON activity_logs FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants WHERE challenge_id = activity_logs.challenge_id AND user_id = auth.uid()));
CREATE POLICY "Users can log own activity" ON activity_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can edit own logs" ON activity_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own logs" ON activity_logs FOR DELETE USING (auth.uid() = user_id);

ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Reactions viewable by everyone" ON reactions FOR SELECT USING (true);
CREATE POLICY "Users can add reactions" ON reactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove own reactions" ON reactions FOR DELETE USING (auth.uid() = user_id);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can mark own as read" ON notifications FOR UPDATE USING (auth.uid() = user_id);

ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Badges are public" ON user_badges FOR SELECT USING (true);

ALTER TABLE cookie_consents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own consent" ON cookie_consents FOR ALL USING (
  auth.uid() = user_id OR (user_id IS NULL AND session_id IS NOT NULL)
);

-- Indexes
CREATE INDEX idx_challenges_status ON challenges(status);
CREATE INDEX idx_challenges_slug ON challenges(slug);
CREATE INDEX idx_challenges_public ON challenges(is_public) WHERE is_public = true;
CREATE INDEX idx_participants_challenge ON challenge_participants(challenge_id);
CREATE INDEX idx_participants_user ON challenge_participants(user_id);
CREATE INDEX idx_activity_challenge_date ON activity_logs(challenge_id, logged_date);
CREATE INDEX idx_activity_user ON activity_logs(user_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id) WHERE is_read = false;

-- Function to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update participant count
CREATE OR REPLACE FUNCTION public.update_participant_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE challenges SET participant_count = participant_count + 1 WHERE id = NEW.challenge_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE challenges SET participant_count = participant_count - 1 WHERE id = OLD.challenge_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_participant_change
  AFTER INSERT OR DELETE ON challenge_participants
  FOR EACH ROW EXECUTE FUNCTION public.update_participant_count();

-- Function to increment user XP and recalculate level
CREATE OR REPLACE FUNCTION public.increment_xp(p_user_id UUID, p_amount INTEGER)
RETURNS VOID AS $$
DECLARE
  new_xp INTEGER;
  new_level INTEGER;
BEGIN
  UPDATE profiles
  SET xp = xp + p_amount,
      updated_at = NOW()
  WHERE id = p_user_id
  RETURNING xp INTO new_xp;

  -- Calculate level from XP thresholds
  new_level := CASE
    WHEN new_xp < 100 THEN 1
    WHEN new_xp < 250 THEN 2
    WHEN new_xp < 500 THEN 3
    WHEN new_xp < 1000 THEN 4
    WHEN new_xp < 1750 THEN 5
    WHEN new_xp < 2750 THEN 6
    WHEN new_xp < 4000 THEN 7
    WHEN new_xp < 5500 THEN 8
    WHEN new_xp < 7500 THEN 9
    WHEN new_xp < 10000 THEN 10
    ELSE LEAST(50, 10 + ((new_xp - 10000) / 3000))
  END;

  UPDATE profiles SET level = new_level WHERE id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to transition challenge statuses (call via cron or Edge Function)
CREATE OR REPLACE FUNCTION public.update_challenge_statuses()
RETURNS VOID AS $$
BEGIN
  -- Upcoming → Active (when start_date has passed)
  UPDATE challenges
  SET status = 'active'
  WHERE status = 'upcoming' AND start_date <= CURRENT_DATE;

  -- Active → Completed (when end_date has passed)
  UPDATE challenges
  SET status = 'completed'
  WHERE status = 'active' AND end_date < CURRENT_DATE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
