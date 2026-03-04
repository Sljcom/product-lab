# SkillSprint

> A gamified micro-learning web app that teaches practical life skills in 5-minute daily sessions — like Duolingo but for adulting skills (cooking, finances, home repair, car maintenance, first aid, and more).

## Status
- [x] Phase 2: Market Research — CONDITIONAL PASS (2026-02-15)
- [x] Phase 3: Persona Testing — PASSED (2026-02-15)
- [x] Phase 4: Design & Features — PASSED (2026-02-16)
- [x] Phase 5: Development — COMPLETE (2026-02-16)
- [x] Phase 6: Review — PASS (2026-02-16)

## Development Summary

All 69 source files implemented. TypeScript compiles with zero errors. ESLint passes with zero warnings.

### Features Implemented
- [x] Landing page with hero, categories, how-it-works, pricing preview
- [x] User authentication (email/password + Google OAuth via Supabase)
- [x] Sprint catalog with category filtering and search
- [x] Sprint detail pages with preview cards and start/resume
- [x] Daily learning sessions (flashcards + quizzes)
- [x] SM-2 spaced repetition algorithm
- [x] Gamification system (XP, levels 1-50, streaks, badges)
- [x] Progress dashboard with streak counter, XP ring, weekly chart
- [x] Free tier limits (3 active sprints)
- [x] Pro subscription UI (Stripe integration ready)
- [x] Settings (profile, privacy, subscription management)
- [x] GDPR compliance (cookie consent, data export, account deletion)
- [x] Privacy policy and terms of service pages
- [x] PWA support (manifest, service worker, offline-capable)
- [x] Responsive mobile-first design
- [x] Database schema with RLS policies
- [x] 6 seed sprints (one per category, 10-12 cards each)

### Architecture
- 68+ React components across 8 feature modules
- 4 type definition files with strict typing
- 5 utility/service libraries
- 2 Zustand stores (auth, app state)
- 2 providers (Auth, React Query)
- Supabase schema with 5 tables, RLS, triggers, and indexes

## Tech Stack
- **Frontend:** React 19 + Vite + TypeScript (strict mode, PWA)
- **Styling:** TailwindCSS 4 + clsx
- **State:** Zustand (auth, app) + TanStack Query v5 (server state)
- **Database:** Supabase (PostgreSQL) with Row-Level Security
- **Auth:** Supabase Auth (Google OAuth + email/password)
- **Payments:** Stripe (Pro subscription)
- **Animations:** Framer Motion (card transitions, celebrations)
- **Hosting:** Vercel

## How to Run Locally

### Prerequisites
- Node.js 18+
- A Supabase project (free tier)
- A Stripe account (for Pro subscriptions)

### Setup

```bash
cd projects/skillsprint/app
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-key
```

### Database Setup

1. Go to your Supabase project's SQL Editor
2. Run `supabase/migrations/001_initial_schema.sql` to create tables
3. Run `supabase/migrations/002_seed_sprints.sql` to add sample content
4. Enable Google OAuth in Supabase Dashboard > Authentication > Providers

### Start Development

```bash
npm run dev
```

## Problem
Traditional learning platforms (Udemy, Coursera, Skillshare) offer 2-40 hour courses that most people never finish (completion rates under 10%). Young adults (18-35) want to learn practical life skills — cooking techniques, personal finance basics, car maintenance, home repair — but don't have time for full courses and find YouTube tutorials unstructured. Reddit's "adulting" communities (500K+ members) constantly ask for exactly this.

## Solution
SkillSprint breaks practical life skills into bite-sized daily lessons using flashcard + quiz format with spaced repetition. Each "sprint" is a 1-4 week skill with 5-minute daily cards. Gamified with streaks, XP, levels, and skill trees. Community-created content ensures infinite skill variety.

## Target Audience
Young adults (18-35) who want to learn practical life skills but lack time for traditional courses. Also: lifelong learners, career switchers, and anyone who never learned "adulting" basics.

## Key Differentiator
1. **Practical life skills** — not languages or coding (those markets are well-served)
2. **Duolingo-style gamification** — streaks, XP, levels, skill trees
3. **Consumer-focused** — existing microlearning platforms are B2B/enterprise
4. **Community-created content** — users can submit skill cards, ensuring infinite variety
5. **5-minute daily commitment** — low friction, high retention

## Origin
Brainstormed during Phase 1 Ideation Cycle 3 on 2026-02-15. Score: 8/10.

## Budget
- **Startup cost:** $0-15 (domain + free-tier services)
- **Monthly:** $0 (Supabase + Vercel free tier)
