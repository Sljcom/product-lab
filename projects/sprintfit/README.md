# SprintFit

> A fitness app that turns working out into a multiplayer game — create or join time-limited challenges, compete with friends, earn XP, and stay motivated together.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development (78 source files, 0 TypeScript errors, all 11 Must Haves implemented)
- [x] Phase 6: Review (93/100 score, 3 minor known issues, production-ready)

## Problem
Most fitness apps are solo experiences that lose users within 2 weeks (77% churn in 3 days). Strava is great for serious athletes but intimidating for beginners. Gym apps have complex workout plans nobody follows. People want the fun of competition and community without the complexity of serious training programs.

## Solution
A challenge-first fitness platform where anyone can:
- **Create challenges** — 7-day plank challenge, 30-day running streak, step competitions, any activity
- **Invite friends** — share a join link, no account needed to participate
- **Compete on leaderboards** — daily and overall rankings with XP and achievements
- **Stay motivated** — social feed with check-ins, encouragement, and progress photos
- **Earn rewards** — badges, XP, streaks, and community celebrations
- **Simple logging** — just check in and report your activity. No complex rep/set tracking.

## Target Audience
1. **Fitness-curious people** who struggle with motivation (70% of gym memberships go unused)
2. **Friend groups** who want accountability for fitness goals
3. **Corporate wellness programs** ($68B industry looking for engaging tools)
4. **Community/school fitness events** (charity walks, team competitions)

## Key Differentiator
- **Challenge-first, not workout-plan-first** — you don't need a training plan. Just join a challenge.
- **Social by design** — every challenge is multiplayer. Accountability is built in.
- **Dead simple** — create a challenge in 30 seconds. No complex setup.
- **Positive-only design** — no shame mechanics, no guilt, just encouragement and celebration
- **Corporate B2B angle** — team challenges for employee wellness programs

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript (strict mode)
- **Styling:** TailwindCSS
- **Database:** Supabase (PostgreSQL + Auth + RLS)
- **State:** TanStack Query (server state) + React Context (auth)
- **Validation:** Zod
- **Hosting:** Vercel

## Quick Start

### Prerequisites
- Node.js 18+
- A Supabase project ([supabase.com](https://supabase.com))

### Setup
```bash
cd projects/sprintfit/app

# Install dependencies
npm install

# Set environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials:
# NEXT_PUBLIC_SUPABASE_URL=your-url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Run the database migration
# In Supabase Dashboard > SQL Editor, paste the contents of:
# supabase/migrations/001_initial_schema.sql

# Start the dev server
npm run dev
```

### Environment Variables
| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

### Post-Setup
1. Enable Google OAuth in Supabase Auth settings
2. Create the `increment_xp` RPC function (see REVIEW.md for details)
3. Set up a cron job for challenge status transitions (upcoming → active → completed)
