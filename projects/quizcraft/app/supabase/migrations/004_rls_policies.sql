-- Migration 004: Fix and consolidate RLS policies
-- This migration drops policies created in migrations 001-003 and recreates
-- them with corrected rules (fixes game_players update, game_answers visibility).

-- DROP existing policies to recreate with corrections

-- PROFILES
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can delete own profile" ON profiles;
DROP POLICY IF EXISTS "Anyone can view profiles" ON profiles;
DROP POLICY IF EXISTS "Users update own profile" ON profiles;
DROP POLICY IF EXISTS "Users insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users delete own profile" ON profiles;

-- DECKS
DROP POLICY IF EXISTS "Public decks are viewable by everyone" ON decks;
DROP POLICY IF EXISTS "Authenticated users can create decks" ON decks;
DROP POLICY IF EXISTS "Owners can update their decks" ON decks;
DROP POLICY IF EXISTS "Owners can delete their decks" ON decks;
DROP POLICY IF EXISTS "Public decks readable by all" ON decks;
DROP POLICY IF EXISTS "Owner can CRUD own decks" ON decks;

-- QUESTIONS
DROP POLICY IF EXISTS "Questions are viewable if deck is accessible" ON questions;
DROP POLICY IF EXISTS "Deck owners can insert questions" ON questions;
DROP POLICY IF EXISTS "Deck owners can update questions" ON questions;
DROP POLICY IF EXISTS "Deck owners can delete questions" ON questions;
DROP POLICY IF EXISTS "Questions readable if deck accessible" ON questions;

-- GAMES
DROP POLICY IF EXISTS "Anyone can read games" ON games;
DROP POLICY IF EXISTS "Active games are viewable by everyone" ON games;
DROP POLICY IF EXISTS "Authenticated users can create games" ON games;
DROP POLICY IF EXISTS "Hosts can update own games" ON games;
DROP POLICY IF EXISTS "Hosts can update their games" ON games;

-- GAME PLAYERS
DROP POLICY IF EXISTS "Anyone can read game players" ON game_players;
DROP POLICY IF EXISTS "Game players are viewable by everyone" ON game_players;
DROP POLICY IF EXISTS "Anyone can join games" ON game_players;
DROP POLICY IF EXISTS "Anyone can join a game" ON game_players;
DROP POLICY IF EXISTS "Players can update own record" ON game_players;
DROP POLICY IF EXISTS "Players can update their own record" ON game_players;

-- GAME ANSWERS
DROP POLICY IF EXISTS "Anyone can read answers after game ends" ON game_answers;
DROP POLICY IF EXISTS "Game answers are viewable by everyone" ON game_answers;
DROP POLICY IF EXISTS "Players can insert own answers" ON game_answers;
DROP POLICY IF EXISTS "Players can submit answers" ON game_answers;

-- ============================================================
-- RECREATE ALL POLICIES WITH CORRECT RULES
-- ============================================================

-- PROFILES: anyone can read, owner can update/insert/delete
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON profiles FOR DELETE USING (auth.uid() = id);

-- DECKS: owner CRUD, public decks readable by all
CREATE POLICY "Public decks are viewable by everyone"
  ON decks FOR SELECT USING (is_public = true OR owner_id = auth.uid());

CREATE POLICY "Authenticated users can create decks"
  ON decks FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can update their decks"
  ON decks FOR UPDATE USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can delete their decks"
  ON decks FOR DELETE USING (auth.uid() = owner_id);

-- QUESTIONS: follows deck access
CREATE POLICY "Questions are viewable if deck is accessible"
  ON questions FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM decks
      WHERE decks.id = questions.deck_id
      AND (decks.is_public = true OR decks.owner_id = auth.uid())
    )
  );

CREATE POLICY "Deck owners can insert questions"
  ON questions FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM decks
      WHERE decks.id = questions.deck_id
      AND decks.owner_id = auth.uid()
    )
  );

CREATE POLICY "Deck owners can update questions"
  ON questions FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM decks
      WHERE decks.id = questions.deck_id
      AND decks.owner_id = auth.uid()
    )
  );

CREATE POLICY "Deck owners can delete questions"
  ON questions FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM decks
      WHERE decks.id = questions.deck_id
      AND decks.owner_id = auth.uid()
    )
  );

-- GAMES: anyone can read, host can create/update
CREATE POLICY "Games are viewable by everyone"
  ON games FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create games"
  ON games FOR INSERT WITH CHECK (auth.uid() = host_id);

CREATE POLICY "Hosts can update their games"
  ON games FOR UPDATE USING (auth.uid() = host_id);

-- GAME PLAYERS: anyone can read/join, host updates via server
CREATE POLICY "Game players are viewable by everyone"
  ON game_players FOR SELECT USING (true);

CREATE POLICY "Anyone can join a game"
  ON game_players FOR INSERT WITH CHECK (true);

-- FIX: Players can only update their own record (authenticated or guest via game host)
-- Game host can update any player in their game for score updates
CREATE POLICY "Players can update their own record"
  ON game_players FOR UPDATE USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM games
      WHERE games.id = game_players.game_id
      AND games.host_id = auth.uid()
    )
  );

-- GAME ANSWERS: FIX — only readable after game finishes (prevents cheating)
CREATE POLICY "Game answers readable after game ends"
  ON game_answers FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM games
      WHERE games.id = game_answers.game_id
      AND games.status = 'finished'
    )
    OR EXISTS (
      SELECT 1 FROM games
      WHERE games.id = game_answers.game_id
      AND games.host_id = auth.uid()
    )
  );

CREATE POLICY "Players can submit answers"
  ON game_answers FOR INSERT WITH CHECK (true);

-- Additional index for browse filtering performance
CREATE INDEX IF NOT EXISTS idx_decks_category ON decks(category) WHERE category IS NOT NULL;
