-- Migration 004: Demo seed data (only applied manually or via DEMO_MODE)
-- Run: supabase db seed (or apply manually for local dev)

-- Demo landlords
INSERT INTO public.landlords (id, name, company_name, verified, claimed_at)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'Marcus Chen', 'Northside Properties LLC', false, null),
  ('00000000-0000-0000-0000-000000000002', 'Sarah Williams', 'Urban Living Management', true, '2024-09-15T10:00:00Z'),
  ('00000000-0000-0000-0000-000000000003', 'Fremont Realty Group', 'Fremont Realty Group', true, '2024-10-10T10:00:00Z')
ON CONFLICT (id) DO NOTHING;

-- Demo properties
INSERT INTO public.properties (id, address_line1, city, state, zip, country, lat, lng, landlord_id)
VALUES
  ('10000000-0000-0000-0000-000000000001', '2847 N Clark St', 'Chicago', 'IL', '60657', 'US', 41.9415, -87.6437, '00000000-0000-0000-0000-000000000001'),
  ('10000000-0000-0000-0000-000000000002', '1401 W Belmont Ave', 'Chicago', 'IL', '60657', 'US', 41.9395, -87.6639, '00000000-0000-0000-0000-000000000002'),
  ('10000000-0000-0000-0000-000000000003', '512 E 6th St', 'Austin', 'TX', '78701', 'US', 30.2645, -97.7305, '00000000-0000-0000-0000-000000000001'),
  ('10000000-0000-0000-0000-000000000004', '3214 Fremont Ave N', 'Seattle', 'WA', '98103', 'US', 47.6591, -122.3497, '00000000-0000-0000-0000-000000000003'),
  ('10000000-0000-0000-0000-000000000005', '890 Valencia St', 'San Francisco', 'CA', '94110', 'US', 37.7588, -122.4213, '00000000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO NOTHING;
