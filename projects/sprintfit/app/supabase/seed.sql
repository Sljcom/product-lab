-- SprintFit Development Seed Data
-- Run this after the initial migration to populate with test data

-- Note: In production, profiles are auto-created via the handle_new_user() trigger
-- For local development, you'd create auth users through Supabase Auth first,
-- then this seed data populates challenges for testing

-- Sample public challenges (creator_id must match a real auth.users id)
-- Replace 'YOUR_USER_ID' with an actual user UUID after signing up

-- INSERT INTO challenges (creator_id, title, description, activity_type, unit, daily_goal, start_date, end_date, is_public, slug, status) VALUES
-- ('YOUR_USER_ID', '7-Day Plank Challenge', 'Hold a plank every day for a week!', 'plank', 'seconds', 60, CURRENT_DATE, CURRENT_DATE + INTERVAL '7 days', true, 'plank-7day-demo', 'active'),
-- ('YOUR_USER_ID', '30-Day Step Challenge', 'Walk 10,000 steps every day for a month', 'steps', 'steps', 10000, CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', true, 'steps-30day-demo', 'active'),
-- ('YOUR_USER_ID', 'Push-Up Week', 'Do push-ups every day for 7 days', 'pushups', 'reps', 20, CURRENT_DATE, CURRENT_DATE + INTERVAL '7 days', true, 'pushups-week-demo', 'active');
