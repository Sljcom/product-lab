-- FeedVault Migration 002: Feed count RPC functions
-- These functions safely increment/decrement the feed_count
-- denormalized counter in the profiles table.
-- SECURITY DEFINER: runs as the function owner (bypasses RLS for this specific update)

CREATE OR REPLACE FUNCTION public.increment_feed_count(user_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE public.profiles
  SET feed_count = feed_count + 1,
      updated_at = now()
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.decrement_feed_count(user_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE public.profiles
  SET feed_count = GREATEST(0, feed_count - 1),
      updated_at = now()
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
