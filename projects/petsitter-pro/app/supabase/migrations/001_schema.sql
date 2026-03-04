-- PetSitter Pro Database Schema
-- Run in Supabase SQL editor or via supabase CLI

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================
-- SITTERS (extends auth.users)
-- ==============================
CREATE TABLE IF NOT EXISTS sitters (
  id UUID REFERENCES auth.users PRIMARY KEY,
  business_name TEXT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  logo_url TEXT,
  stripe_account_id TEXT,
  stripe_customer_id TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  booking_slug TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE sitters ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters manage own profile" ON sitters
  FOR ALL USING (id = auth.uid());

-- ==============================
-- CLIENTS
-- ==============================
CREATE TABLE IF NOT EXISTS clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  emergency_contact TEXT,
  billing_notes TEXT,
  key_access_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters see own clients" ON clients
  FOR ALL USING (sitter_id = auth.uid());

CREATE INDEX idx_clients_sitter_id ON clients(sitter_id);

-- ==============================
-- PETS
-- ==============================
CREATE TABLE IF NOT EXISTS pets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE NOT NULL,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  species TEXT NOT NULL,
  breed TEXT,
  birth_date DATE,
  vet_name TEXT,
  vet_phone TEXT,
  vaccination_notes TEXT,
  feeding_schedule TEXT,
  medications JSONB,
  behavior_notes TEXT,
  special_notes TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters see own pets" ON pets
  FOR ALL USING (sitter_id = auth.uid());

CREATE INDEX idx_pets_client_id ON pets(client_id);
CREATE INDEX idx_pets_sitter_id ON pets(sitter_id);

-- ==============================
-- BOOKINGS
-- ==============================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  client_id UUID REFERENCES clients(id) NOT NULL,
  pet_ids UUID[] NOT NULL DEFAULT '{}',
  service_type TEXT NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming','in-progress','completed','cancelled')),
  recurring_rule TEXT,
  checkin_lat NUMERIC,
  checkin_lon NUMERIC,
  checkout_lat NUMERIC,
  checkout_lon NUMERIC,
  checkin_at TIMESTAMPTZ,
  checkout_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters see own bookings" ON bookings
  FOR ALL USING (sitter_id = auth.uid());

CREATE INDEX idx_bookings_sitter_id ON bookings(sitter_id);
CREATE INDEX idx_bookings_client_id ON bookings(client_id);
CREATE INDEX idx_bookings_start_time ON bookings(start_time);

-- ==============================
-- VISIT REPORTS
-- ==============================
CREATE TABLE IF NOT EXISTS visit_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE NOT NULL,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  note TEXT,
  photo_urls TEXT[] DEFAULT '{}',
  share_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE visit_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters manage own reports" ON visit_reports
  FOR ALL USING (sitter_id = auth.uid());

-- Public read via share token (no auth needed for clients)
CREATE POLICY "Public read via share token" ON visit_reports
  FOR SELECT USING (share_token IS NOT NULL);

CREATE INDEX idx_visit_reports_booking_id ON visit_reports(booking_id);

-- ==============================
-- INVOICES
-- ==============================
CREATE TABLE IF NOT EXISTS invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  client_id UUID REFERENCES clients(id) NOT NULL,
  booking_ids UUID[] DEFAULT '{}',
  line_items JSONB NOT NULL DEFAULT '[]',
  total NUMERIC(10,2) NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','cancelled')),
  stripe_payment_intent_id TEXT,
  share_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  sent_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Sitters manage own invoices" ON invoices
  FOR ALL USING (sitter_id = auth.uid());

CREATE POLICY "Public read invoice via share token" ON invoices
  FOR SELECT USING (share_token IS NOT NULL);

CREATE INDEX idx_invoices_sitter_id ON invoices(sitter_id);
CREATE INDEX idx_invoices_client_id ON invoices(client_id);

-- ==============================
-- BOOKING REQUESTS (public self-booking)
-- ==============================
CREATE TABLE IF NOT EXISTS booking_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE NOT NULL,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  pet_name TEXT,
  service_type TEXT,
  preferred_dates TEXT,
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

-- Public can INSERT (no auth required)
CREATE POLICY "Public can submit booking requests" ON booking_requests
  FOR INSERT WITH CHECK (true);

-- Sitters see their own requests
CREATE POLICY "Sitters see own booking requests" ON booking_requests
  FOR SELECT USING (sitter_id = auth.uid());

CREATE POLICY "Sitters update own booking requests" ON booking_requests
  FOR UPDATE USING (sitter_id = auth.uid());

CREATE INDEX idx_booking_requests_sitter_id ON booking_requests(sitter_id);

-- ==============================
-- STORAGE BUCKETS (via Supabase dashboard or CLI)
-- ==============================
-- CREATE BUCKET visit-photos (public: false, max file size: 5MB)
-- CREATE BUCKET logos (public: true, max file size: 2MB)
