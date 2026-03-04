# TypeRace.club

> A daily-themed multiplayer typing speed game — race strangers and friends in real-time, with daily themed text challenges (movie quotes, poetry, dev docs), seasonal tournaments, and club/team leaderboards.

## Status
- [x] Phase 1: Ideation (Score: 7.5/10)
- [x] Phase 2: Market Research — ALL GATES PASS (2026-02-17)
- [x] Phase 3: Persona Testing — ALL GATES PASS — 4/4 try, 2/4 pay (2026-02-17)
- [x] Phase 4: Design & Features — ALL GATES PASS (2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-17) — tsc 0 errors, HTTP 200
- [x] Phase 6: Review — COMPLETE (2026-02-17) — Score: 8.0/10 — SHIP IT

**Current Phase:** COMPLETE — Project #35
**Score:** 8.0/10
**Date Started:** 2026-02-17
**Date Completed:** 2026-02-17

## Problem
TypeRacer (the original) has 2010-era design and 300M+ races but no social club system or daily themed challenges. Nitro Type is gamified for kids (car skins, K-12 focus). Monkeytype is excellent solo but lacks daily themed challenges and team/club social features. No typing game has the "Wordle effect" — a daily themed prompt that everyone experiences on the same day, creating shared moments and social sharing.

## Solution
TypeRace.club is a beautifully designed, community-driven multiplayer typing game with daily themed text challenges, real-time races, and a club/team system for competitive groups.

## Target Audience
Developers, competitive typists, students, mechanical keyboard enthusiasts who want daily typing practice with a social/competitive angle. Primary: 18-35 year olds who care about productivity and typing speed.

## Key Differentiators
- **Daily themed text:** Creates shared experience + Twitter-shareable moment ("I typed Hemingway at 87 WPM today")
- **Club system:** Group-based competition — office teams, Discord servers, keyboard communities
- **Modern design:** TypeRacer looks like 2009; we look like 2026
- **Text variety:** Movie quotes, code snippets, literature, philosophy — curated categories

## Monetization
- **Free tier:** unlimited daily races, basic stats, 1 club membership
- **Pro ($4/mo):** detailed analytics, custom themes, unlimited clubs, priority matchmaking
- **Display ads:** for free/anonymous users between races
- **Projected revenue:** $8K-15K/mo at 50K MAU (optimistic 12-month target)

## Tech Stack (Confirmed Phase 4)
- React + Vite + TypeScript (SPA, no SSR needed) — strict: true
- TailwindCSS + clsx for styling; custom @theme with Ink/Race Gold palette
- Supabase (auth, PostgreSQL, Realtime WebSockets for live races)
- Zustand (race + user state) + TanStack Query (server state)
- Framer Motion (animations) + Lucide React (icons)
- Space Grotesk + Inter + Lora (@fontsource packages)
- Stripe (Pro/Club Pro subscriptions)
- Vercel hosting

## Setup Instructions

### Prerequisites
- Node.js 18+
- Supabase account (free tier works for MVP)

### Local Development

```bash
cd projects/typerace-club/app
npm install
cp .env.example .env
# Fill in your Supabase URL and anon key in .env
npm run dev
```

The app runs at http://localhost:5173. Without real Supabase credentials, it uses fallback text data for the daily race.

### Production Deployment

1. Create a Supabase project at supabase.com
2. Run the database schema from `STRUCTURE.md`
3. Enable Supabase Auth (Google OAuth + email)
4. Deploy to Vercel: `vercel --prod`
5. Set environment variables in Vercel dashboard

## Environment Variables

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your-key
VITE_APP_URL=https://typerace.club
```
