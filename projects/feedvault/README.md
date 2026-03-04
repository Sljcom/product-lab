# FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later — in one clean app

**Status:** Phase 6 COMPLETE — Post-review fixes applied. Score: 8.5/10. Ready for private beta.
**Date Started:** 2026-02-18
**Date Completed:** 2026-02-17

---

## Quick Pitch

FeedVault is a privacy-first content hub that combines RSS feeds, bookmarks, and read-later into a single, clean interface. No tracking, no ads, no data selling — just your content, organized your way. Built for the wave of users displaced by Pocket's shutdown (July 2025) and Omnivore's closure, who want a simple hosted solution without the complexity of self-hosting.

## Target Audience

- Ex-Pocket users looking for a new home (millions displaced)
- Privacy-conscious readers tired of Feedly selling their data
- Knowledge workers who juggle RSS + Pocket/Instapaper + bookmark managers
- Indie developers and tech professionals who value open standards
- People who want Wallabag/Karakeep features without self-hosting

## Problem

1. **Pocket is dead** (shut down July 2025) — millions of users need a new read-later solution
2. **Feedly sells your data** — reading habits used for ad targeting and AI training
3. **Good alternatives are expensive** — Readwise Reader is $10/mo, Inoreader Pro is $7.50-10/mo
4. **Self-hosting is too hard** — Wallabag, Karakeep, Linkwarden require Docker/VPS knowledge
5. **Everything is fragmented** — RSS in one app, bookmarks in another, read-later in a third

## Why Now

- Pocket shutdown (July 2025) created millions of displaced users
- Omnivore shutdown created another wave of orphaned users
- RSS adoption up 34% YoY in 2026
- Growing privacy awareness and "digital sovereignty" movement
- AI-driven content curation fatigue — people want control back

---

## Documents

| Document | Status |
|----------|--------|
| README.md | Complete |
| MARKET-ANALYSIS.md | Complete |
| MONETIZATION.md | Complete |
| PERSONAS.md | Complete |
| FEATURES.md | Complete |
| USER-FLOW.md | Complete |
| DESIGN.md | Complete |
| TECH-STACK.md | Complete |
| STRUCTURE.md | Complete |
| REVIEW.md | Complete (Phase 6) |

---

## Phase Status

- [x] Phase 1: Ideation — Scored 8/10
- [x] Phase 2: Market Research — PASS
- [x] Phase 3: Persona Testing — PASS (5/5 try, 4/5 pay)
- [x] Phase 4: Design & Features — PASS
- [x] Selection Gate — APPROVED (8.35 weighted score)
- [x] Phase 5: Development — COMPLETE (TypeScript 0 errors, HTTP 200)
- [x] Phase 6: Review — COMPLETE (8.5/10, post-review fixes applied)

---

## Post-Review Fixes Applied

All 4 critical issues from REVIEW.md have been resolved:

1. **`increment_feed_count` / `decrement_feed_count` RPC** — Added `supabase/migrations/002_feed_count_rpcs.sql` with both functions. Also fixed the feeds DELETE route to decrement on unsubscribe.

2. **Subscription page client component** — Already a separate `ManageBillingButton.tsx` client component (was already correctly implemented).

3. **Article reader action buttons** — Already implemented as `ArticleActions.tsx` client component using `onClick` with `fetch` (was already correctly implemented).

4. **Modal focus trap** — Added full focus trapping to `Modal.tsx`:
   - Moves focus to first focusable element on open
   - Restores focus to previously focused element on close
   - Tab and Shift+Tab cycle through focusable elements inside modal only

---

## Setup Instructions

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ID_PLUS=
STRIPE_PRICE_ID_PRO=
NEXT_PUBLIC_APP_URL=https://feedvault.app
CRON_SECRET=
```

### Run Locally

```bash
cd projects/feedvault/app
npm install
npm run dev
```

### Database Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL editor
3. Run `supabase/migrations/002_feed_count_rpcs.sql` in the SQL editor
4. Enable Google OAuth in Authentication → Providers
5. Set redirect URL: `https://feedvault.app/callback`

### Deployment (Vercel)

1. Connect GitHub repo to Vercel
2. Set all environment variables
3. Configure Stripe webhook: `https://feedvault.app/api/webhooks/stripe`
4. Cron job auto-runs via `vercel.json` (requires Vercel Pro for 15-min intervals)

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** TailwindCSS + custom indigo/amber palette
- **Icons:** Lucide React
- **Fonts:** @fontsource/inter + @fontsource/space-grotesk
- **Animations:** Framer Motion
- **Database:** Supabase (PostgreSQL + RLS)
- **Auth:** Supabase Auth (email + Google OAuth)
- **Payments:** Stripe (subscription billing + webhook)
- **Hosting:** Vercel

---

## Revenue Model

- **Free:** 50 feeds, 500 bookmarks, 10 collections
- **Plus ($3/mo):** Unlimited everything + full-text search + tags + highlights + API access
- **Pro ($5/mo):** Plus + advanced filters + reading stats + priority support

Break-even at ~200 paid users. Target: 1,000 paid users by Month 6.
