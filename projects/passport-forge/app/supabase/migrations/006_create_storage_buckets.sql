-- Create storage buckets for product photos and brand logos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('product-photos', 'product-photos', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
  ('brand-logos', 'brand-logos', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']);

-- Storage policies for product-photos
CREATE POLICY "Public read access for product photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-photos');

CREATE POLICY "Authenticated upload for product photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-photos' AND auth.role() = 'authenticated');

CREATE POLICY "Users can delete own product photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Storage policies for brand-logos
CREATE POLICY "Public read access for brand logos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'brand-logos');

CREATE POLICY "Authenticated upload for brand logos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'brand-logos' AND auth.role() = 'authenticated');

CREATE POLICY "Users can delete own brand logos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'brand-logos' AND auth.uid()::text = (storage.foldername(name))[1]);
