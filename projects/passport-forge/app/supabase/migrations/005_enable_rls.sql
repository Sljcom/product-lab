-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- PROFILES: users can only read/update their own profile
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- PRODUCTS: users can CRUD their own products, published products are public
CREATE POLICY "Users can read own products"
  ON products FOR SELECT
  USING (auth.uid() = profile_id);

CREATE POLICY "Published products are public"
  ON products FOR SELECT
  USING (status = 'published');

CREATE POLICY "Users can insert own products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users can update own products"
  ON products FOR UPDATE
  USING (auth.uid() = profile_id);

CREATE POLICY "Users can delete own products"
  ON products FOR DELETE
  USING (auth.uid() = profile_id);

-- SCANS: insert is public, read restricted to product owner
CREATE POLICY "Anyone can insert scans"
  ON scans FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Product owners can read scans"
  ON scans FOR SELECT
  USING (
    product_id IN (
      SELECT id FROM products WHERE profile_id = auth.uid()
    )
  );

-- SUBSCRIPTIONS: users can only read their own
CREATE POLICY "Users can read own subscriptions"
  ON subscriptions FOR SELECT
  USING (auth.uid() = profile_id);

-- STORAGE BUCKETS (created via Supabase CLI or dashboard)
-- product-photos: public read, authenticated write
-- brand-logos: public read, authenticated write
