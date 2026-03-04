# TypeTown

> A visually stunning multiplayer typing speed game where you race others in real-time rooms, challenge custom text, climb the leaderboard, and share your speed card — the modern TypeRacer that actually looks good.

## Status
- [x] Phase 2: Market Research — PASSED (2026-02-17)
- [x] Phase 3: Persona Testing — PASSED (2026-02-17)
- [x] Phase 4: Design & Features — PASSED (2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-18)
- [x] Phase 6: Review — COMPLETE (2026-02-18)

## Problem
TypeRacer looks like a 2008 website. Monkeytype is excellent but single-player focused with no real social layer. keybr is pure drills. There's no modern, beautifully designed typing game with real-time multiplayer rooms, custom text options, and shareable results — the "Wordle share" for typing speed.

## Solution
TypeTown is a real-time multiplayer typing race game with:
- Live 1v1 and group race rooms (up to 8 players)
- Custom text challenges (book excerpts from Project Gutenberg, code snippets, song lyrics)
- Beautiful WPM/accuracy speed cards shareable on social media
- Personal stats dashboard with WPM trends over time
- Daily challenge (fixed text for the day — global leaderboard)
- Free to play, Pro unlocks custom rooms and private leagues

## Target Audience
- Students and knowledge workers who want to improve their typing speed
- Developers who spend all day typing and take keyboard speed seriously
- Casual competitive gamers who want a fun 3-minute game during breaks
- TypeRacer and Monkeytype users looking for a fresher, more social experience
- The mechanical keyboard community (3M subreddit members) who obsess over WPM

## Key Differentiator
- **Modern design** — TypeRacer's UI is 15+ years old; we look like a 2026 product
- **Social + shareable** — speed card sharing creates viral loops (like Wordle)
- **Custom text** — race your own text, code, book quotes, not just generic passages
- **Daily challenge** — daily habit-building mechanic with a global leaderboard
- **Free forever for core** — no paywall on public rooms or daily challenge

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Setup
```bash
cd projects/type-town/app
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### What Works Without Supabase
The app is fully functional in **local/demo mode** without Supabase:
- Quick Race against bots (2-5 AI opponents with varying WPM)
- Daily Challenge with deterministic daily text selection
- All pages: Landing, Race Lobby, Daily, Dashboard, Leaderboard, Settings, Privacy, 404
- Full typing engine with real-time WPM, accuracy, and progress tracking
- Race countdown animation, progress bars, and results screen
- Cookie consent banner (GDPR compliant)

### What Requires Supabase
To enable persistent features, set up Supabase:
```bash
supabase start          # Start local Supabase stack
supabase status         # Get local API URL and anon key
```
Then update `.env` with the keys from `supabase status`.

Features requiring Supabase:
- User authentication (signup/login)
- Persistent race history and stats
- Global leaderboard (real data)
- Real-time multiplayer rooms (Supabase Realtime)
- Pro subscription (also requires Stripe test keys)

### Environment Variables
| Variable | Required | Default | Notes |
|----------|----------|---------|-------|
| `VITE_SUPABASE_URL` | For auth/DB | `http://localhost:54321` | From `supabase status` |
| `VITE_SUPABASE_ANON_KEY` | For auth/DB | Demo key | From `supabase status` |
| `VITE_APP_URL` | No | `http://localhost:5173` | App base URL |
| `VITE_STRIPE_PUBLISHABLE_KEY` | For payments | Empty | Stripe test mode key |

### Build
```bash
npm run build           # Production build → dist/
npx tsc --noEmit        # TypeScript type check
```

## Tech Stack
- **Frontend:** React 18 + Vite + TypeScript (strict)
- **Styling:** TailwindCSS v4 with custom design tokens
- **Fonts:** Inter, Space Grotesk, JetBrains Mono (via @fontsource)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State:** Zustand
- **Backend:** Supabase (PostgreSQL + Auth + Realtime)
- **Payments:** Stripe
