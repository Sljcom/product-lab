# BoardBuddy

> A beautiful, zero-download web app for tracking scores during board game nights — everyone joins from their phone via a shared link.

## Status
- [x] Phase 1: Ideation (Cycle 7, Score: 8)
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features (ALL GATES PASSED)
- [x] Phase 5: Development (COMPLETE)
- [x] Phase 6: Review (COMPLETE)

### Phase 5 Feature Checklist
- [x] Create Game Room (name, scoring format, categories, host setup)
- [x] Join Room via Link/QR (no download, no signup, name + color)
- [x] Real-Time Score Sync (Supabase Realtime subscriptions)
- [x] Multiple Scoring Formats (points up/down, rounds, categories)
- [x] Turn Indicator (visual indicator + "Next Turn" button)
- [x] Game Summary & Winner (final rankings + confetti animation)
- [x] Player Management (avatars, colors, reconnection)
- [x] Landing Page (hero section, how it works, CTAs)
- [x] PWA / Responsive Design (manifest, mobile-first)
- [x] Cookie Consent Banner (GDPR-compliant, accept/reject)
- [x] Privacy Policy Page (/privacy)
- [x] Auth (sign in, sign up with Supabase Auth)
- [x] Game History (past games list, detail view)
- [x] Player Statistics (games played, wins, win rate, favorite game)
- [x] Settings (export data, delete account)
- [x] Undo/Redo (undo last score change)
- [x] Database Migration (SQL schema with RLS policies)

## Problem

Board game and card game nights have no good shared score tracking solution. People use:
- Paper scorecards (easy to lose, no history)
- Notes app on one phone (ugly, not shared, one person has to track)
- Nothing (arguments about scores and whose turn is it?)

Existing score tracker apps are **native apps** (iOS/Android only), requiring downloads and often only working on one device. No web-based, multiplayer, shared-phone solution exists where everyone joins from their own device via a link.

## Solution

BoardBuddy is a responsive PWA where one person creates a game room and shares a link/QR code. All players join from their phones — no download, no signup. Features:
- Multiple scoring formats (points, rounds, categories)
- Real-time score sync across all players' devices
- Turn indicator ("whose turn is it?")
- Win/loss history and player statistics
- Fun animations and celebrations on wins
- Works offline once loaded (PWA)

## Quick Start

### Prerequisites
- Node.js 18+
- A Supabase project (free tier works)

### Setup

1. **Clone and install:**
   ```bash
   cd projects/boardbuddy/app
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com)

3. **Run the database migration:**
   - Go to Supabase Dashboard > SQL Editor
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Run the query

4. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase URL and anon key from the project settings.

5. **Run the dev server:**
   ```bash
   npm run dev
   ```

6. **Open** `http://localhost:5173`

### Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

## Tech Stack

- **Frontend:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** TailwindCSS + clsx
- **State:** Zustand + Supabase Realtime
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Routing:** React Router v7
- **Forms:** React Hook Form + Zod
- **Animations:** Framer Motion
- **QR Codes:** qrcode.react
- **Hosting:** Vercel (recommended)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project at [vercel.com](https://vercel.com) → New Project
3. Framework: **Vite**, Build: `npm run build`, Output: `dist`
4. Set environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
5. Deploy — auto-deploys on every push to main

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com) (free tier)
2. Run `supabase/migrations/001_initial_schema.sql` in SQL Editor
3. Copy project URL and anon key from Settings → API
4. Verify Realtime is enabled for `rooms`, `players`, and `scores` tables

See `REVIEW.md` for full deployment instructions and post-deployment checklist.

## Target Audience

- **Board game enthusiasts** — 80M+ Americans play board games regularly
- **Card game players** — poker nights, UNO, Hearts (120M+ in US)
- **Families** — 48% cite family game nights as primary board game use
- **Board game cafes** — 2,500+ in the US and growing
- **Casual gamers** — anyone who plays games socially

## Key Differentiator

1. **Zero-download, web-based** — everyone joins via link/QR, no app store visit
2. **Multiplayer shared scoring** — each player tracks from their own phone, synced in real-time
3. **Universal** — works for ANY game (not game-specific)
4. **Turn management** — solves the "whose turn is it?" problem
5. **History and stats** — track who wins across game nights over time
6. **Free and beautiful** — delightful UX with animations and celebrations
