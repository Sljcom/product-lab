# QuizCraft

> Live multiplayer trivia game creator — think Kahoot but free, more customizable, no download, and powered by AI question generation.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features (Gate PASS)
- [x] Phase 5: Development (COMPLETE)
- [x] Phase 6: Review (COMPLETE — READY FOR DEPLOYMENT)

## Problem
Kahoot costs $420/yr for business use and $69/yr for teachers. Free alternatives (Quizizz, Blooket) are education-focused with childish UIs unsuitable for adult friend groups, corporate teams, or pub quiz hosts. Creating quiz questions manually is tedious — no existing tool does AI generation well. Most platforms require ALL players to create accounts, which kills participation.

## Solution
A web-based (PWA) multiplayer trivia platform where anyone can:
- Create custom quiz decks or use AI to generate questions from any topic instantly
- Host live games with a shareable join code/link — no app download, no account required for players
- Play in real-time with friends, classrooms, or corporate teams
- Track persistent leaderboards and stats
- Works on any device via browser

## Target Audience
1. **Friend groups** hosting game nights (200M+ play trivia regularly worldwide)
2. **Teachers & trainers** running classroom quizzes (60M+ teachers globally)
3. **Corporate teams** doing virtual team-building (hybrid work standard in 2026)
4. **Pub quiz hosts** digitizing their events

## Key Differentiator
- **AI question generation** from any topic — no manual question creation needed
- **No account required for players** — join via link, pick a name, play instantly
- **1/10th the price of Kahoot** — free for casual use, $4.99/mo for premium
- **Adult-friendly design** — clean, modern UI (not childish like Blooket/Gimkit)
- **PWA** — works on any device, installable, offline deck viewing

## Tech Stack
- **Frontend:** React 19 + Vite 7 + TypeScript 5.9
- **Styling:** TailwindCSS 4 with clsx
- **State:** Zustand (game state) + TanStack React Query (server state)
- **Routing:** React Router v7
- **Backend/DB:** Supabase (PostgreSQL + Auth + Realtime)
- **Forms:** React Hook Form + Zod validation
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Quick Start

### Prerequisites
- Node.js 18+
- npm
- A Supabase project (free tier works)

### Setup
1. Navigate to the app directory:
   ```bash
   cd projects/quizcraft/app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Fill in your Supabase credentials in `.env`:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_APP_URL=http://localhost:5173
   ```

5. Run the database migrations in your Supabase SQL Editor (in order):
   - `supabase/migrations/001_profiles.sql`
   - `supabase/migrations/002_decks_questions.sql`
   - `supabase/migrations/003_games.sql`
   - `supabase/migrations/004_rls_policies.sql`

6. Enable Realtime on the following tables in Supabase Dashboard:
   - `games`
   - `game_players`
   - `game_answers`

7. Start the development server:
   ```bash
   npm run dev
   ```

### Build for Production
```bash
npm run build
npm run preview
```

## Features Implemented (Must Have)

- [x] **AI Quiz Generation** — Enter a topic, get instant multiple-choice questions with adjustable difficulty
- [x] **Quiz Deck Management** — Create, edit, save, and organize quiz decks with categories
- [x] **Live Multiplayer Game Engine** — Real-time question sync, countdown timers, instant feedback, live leaderboard
- [x] **Guest Play** — Join with just a display name, no account required
- [x] **User Accounts** — Sign up/in via Supabase Auth, persistent stats and saved decks
- [x] **Team/Group Scoring Mode** — Enable teams during game setup
- [x] **Responsive Mobile-First Design** — Touch-friendly on phones, host-friendly on desktop
- [x] **Privacy & GDPR Compliance** — Cookie consent, privacy policy, data export, account deletion

## Features Implemented (Should Have)

- [x] **Browse & Discover** — Search public quiz decks by category and keyword
- [x] **Player Profiles & Stats** — Games played, wins, total score tracking

## Pages & Routes

| Route | Page | Auth Required |
|-------|------|:---:|
| `/` | Landing page | No |
| `/signin` | Sign in | No |
| `/signup` | Sign up | No |
| `/join` | Join game (enter code) | No |
| `/join/:code` | Join game (direct link) | No |
| `/browse` | Browse public quizzes | No |
| `/quiz/:id` | Quiz detail & preview | No |
| `/privacy` | Privacy policy | No |
| `/game/:id/lobby` | Game lobby (waiting room) | No |
| `/game/:id/play` | Live game play | No |
| `/game/:id/results` | Game results & rankings | No |
| `/dashboard` | My quizzes dashboard | Yes |
| `/create` | Create new quiz | Yes |
| `/edit/:deckId` | Edit quiz deck | Yes |
| `/game/setup/:deckId` | Game setup (options) | Yes |
| `/profile` | User profile & stats | Yes |
| `/settings` | Account settings | Yes |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `VITE_APP_URL` | App base URL for sharing game links |

## Deployment (Vercel)

1. **Supabase Setup:**
   - Create a new Supabase project at supabase.com (free tier)
   - Run all 4 migration files in the SQL Editor (in order: 001-004)
   - Enable Realtime on `games`, `game_players`, `game_answers` tables
   - Configure Auth: enable email/password, add Google OAuth (optional)
   - Deploy the Edge Function: `supabase functions deploy generate-quiz`
   - Set OpenAI API key in Edge Function secrets: `supabase secrets set OPENAI_API_KEY=sk-...`

2. **Vercel Deployment:**
   - Connect your Git repo to Vercel
   - Set framework preset to "Vite"
   - Set root directory to `projects/quizcraft/app`
   - Add environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_URL`
   - Deploy

3. **Post-Deploy Verification:**
   - Verify cookie consent banner appears on first visit
   - Test signup/signin flow
   - Create a quiz with AI generation
   - Start a game and join from another browser/device
   - Verify privacy policy page loads at /privacy

## Known Issues (from Phase 6 Review)

See `REVIEW.md` for the full review. Key items:
- Mobile hamburger menu not implemented (nav links hidden on small screens)
- Free tier deck limits are client-side only (not enforced by RLS)
- Toggle switches in Game Setup lack ARIA attributes
- Multi-round quiz format (pub quiz style) deferred to post-launch
