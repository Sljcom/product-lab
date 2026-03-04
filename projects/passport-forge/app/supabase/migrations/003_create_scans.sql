-- Create scans table for passport page analytics
CREATE TABLE scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  country TEXT,
  user_agent TEXT,
  referrer TEXT
);

CREATE INDEX idx_scans_product_id ON scans(product_id);
CREATE INDEX idx_scans_scanned_at ON scans(scanned_at DESC);
