-- NestCircle Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES (extends Supabase auth.users)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================
-- CIRCLES (communities)
-- ============================================
CREATE TABLE circles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  cover_image_url TEXT,
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  invite_code TEXT UNIQUE NOT NULL,
  is_public BOOLEAN NOT NULL DEFAULT false,
  max_members INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_circles_slug ON circles(slug);
CREATE INDEX idx_circles_invite_code ON circles(invite_code);
CREATE INDEX idx_circles_owner_id ON circles(owner_id);

ALTER TABLE circles ENABLE ROW LEVEL SECURITY;

-- Anyone can view circles (guest browsing via invite link)
CREATE POLICY "Circles are viewable by everyone" ON circles
  FOR SELECT USING (true);

-- Authenticated users can create circles
CREATE POLICY "Authenticated users can create circles" ON circles
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Only circle owner can update
CREATE POLICY "Circle owner can update" ON circles
  FOR UPDATE USING (auth.uid() = owner_id);

-- Only circle owner can delete
CREATE POLICY "Circle owner can delete" ON circles
  FOR DELETE USING (auth.uid() = owner_id);

-- ============================================
-- MEMBERS (circle memberships)
-- ============================================
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(circle_id, user_id)
);

CREATE INDEX idx_members_circle_id ON members(circle_id);
CREATE INDEX idx_members_user_id ON members(user_id);

ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- Anyone can view members (for member directory)
CREATE POLICY "Members are viewable by everyone" ON members
  FOR SELECT USING (true);

-- Authenticated users can join circles
CREATE POLICY "Authenticated users can join circles" ON members
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can leave circles (delete own membership)
CREATE POLICY "Users can leave circles" ON members
  FOR DELETE USING (auth.uid() = user_id);

-- Circle owner/admin can remove members
CREATE POLICY "Circle admins can remove members" ON members
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = members.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- TOPICS (discussion categories within a circle)
-- ============================================
CREATE TABLE topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(circle_id, slug)
);

CREATE INDEX idx_topics_circle_id ON topics(circle_id);

ALTER TABLE topics ENABLE ROW LEVEL SECURITY;

-- Anyone can view topics (guest browsing)
CREATE POLICY "Topics are viewable by everyone" ON topics
  FOR SELECT USING (true);

-- Circle owner/admin can manage topics
CREATE POLICY "Circle admins can manage topics" ON topics
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = topics.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Circle admins can update topics" ON topics
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = topics.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

CREATE POLICY "Circle admins can delete topics" ON topics
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = topics.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- POSTS (discussion posts)
-- ============================================
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_posts_circle_topic ON posts(circle_id, topic_id, created_at DESC);
CREATE INDEX idx_posts_author_id ON posts(author_id);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Anyone can view posts (guest browsing)
CREATE POLICY "Posts are viewable by everyone" ON posts
  FOR SELECT USING (true);

-- Circle members can create posts
CREATE POLICY "Circle members can create posts" ON posts
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = posts.circle_id
        AND m.user_id = auth.uid()
    )
  );

-- Post author can update own posts
CREATE POLICY "Authors can update own posts" ON posts
  FOR UPDATE USING (auth.uid() = author_id);

-- Circle admin or post author can delete
CREATE POLICY "Authors and admins can delete posts" ON posts
  FOR DELETE USING (
    auth.uid() = author_id
    OR EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = posts.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- COMMENTS (on posts, single-level threading)
-- ============================================
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_comments_post_id ON comments(post_id, created_at);
CREATE INDEX idx_comments_author_id ON comments(author_id);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Anyone can view comments (guest browsing)
CREATE POLICY "Comments are viewable by everyone" ON comments
  FOR SELECT USING (true);

-- Circle members can create comments (check via post's circle)
CREATE POLICY "Circle members can create comments" ON comments
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM posts p
      JOIN members m ON m.circle_id = p.circle_id
      WHERE p.id = comments.post_id
        AND m.user_id = auth.uid()
    )
  );

-- Comment author can update own comments
CREATE POLICY "Authors can update own comments" ON comments
  FOR UPDATE USING (auth.uid() = author_id);

