# GatherUp

> The simplest way to plan group events — create an event, share a link, collect RSVPs with dietary preferences, coordinate who's bringing what. All in one place.

## Status
- [x] Phase 2: Market Research — COMPLETE
- [x] Phase 3: Persona Testing — COMPLETE (5/5 personas would try, 3 definite payers)
- [x] Phase 4: Design & Features — COMPLETE (9 Must Haves, ~66 files, Next.js + Supabase)
- [x] Phase 5: Development — COMPLETE (63 source files, TypeScript clean, all Must Haves built)
- [x] Phase 6: Review — COMPLETE (8.9/10 review score, all personas satisfied, ready to deploy)

## Quick Start

### Prerequisites
- Node.js 18+
- A Supabase project (free tier)

### Setup

1. **Clone and install:**
   ```bash
   cd projects/gatherup/app
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase credentials in `.env.local`.

3. **Set up Supabase:**
   - Create a new Supabase project
   - Go to SQL Editor and run `app/supabase/schema.sql` — creates all tables, indexes, RLS policies, and triggers
   - Enable Google OAuth in Supabase Auth settings (optional)

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RESEND_API_KEY=re_your-api-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## What's Built (MVP Features)

### Must Haves — ALL COMPLETE
- [x] Event creation with themes (8 options), date/time, location, description
- [x] Shareable event pages with SEO-optimized meta tags (`/e/[slug]`)
- [x] RSVP system: Going / Maybe / Can't Make It with dietary preferences
- [x] Built-in dietary preference collection (7 options + custom)
- [x] Potluck/supplies coordination with real-time claiming
- [x] Host dashboard with event list, RSVP summary, dietary aggregation
- [x] Authentication (Google OAuth + email/password via Supabase)
- [x] Guest experience — no account needed, name stored in localStorage
- [x] Privacy & GDPR compliance (cookie consent, privacy policy, data export, account deletion)
- [x] Responsive, mobile-first design

### Should Haves (Post-Launch)
- [ ] Post-event cost splitting
- [ ] Event updates / text blasts (backend done, email delivery pending)
- [ ] Shared photo album
- [ ] Thank-you notes
- [ ] Date polling

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode, zero `any`)
- **Styling:** TailwindCSS + clsx
- **Backend:** Supabase (PostgreSQL, Auth, Realtime)
- **Validation:** Zod at all boundaries
- **Hosting:** Vercel (optimized for Next.js)

## Problem
Planning a casual social event (birthday dinner, game night, holiday gathering, potluck) currently requires 3-5 separate tools: Partiful/Evite for invites, Google Forms for dietary preferences, a group chat for "who's bringing what," Splitwise for cost splitting, and text messages for thank-you notes. GatherUp solves this with one link.

## Target Audience
1. **25-45 "social coordinators"** — the friend who plans everything
2. **Parents** planning kids' parties, playdates, family gatherings
3. **Couples** planning dinner parties, game nights
4. **Coworkers** planning team events, happy hours, potlucks

## Key Differentiator
- **Built-in dietary preferences** — no competitor does this natively on RSVPs
- **Potluck coordination** — real-time claim system, not a text thread
- **Web-first, zero download** — guests just click a link to RSVP
- **Privacy-first** — GDPR compliant, no excessive data collection
