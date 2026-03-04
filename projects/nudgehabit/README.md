# NudgeHabit

> A guilt-free habit tracker for real humans — no broken streaks, no shame, just gentle progress.

## Status
- [x] Phase 2: Market Research — PASS
- [x] Phase 3: Persona Testing — PASS
- [x] Phase 4: Design & Features — PASS
- [x] Selection Gate — APPROVED (9.00 — highest ever)
- [x] Phase 5: Development — COMPLETE
- [x] Phase 6: Review — PASS (minor recommendations only)

## Setup Instructions

```bash
cd projects/nudgehabit/app
npm install
npm run dev
```

### Environment Variables (optional — for cloud features)
Copy `.env.example` to `.env` and fill in:
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous key
- `VITE_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key

The app works fully offline without these — they're only needed for cloud sync and payments.

## What Was Built (MVP)

### Must Have Features (9/9 complete)
1. **Habit Management** — Create/edit/delete habits with emoji, color, flexible scheduling
2. **Consistency Score** — Rolling 30-day percentage, per-habit and overall
3. **Daily Check-In** — One-tap completion with celebration animation
4. **Grace Days** — Mark days as off (4 per month, retroactive 3 days)
5. **Growing Garden** — SVG garden with 5 growth stages per habit
6. **Dashboard** — Today view with score, habits, garden preview, encouragement
7. **Onboarding** — 3-screen intro + habit selection, under 2 minutes
8. **Settings & Account** — Local-first with optional cloud sync, data export/delete
9. **Responsive PWA** — Mobile-first, manifest, offline-ready

### Should Have Features (partially included)
- ADHD Mode toggle (settings ready, simplified view mode)
- Basic Analytics (Pro-gated: consistency chart, best day, habit breakdown)
- Cloud Sync placeholder (Supabase integration ready)

### Pages (11 screens)
Landing, Onboarding, Dashboard, Garden, History, Analytics (Pro), Settings, Upgrade, Auth, Privacy, Terms

### Tech Stack
React 19 + Vite 6 + TypeScript 5.7 + TailwindCSS 4 + Zustand 5 + IndexedDB (idb) + Framer Motion + Recharts + date-fns + Supabase Auth + Stripe (placeholder)

## Problem
Current habit trackers (Streaks, Habitica, Loop, Productive) use streak mechanics that backfire psychologically. Missing one day breaks a 30-day streak, triggering the "abstinence violation effect" — users feel they've failed and abandon the habit entirely. Research from Psychology Today confirms that broken streaks sap motivation. 80% of habit tracker users quit within a month. The app meant to help becomes a source of guilt and anxiety.

## Solution
NudgeHabit replaces streaks with a "consistency score" (rolling 30-day completion percentage) and builds habits through celebration, not punishment. Grace days, flexible scheduling (4x/week instead of daily), mood-aware suggestions, and a growing visual garden that celebrates progress without penalizing imperfection.

## Target Audience
Anyone who's tried and abandoned habit trackers (100M+ people). Especially resonant with:
- Adults with ADHD (15-20M in US, growing rapidly as diagnosis rates increase 25%+)
- Anxiety-prone perfectionists paralyzed by broken streaks
- People who want to build habits without the app becoming another source of stress
- Reddit communities: r/ADHD, r/getdisciplined, r/DecidingToBeBetter (5M+ combined members)

## Key Differentiator
1. **No streaks** — consistency score measures % of planned days over rolling 30 days
2. **Grace days** — mark days as "off" without penalty
3. **Flexible scheduling** — "4x per week" instead of "every day"
4. **Mood-aware** — adjust suggestions based on energy level
5. **Celebration > shame** — progress shown as growing garden, not punishing checklist
6. **ADHD mode** — shorter windows, dopamine-hit animations, body-doubling timer

## Origin
Brainstormed during Phase 1 Ideation Cycle 5 on 2026-02-16. Score: 9/10.

## Budget
- **Startup cost:** $0-10 (React PWA, Supabase free tier)
- **Monthly:** $0 (static hosting, no AI costs)
