# TipJar Pro

> Beautiful, conversion-optimized creator support pages — goal bars, recurring tiers, exclusive content unlock, and CRO-first design that makes Ko-fi look dated.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research — ALL GATES PASSED (2026-02-17)
- [x] Phase 3: Persona Testing — ALL GATES PASS (5/5 would try, 4/5 would pay, 2026-02-17)
- [x] Phase 4: Design & Features — ALL GATES PASS (STRUCTURE.md 2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-17)
- [x] Phase 6: Review — COMPLETE (Score: 8.5/10, 2026-02-17)

**ALL PHASES COMPLETE. Ready for deployment.**

## Problem
Creator support pages (Ko-fi, Buy Me a Coffee, Patreon) were designed by engineers who understood payments — not conversion specialists. The result: beautiful creators with loyal audiences earning far less than they should because their support pages are profile pages, not landing pages. No platform applies systematic CRO principles (goal bars, social proof, frictionless checkout, clear CTA hierarchy) to the creator support experience.

Additionally, Patreon raised its take rate to 10% for all new creators (August 2025), actively pushing the creator community to look for alternatives.

## Solution
TipJar Pro is the first creator support platform built around one question: "What page design maximizes the probability that a visitor supports this creator?" Every design decision is driven by conversion principles:
- **Live goal progress bars** — social proof + urgency in one element
- **Smart CTA hierarchy** — one-time tip vs. recurring tier with clear visual hierarchy
- **Frictionless checkout** — 3-click support flow, Apple Pay / Google Pay support
- **Exclusive content unlock** — content gates for supporters (posts, downloads, behind-the-scenes)
- **A/B insights** — show creators which page elements perform best
- **0% platform fee** on free tier (tips only), 0% on all transactions on paid tier ($8/mo)

## Target Audience
- Independent creators: artists, musicians, writers, indie game devs, streamers
- Open-source developers seeking sustainable funding
- Creators currently on Ko-fi or BMAC looking for better conversion
- Patreon refugees fleeing the 10% fee hike

## Key Differentiator
The only creator support platform where conversion optimization is the *primary design identity*, not a secondary feature. Every other platform treats the support page as a profile. TipJar Pro treats it as a landing page.

## Quick Start

### Prerequisites
- Node.js 20+
- Supabase account (free tier)
- Stripe account with Connect Express enabled
- Resend account for emails

### Setup

1. **Install dependencies:**
   ```bash
   cd projects/tipjarpro/app
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your credentials
   ```

3. **Run Supabase migration:**
   ```bash
   # In Supabase dashboard > SQL Editor, run:
   supabase/migrations/001_schema.sql
   ```

4. **Start development server:**
   ```bash
   npm run dev
   # App runs at http://localhost:3000
   ```

### Deployment (Vercel)
1. Push to GitHub
2. Import to Vercel
3. Add all env vars from `.env.local.example` to Vercel project settings
4. Configure Stripe webhook → `https://yourdomain.com/api/stripe/webhook`

### Key Files
- `src/app/[slug]/page.tsx` — Public creator page (SSR)
- `src/app/dashboard/` — Creator dashboard
- `src/features/public/` — Public-facing components (GoalBar, TierCard, TipPanel)
- `src/features/dashboard/` — Dashboard components (EarningsChart, TierForm, PostEditor)
- `supabase/migrations/001_schema.sql` — Full DB schema with RLS
