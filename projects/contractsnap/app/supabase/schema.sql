-- ContractSnap Database Schema
-- Run this in the Supabase SQL editor to set up the database

-- User business profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address JSONB, -- { street, city, state, zip, country }
  logo_url TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'lifetime')),
  contract_count_this_month INT DEFAULT 0,
  contract_month TEXT, -- 'YYYY-MM' for monthly reset
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Client profiles
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  company TEXT,
  phone TEXT,
  address JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contracts
CREATE TABLE contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id),
  contract_number TEXT NOT NULL,
  template TEXT NOT NULL CHECK (template IN ('nda', 'service', 'sow', 'consulting', 'general')),
  title TEXT NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'signed', 'expired', 'void')),

  -- Contract content (structured data from guided builder)
  content JSONB NOT NULL,

  -- Dates
  issue_date DATE DEFAULT CURRENT_DATE,
  expiry_date DATE,

  -- Financial
  total_amount DECIMAL(12,2),
  currency TEXT DEFAULT 'USD',

  -- Signing
  public_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  provider_signature_url TEXT,
  provider_signed_at TIMESTAMPTZ,
  provider_ip TEXT,
  client_signature_url TEXT,
  client_signed_at TIMESTAMPTZ,
  client_ip TEXT,

  -- Tracking
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  signed_pdf_url TEXT,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_clients_user ON clients(user_id);
CREATE INDEX idx_contracts_user ON contracts(user_id);
CREATE INDEX idx_contracts_client ON contracts(client_id);
CREATE INDEX idx_contracts_status ON contracts(user_id, status);
CREATE INDEX idx_contracts_public_token ON contracts(public_token);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update their own
CREATE POLICY profiles_select ON profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY profiles_insert ON profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY profiles_update ON profiles FOR UPDATE USING (id = auth.uid());

-- Clients: users CRUD their own
CREATE POLICY clients_select ON clients FOR SELECT USING (user_id = auth.uid());
CREATE POLICY clients_insert ON clients FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY clients_update ON clients FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY clients_delete ON clients FOR DELETE USING (user_id = auth.uid());

-- Contracts: users CRUD their own
CREATE POLICY contracts_select ON contracts FOR SELECT USING (user_id = auth.uid());
CREATE POLICY contracts_insert ON contracts FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY contracts_update ON contracts FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY contracts_delete ON contracts FOR DELETE USING (user_id = auth.uid());

-- Public contract access (for signing) - allow reading by public_token
CREATE POLICY contracts_public_view ON contracts FOR SELECT
  USING (public_token IS NOT NULL);

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER clients_updated_at BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER contracts_updated_at BEFORE UPDATE ON contracts FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, business_name, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
