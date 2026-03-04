# LoopNote

> Speak your day in 60 seconds — LoopNote transcribes your voice, tracks your mood over time, and shows you emotional patterns you'd never notice writing manually.

## Status
- [x] Phase 1: Ideation (Score: 7.5/10)
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review — Score 8.5/10 — SHIP IT

## Problem

Journaling has proven mental health benefits, but most people quit within weeks because typing feels like homework. Voice is fast and natural — you'd speak to a friend about your day, so why not speak to your journal?

Existing voice journaling apps (Day One, Reflectly, Talk Journal, Rosebud) all require:
- App downloads (not web-based)
- Monthly subscriptions ($4-10/mo) just to access their core features
- AI "coaches" that feel performative

The core unmet need: **a beautiful web journaling experience that works with your voice, shows your mood trends over time, and doesn't cost money to use the basics.**

## Solution

LoopNote is a web-based voice journal with mood pattern visualization:
1. **Speak** — press record, speak for 30-90 seconds, stop
2. **Transcribe** — Web Speech API converts to text instantly (no API cost)
3. **Tag mood** — quick 1-5 scale after each entry (optional)
4. **Visualize** — see your mood graph over weeks, word clouds from entries, emotional pattern insights

Free for unlimited entries. Pro unlocks advanced visualizations, data export, and themes.

## Target Audience

- 25-40 adults who want mental wellness habits without therapy costs
- People who've tried journaling apps and quit because typing is too much friction
- Remote workers dealing with isolation and work-life blur
- Therapy patients assigned journaling homework who want a modern tool

## Key Differentiator

- **Web-based, no download** — works in any browser, instant start
- **Free core** — unlimited voice entries with no subscription required
- **Mood pattern visualization** — see emotional trends from speaking, not just text logs
- **Privacy-first** — voice processed locally in browser (Web Speech API), only transcripts stored

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- (Optional) Supabase CLI for full auth + database
- (Optional) Stripe CLI for webhook testing

### Run in Demo Mode (fastest)

```bash
cd projects/loop-note/app
npm install
# .env already has VITE_DEMO_MODE=true
npm run dev
```

Open http://localhost:5173 (or 5174 if port is taken). The app loads with 14 demo journal entries and bypasses authentication completely.

### Run with Real Supabase (full auth + persistence)

```bash
# Install Supabase CLI
brew install supabase/tap/supabase

# Start local Supabase
supabase start

# Copy connection details into .env
# Run: supabase status → copy API URL and anon key
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<anon key from supabase status>

# Apply migrations
supabase db push

# Set VITE_DEMO_MODE=false in .env, then:
npm run dev
```

### Run with Stripe (Pro subscription testing)

```bash
# Get test keys from https://dashboard.stripe.com/test/apikeys
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Forward webhooks locally
stripe listen --forward-to localhost:5174/api/webhooks/stripe
# Copy the webhook secret into .env: STRIPE_WEBHOOK_SECRET=whsec_...
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_DEMO_MODE` | No | Set `true` to bypass auth and use mock data |
| `VITE_SUPABASE_URL` | Yes (non-demo) | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes (non-demo) | Supabase anon key |
| `VITE_APP_URL` | No | App URL (default: localhost) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Pro only | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | Pro only | Stripe webhook secret |

**Keys pre-filled in .env:** `VITE_DEMO_MODE=true`, localhost URLs, demo Supabase anon key
**Keys requiring user supply:** Stripe keys (Pro checkout only)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Language | TypeScript (strict) |
| Styling | TailwindCSS v4 |
| Icons | Lucide React |
| Animations | Framer Motion |
| Routing | React Router v7 |
| State | Zustand |
| Server state | TanStack Query |
| Forms | React Hook Form + Zod |
| Voice | Web Speech API (browser native) |
| Auth | Supabase Auth |
| Database | Supabase (PostgreSQL) |
| Payments | Stripe |
| Fonts | @fontsource/instrument-serif + @fontsource/inter |

## Voice Recording Support

| Browser | Support |
|---------|---------|
| Chrome | Full support |
| Edge | Full support |
| Safari | Full support |
| Firefox | Not supported — text fallback available |

---

## App Pages

| Route | Page |
|-------|------|
| `/` | Landing page with hero, features, pricing |
| `/journal` | Voice recording + entry list |
| `/insights` | Mood calendar + stats + line chart (Pro) |
| `/upgrade` | Pro subscription page |
| `/settings` | Data export, account deletion, cookie prefs |
| `/privacy` | Privacy policy |
| `/login` | Email/password sign in |
| `/signup` | Account creation |

## Features Implemented

### Free Tier
- [x] Voice recording (Web Speech API)
- [x] Real-time transcript display
- [x] Text fallback mode
- [x] Mood picker (1-5 colored circles)
- [x] Entry auto-save
- [x] Entry list with delete + detail modal
- [x] 30-day mood calendar
- [x] Streak counter + stats
- [x] JSON data export
- [x] Cookie consent (equal Accept/Reject)
- [x] Privacy policy page
- [x] Account deletion

### Pro Tier (UI complete, Stripe not wired)
- [x] Mood trend line chart (Recharts)
- [x] Upgrade page with pricing

### DEMO_MODE
- [x] 14 realistic demo entries across 25 days
- [x] Varied moods showing interesting patterns
- [x] Bypasses Supabase auth completely

---

## Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod

# Required env vars in Vercel dashboard:
# VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
# VITE_STRIPE_PUBLISHABLE_KEY (Pro)
# STRIPE_WEBHOOK_SECRET (Pro)
```
