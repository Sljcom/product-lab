-- CollectKit Database Schema

-- Profiles table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  is_pro BOOLEAN DEFAULT FALSE,
  stripe_customer_id TEXT,
  collection_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Collection items
CREATE TABLE collection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('cards', 'vinyl', 'toys', 'comics', 'sneakers')),
  name TEXT NOT NULL,
  description TEXT,
  condition TEXT CHECK (condition IN ('mint', 'near-mint', 'excellent', 'good', 'fair', 'poor')),
  grade TEXT,
  purchase_price NUMERIC(10,2),
  purchase_date DATE,
  estimated_value NUMERIC(10,2),
  photo_urls TEXT[] DEFAULT '{}',
  notes TEXT,
  for_trade BOOLEAN DEFAULT FALSE,
  trade_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Wishlist items
CREATE TABLE wishlist_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('cards', 'vinyl', 'toys', 'comics', 'sneakers')),
  name TEXT NOT NULL,
  description TEXT,
  max_price NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trade interests
CREATE TABLE trade_interests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES collection_items(id) ON DELETE CASCADE,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions (Stripe)
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT CHECK (status IN ('active', 'canceled', 'past_due')),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_collection_items_user_id ON collection_items(user_id);
CREATE INDEX idx_collection_items_category ON collection_items(category);
CREATE INDEX idx_collection_items_for_trade ON collection_items(for_trade) WHERE for_trade = TRUE;
CREATE INDEX idx_wishlist_items_user_id ON wishlist_items(user_id);
CREATE INDEX idx_trade_interests_item_id ON trade_interests(item_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'username', 'user_' || LEFT(NEW.id::TEXT, 8)));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER collection_items_updated_at
  BEFORE UPDATE ON collection_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE trade_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Profiles: anyone can read public profiles, users can update their own
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (TRUE);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Collection items: public collections readable, own items writable
CREATE POLICY "Public collection items are viewable"
  ON collection_items FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = collection_items.user_id AND profiles.collection_public = TRUE)
    OR auth.uid() = user_id
  );

CREATE POLICY "Users can insert own items"
  ON collection_items FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own items"
  ON collection_items FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own items"
  ON collection_items FOR DELETE USING (auth.uid() = user_id);

-- Wishlist: private, only own
CREATE POLICY "Users can view own wishlist"
  ON wishlist_items FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own wishlist"
  ON wishlist_items FOR ALL USING (auth.uid() = user_id);

-- Trade interests: users can see interests on their items, create their own
CREATE POLICY "Users can view trade interests for their items"
  ON trade_interests FOR SELECT
  USING (
    auth.uid() = from_user_id
    OR EXISTS (SELECT 1 FROM collection_items WHERE collection_items.id = trade_interests.item_id AND collection_items.user_id = auth.uid())
  );

CREATE POLICY "Users can create trade interests"
  ON trade_interests FOR INSERT WITH CHECK (auth.uid() = from_user_id);

-- Subscriptions: own only
CREATE POLICY "Users can view own subscription"
  ON subscriptions FOR SELECT USING (auth.uid() = user_id);
