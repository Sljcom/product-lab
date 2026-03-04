# WordForge

> A free, no-install daily browser word puzzle — build words from a forge of letters, chain combos for bonus points, and share your result. A fresh daily mechanic that stands apart from Wordle clones.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research — ALL GATES PASS (2026-02-17)
- [x] Phase 3: Persona Testing — ALL GATES PASS (5/5 try, 4/5 regular users, 2026-02-17)
- [x] Phase 4: Design & Features — ALL GATES PASS (2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-17) — tsc: 0 errors, HTTP 200 verified
- [x] Phase 6: Review — COMPLETE (2026-02-17) — Score: 8.5/10 — SHIP IT

## Problem
Post-Wordle, word puzzle fans want fresh daily challenges. But the market is full of Wordle clones — same guess-the-5-letter-word mechanic, just reskinned. Players want a new twist on word games: something that's still quick (5-10 minutes), shareable, and playable without creating an account.

## Solution
WordForge is a daily word-building puzzle where players use a "forge" of 9-12 letters to build as many valid words as possible in 90 seconds, then compare their score on a global leaderboard. The daily puzzle is the same for everyone (seeded by date), enabling the social sharing mechanic that made Wordle viral. A combo multiplier rewards players who build longer words. Share your score grid to social media in one click.

## Target Audience
- Casual gamers aged 25-55 who enjoy daily word/brain puzzles
- NYT Games / Wordle players looking for something new
- Office workers seeking a quick daily mental break

## Key Differentiators
- **New mechanic:** Word-building under time pressure vs. guessing — feels fresh vs. Wordle clones
- **No account required to play** — zero friction entry
- **Combo multiplier system** — skill ceiling beyond Wordle
- **Daily seed + global leaderboard** — social/competitive layer
- **Share results to social** — viral growth mechanic baked in

## Quick Start

```bash
cd projects/wordforge/app
npm install
npm run dev
# Open http://localhost:5173
```

## Environment Variables (optional — for leaderboard)

Create `projects/wordforge/app/.env.local`:
```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

The app works fully without Supabase — leaderboard features are gracefully disabled.

## Supabase Setup (optional leaderboard)

Run this SQL in your Supabase project:

```sql
create table leaderboard (
  id uuid primary key default gen_random_uuid(),
  nickname text not null,
  score integer not null,
  word_count integer not null,
  best_word text not null,
  puzzle_number integer not null,
  created_at timestamptz default now()
);

create index on leaderboard (puzzle_number, score desc);

-- Enable RLS
alter table leaderboard enable row level security;

-- Allow anonymous inserts and selects
create policy "public read" on leaderboard for select using (true);
create policy "public insert" on leaderboard for insert with check (true);
```

## Architecture

```
app/src/
├── components/      # Reusable UI components
│   ├── Logo.tsx         — WordForge SVG logo/wordmark
│   ├── LetterTile.tsx   — Individual forge tile
│   ├── ForgeGrid.tsx    — 4×3 grid of tiles
│   ├── WordBuilder.tsx  — Current word + submit/clear
│   ├── GameTimer.tsx    — Countdown with progress bar
│   ├── ScoreDisplay.tsx — Animated score + combo badge
│   ├── UsedWords.tsx    — Scrollable submitted words list
│   └── Toast.tsx        — Notification toasts
├── screens/         # Full-page views
│   ├── HomeScreen.tsx   — Landing page + how to play
│   ├── GameScreen.tsx   — Main game (timer, grid, builder)
│   └── ResultsScreen.tsx — Score, breakdown, leaderboard, share
├── stores/
│   └── gameStore.ts     — Zustand game state
├── lib/
│   ├── puzzleEngine.ts  — Seeded tile generation, scoring
│   ├── dictionary.ts    — In-memory word validation
│   ├── leaderboard.ts   — Supabase leaderboard queries
│   └── supabase.ts      — Supabase client (optional)
└── types/
    └── game.ts          — TypeScript interfaces
```
