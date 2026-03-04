# PlotTwist

> A free, browser-based party game where one player writes a wild story setup, everyone submits their own plot twist ending, and the group votes on the funniest one — like Apples to Apples meets creative writing, playable on phones with no app install.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review -- COMPLETE (2026-02-18)

### Phase 5 Feature Checklist
- [x] Room creation & joining (4-letter codes)
- [x] Game lobby (player list, settings, host controls)
- [x] Story prompt selection (50+ curated prompts, custom prompt writing)
- [x] Prompt library (7 categories: everyday, fantasy, workplace, relationships, sci-fi, historical, absurd)
- [x] Plot twist submission (280 char limit, configurable timer 30/60/90s)
- [x] Dramatic twist reveal (one-by-one slide-in animations)
- [x] Voting phase (15s timer, can't vote for own)
- [x] Round scoring & leaderboard
- [x] Final results (winner trophy, game stats, best twist)
- [x] Mobile-first responsive UI
- [x] Landing page (hero, how-it-works, create/join)
- [x] Cookie consent (GDPR-compliant, Accept/Reject equally visible)
- [x] Privacy policy page
- [x] Real-time multiplayer via Supabase Realtime
- [x] Custom SVG illustrations (logo, hero, empty lobby, trophy, 404)
- [x] Dark theme with Electric Violet palette
- [x] Confetti celebration animations
- [x] DevToolsPanel (dev mode only)

## Problem
Party games either cost money (Jackbox is $30/pack), require app installs, or get stale (Cards Against Humanity). There's no free, browser-based creative party game where players generate the content themselves with story prompts.

## Solution
PlotTwist is a browser-based multiplayer party game. One player (the "Author") picks a wild story setup. Everyone else writes their best plot twist ending. All twists are revealed dramatically, the group votes, and the funniest wins the round. No downloads, no accounts required to play, works on any phone.

## Target Audience
- Friend groups (18-35) who play party games
- Game night enthusiasts (Jackbox/CAH fans)
- College students and coworkers
- Long-distance friend groups wanting to play together online

## Quick Start

### Prerequisites
- Node.js 18+
- (Optional) Supabase CLI for local Supabase instance

### Setup

```bash
cd app
npm install
```

### Environment

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

The default `.env` includes a demo Supabase key that works for local development. For real multiplayer across devices, you'll need a Supabase project:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | Yes | Supabase project URL (or `http://localhost:54321` for local) |
| `VITE_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `VITE_APP_URL` | No | App URL (defaults to `http://localhost:5173`) |

### Run

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Local Multiplayer Testing

To test multiplayer locally, open the app in multiple browser tabs or use different browsers. Each tab acts as a separate player.

1. Create a room in Tab 1 (you'll be the Host)
2. Copy the 4-letter room code
3. Join the room from Tab 2 using the code
4. Repeat for more players (3-8 needed)

### For Real Multiplayer (Across Devices)

1. Create a free [Supabase](https://supabase.com) project
2. Copy your project URL and anon key to `.env`
3. Deploy the app (e.g., `vercel deploy`)
4. Share the URL with friends — they join via room code

## Tech Stack
- **Frontend:** React 18 + Vite 7 + TypeScript (strict)
- **Styling:** TailwindCSS v4 + clsx
- **State:** Zustand (game state) + Supabase Realtime (multiplayer sync)
- **Animations:** Framer Motion
- **Routing:** React Router v7
- **Icons:** Lucide React
- **Fonts:** Space Grotesk (headings) + Inter (body) + JetBrains Mono (codes)

## Key Differentiator
- **Free** — no $30 game packs, no paywalls
- **No install** — browser-based, join via room code on any device
- **Player-generated content** — infinite replay value
- **50+ curated story prompts** across 7 categories + custom prompt writing
- **Beautiful dark UI** with dramatic reveal animations

## Deployment

### Deploy to Vercel

```bash
cd app
npm run build
npx vercel deploy --prod
```

### Production Supabase Setup

1. Create a free [Supabase](https://supabase.com) project
2. No database tables needed — PlotTwist uses Realtime broadcast channels only
3. Set environment variables in Vercel:
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
   - `VITE_APP_URL` = your production URL (for share links)

### Custom Domain

1. Add custom domain in Vercel dashboard
2. Update `VITE_APP_URL` environment variable
3. Vercel handles HTTPS automatically

## Known Limitations

- **3-8 players per room** — Spectator mode and larger rooms are post-MVP
- **No reconnection** — Refreshing or closing the tab loses your session
- **Host-dependent** — If the host disconnects, the game stalls for other players
- **No persistent history** — Game data is ephemeral (in-memory only)

See `REVIEW.md` for full review notes, known issues, and post-MVP roadmap.
