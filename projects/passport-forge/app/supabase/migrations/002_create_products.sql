-- Create products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'other' CHECK (category IN ('textile', 'footwear', 'leather', 'ceramics', 'jewelry', 'accessories', 'other')),
  sku TEXT,
  photos TEXT[] DEFAULT '{}',
  materials JSONB DEFAULT '[]',
  manufacturing_country TEXT,
  manufacturing_city TEXT,
  origin_story TEXT,
  care_instructions JSONB,
  repair_guidance TEXT,
  end_of_life TEXT,
  weight_grams INTEGER,
  dimensions JSONB,
  certifications TEXT[] DEFAULT '{}',
  compliance_status TEXT NOT NULL DEFAULT 'draft' CHECK (compliance_status IN ('draft', 'non_compliant', 'partial', 'compliant')),
  compliance_details JSONB DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Unique slug per profile
CREATE UNIQUE INDEX idx_products_profile_slug ON products(profile_id, slug);

-- Indexes for common queries
CREATE INDEX idx_products_profile_id ON products(profile_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_compliance_status ON products(compliance_status);
CREATE INDEX idx_products_updated_at ON products(updated_at DESC);

-- Auto-update updated_at
CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