-- Comment author or circle admin can delete
CREATE POLICY "Authors and admins can delete comments" ON comments
  FOR DELETE USING (
    auth.uid() = author_id
    OR EXISTS (
      SELECT 1 FROM posts p
      JOIN members m ON m.circle_id = p.circle_id
      WHERE p.id = comments.post_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- EVENTS
-- ============================================
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  created_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  is_recurring BOOLEAN NOT NULL DEFAULT false,
  recurrence_rule TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_events_circle_starts ON events(circle_id, starts_at);
CREATE INDEX idx_events_created_by ON events(created_by);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Anyone can view events (guest browsing)
CREATE POLICY "Events are viewable by everyone" ON events
  FOR SELECT USING (true);

-- Circle members can create events
CREATE POLICY "Circle members can create events" ON events
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = events.circle_id
        AND m.user_id = auth.uid()
    )
  );

-- Event creator or circle admin can update
CREATE POLICY "Creators and admins can update events" ON events
  FOR UPDATE USING (
    auth.uid() = created_by
    OR EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = events.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- Event creator or circle admin can delete
CREATE POLICY "Creators and admins can delete events" ON events
  FOR DELETE USING (
    auth.uid() = created_by
    OR EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = events.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- RSVPS (members + guests)
-- ============================================
CREATE TABLE rsvps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  guest_name TEXT,
  guest_email TEXT,
  status TEXT NOT NULL DEFAULT 'going' CHECK (status IN ('going', 'maybe', 'not_going')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT rsvp_user_or_guest CHECK (user_id IS NOT NULL OR guest_name IS NOT NULL)
);

CREATE UNIQUE INDEX idx_rsvps_event_user ON rsvps(event_id, user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_rsvps_event_id ON rsvps(event_id);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- Anyone can view RSVPs
CREATE POLICY "RSVPs are viewable by everyone" ON rsvps
  FOR SELECT USING (true);

-- Authenticated users can RSVP
CREATE POLICY "Authenticated users can RSVP" ON rsvps
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL OR guest_name IS NOT NULL);

-- Users can update own RSVP
CREATE POLICY "Users can update own RSVP" ON rsvps
  FOR UPDATE USING (auth.uid() = user_id);

-- Users can delete own RSVP
CREATE POLICY "Users can delete own RSVP" ON rsvps
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- RESOURCES
-- ============================================
CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  added_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  url TEXT,
  file_url TEXT,
  category TEXT,
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_resources_circle_id ON resources(circle_id);

ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Anyone can view resources (guest browsing)
CREATE POLICY "Resources are viewable by everyone" ON resources
  FOR SELECT USING (true);

-- Circle members can add resources
CREATE POLICY "Circle members can add resources" ON resources
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = resources.circle_id
        AND m.user_id = auth.uid()
    )
  );

-- Resource author or circle admin can update
CREATE POLICY "Authors and admins can update resources" ON resources
  FOR UPDATE USING (
    auth.uid() = added_by
    OR EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = resources.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- Resource author or circle admin can delete
CREATE POLICY "Authors and admins can delete resources" ON resources
  FOR DELETE USING (
    auth.uid() = added_by
    OR EXISTS (
      SELECT 1 FROM members m
      WHERE m.circle_id = resources.circle_id
        AND m.user_id = auth.uid()
        AND m.role IN ('owner', 'admin')
    )
  );

-- ============================================
-- NOTIFICATION PREFERENCES
-- ============================================
CREATE TABLE notification_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
  email_posts BOOLEAN NOT NULL DEFAULT true,
  email_events BOOLEAN NOT NULL DEFAULT true,
  email_reminders BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, circle_id)
);

CREATE INDEX idx_notif_prefs_user_id ON notification_preferences(user_id);

ALTER TABLE notification_preferences ENABLE ROW LEVEL SECURITY;

-- Users can view own notification preferences
CREATE POLICY "Users can view own notification prefs" ON notification_preferences
  FOR SELECT USING (auth.uid() = user_id);

-- Users can create own notification preferences
CREATE POLICY "Users can create own notification prefs" ON notification_preferences
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update own notification preferences
CREATE POLICY "Users can update own notification prefs" ON notification_preferences
  FOR UPDATE USING (auth.uid() = user_id);

-- Users can delete own notification preferences
CREATE POLICY "Users can delete own notification prefs" ON notification_preferences
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- FUNCTION: Auto-create profile on signup
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- FUNCTION: Auto-update updated_at
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_circles_updated_at BEFORE UPDATE ON circles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_resources_updated_at BEFORE UPDATE ON resources FOR EACH ROW EXECUTE FUNCTION update_updated_at();
