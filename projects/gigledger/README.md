# GigLedger

> The clean, gig-worker-first income tracker — multi-source earnings, quarterly tax estimates, mileage logging, and expense categorization — simpler than QuickBooks, smarter than a spreadsheet.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing — ALL GATES PASSED (5/5 would try, 4/5 would pay)
- [x] Phase 4: Design & Features — ALL GATES PASSED (20 Must Haves, React+Vite+Supabase, teal-green palette)
- [x] Phase 5: Development — COMPLETE (TypeScript 0 errors, HTTP 200, all 20 Must Haves built)
- [x] Phase 6: Review — COMPLETE (8.5/10 — see REVIEW.md)

## Problem
Gig workers pull income from 5+ sources (Uber, DoorDash, Etsy, Upwork, freelance clients) but have no single tool that cleanly handles multi-source tracking, quarterly estimated tax calculations, mileage logging, and expense categorization in one place. QuickBooks Self-Employed is overkill and expensive (~$15/mo). Stride is free but limited to mileage — no income tracking, no quarterly estimates. Hurdlr has a clunky UX and poor customer support (3.0 Google rating). Most gig workers use spreadsheets, which don't give proactive tax warnings.

## Solution
GigLedger is a dedicated income dashboard for gig/multi-source earners:
- **Multi-source income tracking** — Add income from any platform manually or link common platforms (Uber, DoorDash, etc.)
- **Quarterly tax estimates** — Real-time running tally of estimated quarterly taxes owed (SE tax + income tax) with payment reminders
- **Mileage log** — Simple, automatic or manual mileage tracking with IRS rate deductions applied
- **Expense categorization** — Quick expense entry with standard gig-worker categories (phone, supplies, equipment, home office)
- **Annual tax summary** — One-click export of annual income/expense report formatted for Schedule C
- **Dashboard** — See net income, estimated taxes owed, and top income sources at a glance

## Target Audience
- Primary: Full-time gig workers (rideshare, delivery, handyman platforms) — ~15M US workers
- Secondary: Part-time gig workers supplementing W-2 income — ~45M US workers
- Tertiary: Freelancers with 2-4 regular clients who outgrew spreadsheets

## Key Differentiator
**Gig-specific focus.** Every competitor either:
- Tries to be a full accounting suite (overkill for gig workers), or
- Focuses only on mileage (misses income tracking), or
- Has outdated/clunky UI that gig workers abandon within a week

GigLedger does exactly what gig workers need — no more, no less — with a clean mobile-first UI and proactive quarterly tax reminders so they're never surprised at tax time.

## Quick Start

```bash
cd projects/gigledger/app
npm install
# Create .env.local with Supabase + Stripe env vars (see REVIEW.md)
# Run Supabase schema: supabase/schema.sql
npm run dev
# → http://localhost:3000
```

**Required env vars:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_PRO_PRICE_ID`
- `NEXT_PUBLIC_APP_URL`

**Deploy:** Vercel (zero-config Next.js deployment)
