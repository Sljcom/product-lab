-- Migration 002: Row Level Security policies

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.landlords ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.landlord_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_properties ENABLE ROW LEVEL SECURITY;

-- USERS policies
CREATE POLICY "Users can read own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- PROPERTIES policies
CREATE POLICY "Properties are publicly readable" ON public.properties
  FOR SELECT USING (true);

CREATE POLICY "Service role can insert properties" ON public.properties
  FOR INSERT WITH CHECK (true);

-- LANDLORDS policies
CREATE POLICY "Landlords are publicly readable" ON public.landlords
  FOR SELECT USING (true);

CREATE POLICY "Service role can manage landlords" ON public.landlords
  FOR ALL USING (true);

-- REVIEWS policies
CREATE POLICY "Approved reviews are publicly readable" ON public.reviews
  FOR SELECT USING (moderation_status = 'approved');

CREATE POLICY "Users can read own reviews" ON public.reviews
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can insert reviews" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending reviews" ON public.reviews
  FOR UPDATE USING (auth.uid() = user_id AND moderation_status = 'pending');

CREATE POLICY "Users can delete own pending reviews" ON public.reviews
  FOR DELETE USING (auth.uid() = user_id AND moderation_status = 'pending');

-- REVIEW PHOTOS policies
CREATE POLICY "Review photos are publicly readable" ON public.review_photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.reviews r
      WHERE r.id = review_id AND r.moderation_status = 'approved'
    )
  );

CREATE POLICY "Users can insert photos for own reviews" ON public.review_photos
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.reviews r
      WHERE r.id = review_id AND r.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own review photos" ON public.review_photos
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.reviews r
      WHERE r.id = review_id AND r.user_id = auth.uid()
    )
  );

-- LANDLORD RESPONSES policies
CREATE POLICY "Landlord responses are publicly readable" ON public.landlord_responses
  FOR SELECT USING (true);

-- SAVED PROPERTIES policies
CREATE POLICY "Users can read own saved properties" ON public.saved_properties
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can save properties" ON public.saved_properties
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave properties" ON public.saved_properties
  FOR DELETE USING (auth.uid() = user_id);
