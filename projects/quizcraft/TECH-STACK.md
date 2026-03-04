# QuizCraft — Tech Stack

> Phase 4 — 2026-02-16

---

## Platform Decision: React + Vite (SPA/PWA)

**Why React + Vite, not Next.js?**
- QuizCraft is a real-time game — SSR/SEO is not the priority
- The app lives behind gameplay (no public content to index beyond the landing page)
- Vite is simpler, faster builds, less overhead for a game-focused SPA
- Real-time WebSocket connections work better with a pure client-side app
- Landing page SEO can be handled with static HTML or a simple meta tag setup

---

## Core Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 19 + TypeScript | Mandatory per tech stack rules. Functional components, strict mode. |
| **Build** | Vite 6 | Fast builds, HMR, React template with TypeScript |
| **Styling** | TailwindCSS 4 + clsx | Mandatory per tech stack rules. Utility-first, responsive-first. |
| **Routing** | React Router v7 | Client-side routing for SPA navigation |
| **State (local)** | useState / useReducer | Component-level state |
| **State (global)** | Zustand | Game state, auth state — simple and performant |
| **Server state** | TanStack Query v5 | API data fetching, caching, mutations |
| **Forms** | React Hook Form + Zod | Quiz creation forms, auth forms, validated with Zod schemas |
| **Auth** | Supabase Auth | Email/password + Google OAuth. Free tier sufficient. |
| **Database** | Supabase PostgreSQL | Quiz decks, user profiles, game history. Free tier: 500MB, 50K rows. |
| **Realtime** | Supabase Realtime (Channels) | WebSocket-based multiplayer sync. Presence for lobby, broadcast for gameplay. |
| **AI** | OpenAI API (GPT-4o-mini) | Quiz question generation. ~$0.15/1M input tokens, ~$0.60/1M output tokens. |
| **Hosting** | Vercel | Static hosting for Vite build. Free tier: 100GB bandwidth. |
| **PWA** | vite-plugin-pwa | Service worker, offline support, installable. |

---

## Key Library Decisions

### Why Supabase Realtime for Multiplayer?

Supabase Realtime Channels provide:
1. **Presence** — see who's in the game lobby (player joins/leaves)
2. **Broadcast** — send game events (next question, answer submitted, timer sync) to all players
3. **No separate WebSocket server needed** — runs on Supabase infrastructure
4. **Free tier** — 200 concurrent connections, 2M messages/month (plenty for MVP)

Alternative considered: Socket.io on a custom server. Rejected because it requires a separate server deployment, adding cost and complexity.

### Why Zustand for Global State?

- Game state (current question, scores, timer) needs to be globally accessible
- Zustand is simpler than Redux, no boilerplate
- Works well with Supabase Realtime event handlers
- Can persist state to localStorage for PWA offline support

### Why GPT-4o-mini for AI Generation?

- Cheapest OpenAI model with strong instruction-following
- $0.15/1M input tokens, $0.60/1M output tokens
- Fast response times (~1-3 seconds for 20 questions)
- Good at structured output (JSON mode for question/answer format)
- Quality sufficient for trivia — validated during development

### Why NOT a backend server?

QuizCraft can operate as a "serverless" SPA with Supabase handling:
- Auth (Supabase Auth)
- Database (Supabase PostgreSQL + RLS)
- Realtime (Supabase Channels)
- AI calls go through a Supabase Edge Function (to keep the API key server-side)

This eliminates the need for an Express/Fastify server, reducing complexity and hosting costs to $0.

---

## Supabase Edge Functions

For server-side operations that need API keys or privileged access:

| Function | Purpose |
|----------|---------|
| `generate-quiz` | Calls OpenAI API to generate quiz questions. Keeps API key secret. |
| `create-game` | Creates a game session with a unique code. Validates host permissions. |
| `submit-answer` | Records player answers server-side to prevent cheating (optional, MVP can be client-side). |

---

## Database Schema (Supabase PostgreSQL)

### Tables

```sql
-- User profiles (extends Supabase Auth)
profiles (
  id UUID PRIMARY KEY REFERENCES auth.users,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  games_played INTEGER DEFAULT 0,
  games_won INTEGER DEFAULT 0,
  total_score BIGINT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
)

-- Quiz decks
decks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  is_public BOOLEAN DEFAULT false,
  question_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
)

-- Questions within decks
questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deck_id UUID REFERENCES decks(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL, -- ["option A", "option B", "option C", "option D"]
  correct_index INTEGER NOT NULL, -- 0-3
  difficulty TEXT DEFAULT 'medium', -- easy, medium, hard
  time_limit INTEGER DEFAULT 20, -- seconds
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
)

-- Game sessions
games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL, -- 6-char join code
  host_id UUID REFERENCES profiles(id),
  deck_id UUID REFERENCES decks(id),
  status TEXT DEFAULT 'lobby', -- lobby, playing, finished
  settings JSONB DEFAULT '{}', -- timer, team_mode, show_answers, etc.
  current_question INTEGER DEFAULT 0,
  started_at TIMESTAMPTZ,
  finished_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
)

-- Player participation in games
game_players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id), -- NULL for guests
  display_name TEXT NOT NULL,
  team_name TEXT, -- NULL if individual mode
  score INTEGER DEFAULT 0,
  correct_count INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  joined_at TIMESTAMPTZ DEFAULT now()
)

-- Individual answers (for analytics)
game_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  player_id UUID REFERENCES game_players(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id),
  selected_index INTEGER, -- 0-3 or NULL if timed out
  is_correct BOOLEAN NOT NULL,
  answer_time_ms INTEGER, -- milliseconds to answer
  points_awarded INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
)
```

### Row Level Security (RLS)

```sql
-- Profiles: users can read all, update own
-- Decks: owners can CRUD, public decks readable by all
-- Questions: follows deck access
-- Games: anyone can read active games, host can update
-- Game players: anyone in the game can read, server-side insert
-- Game answers: players can insert own, read after game ends
```

---

## Environment Variables

```env
# Supabase
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...

# OpenAI (server-side only — used in Edge Functions)
OPENAI_API_KEY=sk-...

# App
VITE_APP_URL=https://quizcraft.app
```

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

---

## Estimated Infrastructure Costs

| Service | Free Tier | Estimated Cost at 1K Users | At 10K Users |
|---------|----------|---------------------------|--------------|
| Supabase | 500MB DB, 1GB storage, 50K auth users, 200 concurrent realtime | $0 | $25/mo (Pro) |
| Vercel | 100GB bandwidth, unlimited deploys | $0 | $0 (static site) |
| OpenAI API | None, pay-per-use | ~$5/mo | ~$30/mo |
| **Total** | **$0** | **~$5/mo** | **~$55/mo** |

Costs are minimal until significant scale. Revenue from 50 Pro subscribers ($250/mo) covers 10K user infrastructure easily.
