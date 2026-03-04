-- TipJar Pro Database Schema
-- Run this in Supabase SQL Editor to set up all tables

-- =============================================================================
-- CREATORS TABLE
-- =============================================================================
CREATE TABLE IF NOT EXISTS creators (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  bio TEXT,
  category TEXT CHECK (category IN ('Artist', 'Developer', 'Writer', 'Podcaster', 'Streamer', 'Musician', 'Educator', 'Other')),
  profile_photo_url TEXT,
  social_links JSONB DEFAULT '[]',
  page_theme TEXT DEFAULT 'light' CHECK (page_theme IN ('light', 'dark', 'warm', 'minimal')),
  monthly_goal NUMERIC(10,2),
  goal_label TEXT,
  show_supporter_count BOOLEAN DEFAULT true,
  show_recent_supporters BOOLEAN DEFAULT true,
  stripe_account_id TEXT,
  stripe_customer_id TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE creators ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators can read their own data" ON creators
  FOR SELECT USING (id = auth.uid());

CREATE POLICY "Creators can update their own data" ON creators
  FOR UPDATE USING (id = auth.uid());

CREATE POLICY "Creators can insert their own data" ON creators
  FOR INSERT WITH CHECK (id = auth.uid());

CREATE POLICY "Creators can delete their own data" ON creators
  FOR DELETE USING (id = auth.uid());

CREATE POLICY "Public read creators by slug" ON creators
  FOR SELECT USING (true);

-- =============================================================================
-- TIERS TABLE
-- =============================================================================
CREATE TABLE IF NOT EXISTS tiers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 1),
  benefits JSONB DEFAULT '[]',
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  stripe_price_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE tiers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators manage own tiers" ON tiers
  FOR ALL USING (creator_id = auth.uid());

CREATE POLICY "Public read active tiers" ON tiers
  FOR SELECT USING (is_active = true);

-- =============================================================================
-- POSTS TABLE
-- =============================================================================
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'supporters', 'tier')),
  tier_id UUID REFERENCES tiers(id) ON DELETE SET NULL,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators manage own posts" ON posts
  FOR ALL USING (creator_id = auth.uid());

CREATE POLICY "Public read published posts" ON posts
  FOR SELECT USING (published_at IS NOT NULL);

-- =============================================================================
-- TIPS TABLE (one-time payments)
-- =============================================================================
CREATE TABLE IF NOT EXISTS tips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC(10,2) NOT NULL CHECK (amount >= 1),
  platform_fee NUMERIC(10,2) DEFAULT 0,
  supporter_name TEXT,
  supporter_email TEXT,
  message TEXT,
  show_publicly BOOLEAN DEFAULT true,
  stripe_payment_intent_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE tips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators read own tips" ON tips
  FOR SELECT USING (creator_id = auth.uid());

-- Service role only for inserts (via API route)
CREATE POLICY "Service role inserts tips" ON tips
  FOR INSERT WITH CHECK (true);

-- =============================================================================
-- SUBSCRIPTIONS TABLE (recurring supporters)
-- =============================================================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE NOT NULL,
  tier_id UUID REFERENCES tiers(id) ON DELETE SET NULL,
  supporter_email TEXT NOT NULL,
  supporter_name TEXT,
  show_publicly BOOLEAN DEFAULT true,
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'cancelled')),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators read own subscriptions" ON subscriptions
  FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "Service role manages subscriptions" ON subscriptions
  FOR ALL WITH CHECK (true);

-- =============================================================================
-- PAGE VIEWS TABLE (analytics)
-- =============================================================================
CREATE TABLE IF NOT EXISTS page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE NOT NULL,
  referrer TEXT,
  viewed_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Creators read own page views" ON page_views
  FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "Service role inserts page views" ON page_views
  FOR INSERT WITH CHECK (true);

-- =============================================================================
-- POST ACCESS TOKENS (magic links for gated content)
-- =============================================================================
CREATE TABLE IF NOT EXISTS post_access_tokens (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  supporter_email TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE post_access_tokens ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role manages post access tokens" ON post_access_tokens
  FOR ALL WITH CHECK (true);

-- =============================================================================
-- INDEXES for performance
-- =============================================================================
CREATE INDEX IF NOT EXISTS idx_tiers_creator_id ON tiers(creator_id);
CREATE INDEX IF NOT EXISTS idx_posts_creator_id ON posts(creator_id);
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_tips_creator_id ON tips(creator_id);
CREATE INDEX IF NOT EXISTS idx_tips_created_at ON tips(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subscriptions_creator_id ON subscriptions(creator_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_page_views_creator_id ON page_views(creator_id);
CREATE INDEX IF NOT EXISTS idx_page_views_viewed_at ON page_views(viewed_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_creators_slug ON creators(slug);
