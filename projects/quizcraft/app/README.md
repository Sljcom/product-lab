# QuizCraft App

> Live multiplayer trivia game creator — AI-powered quiz generation, no app required for players.

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build:** Vite 7
- **Styling:** TailwindCSS 4 + clsx
- **Routing:** React Router v7
- **State:** Zustand (game state), TanStack Query v5 (server state)
- **Forms:** React Hook Form + Zod
- **Backend:** Supabase (Auth, PostgreSQL, Realtime Channels, Edge Functions)
- **AI:** OpenAI GPT-4o-mini (via Supabase Edge Function)
- **PWA:** Manifest + service worker ready

## Setup

1. Clone the repo and install dependencies:
   ```bash
   cd projects/quizcraft/app
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your Supabase + OpenAI keys:
   ```bash
   cp .env.example .env.local
   ```

3. Run the Supabase migrations (in order) against your Supabase project:
   - `supabase/migrations/001_profiles.sql`
   - `supabase/migrations/002_decks_questions.sql`
   - `supabase/migrations/003_games.sql`
   - `supabase/migrations/004_rls_policies.sql`

4. Deploy the Edge Function:
   ```bash
   supabase functions deploy generate-quiz
   ```

5. Start the dev server:
   ```bash
   npm run dev
   ```

## Environment Variables

```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_APP_URL=http://localhost:5173
# OpenAI key is set in Supabase Edge Function secrets, not client-side
```

## Features Implemented

### Must Have (MVP)
- [x] AI Quiz Generation (topic input, difficulty, question count)
- [x] Quiz Deck Management (create, edit, delete, save)
- [x] Live Multiplayer Game Engine (host, join, play, results)
- [x] Guest Play (no account required — join with display name)
- [x] User Accounts & Auth (Supabase Auth — email/password, Google OAuth)
- [x] Team/Group Scoring Mode (team assignment, team scores)
- [x] Responsive Mobile-First Design (PWA-ready)
- [x] Privacy & GDPR Compliance (cookie consent, privacy policy, data export, account deletion)

### Additional Features
- [x] Browse public quizzes with search and category filters
- [x] Quiz detail page with question preview and difficulty breakdown
- [x] Share game results (Web Share API / clipboard)
- [x] User profile with stats (games, wins, score)
- [x] Dashboard with deck management
- [x] Real-time game sync via Supabase Channels

## Project Structure

```
src/
├── components/       # Shared UI (Button, Card, Modal, etc.)
├── features/         # Feature-specific code
│   ├── auth/         # Sign in, sign up, auth provider
│   ├── browse/       # Public quiz browsing + detail
│   ├── dashboard/    # User dashboard, deck cards, stats
│   ├── game/         # Game engine (lobby, play, results, join)
│   ├── privacy/      # Privacy policy page
│   ├── profile/      # User profile + settings
│   └── quiz/         # Quiz creation, editing, AI generation
├── hooks/            # Shared hooks
├── lib/              # Utils, constants, Supabase client, schemas
└── types/            # TypeScript type definitions
```

## File Count

- 66 TypeScript/TSX source files
- 4 SQL migration files
- 1 Supabase Edge Function
- 86 total project files (excluding node_modules)
