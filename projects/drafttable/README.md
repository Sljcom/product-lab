# DraftTable

> An AI-powered companion for tabletop RPG dungeon masters that generates encounters, NPCs, maps, loot tables, and session recaps — cutting prep time from hours to minutes.

## Status
- [x] Phase 2: Market Research — PASSED (2026-02-15)
- [x] Phase 3: Persona Testing — PASSED (2026-02-15)
- [x] Phase 4: Design & Features — PASSED (2026-02-15)
- [x] Phase 5: Development — COMPLETE (2026-02-16)
- [x] Phase 6: Review — PASSED (2026-02-16)

## Problem
Dungeon masters spend 2-4 hours preparing for each 4-hour game session. This "prep burden" is the #1 cause of DM burnout and the #1 reason campaigns die. DMs need to create NPCs, balance encounters, generate loot, write session notes, draw maps, and track ongoing storylines — all before the session even starts. Existing tools (D&D Beyond, Roll20, Foundry VTT) focus on character sheets and virtual tabletops, not the creative prep work that eats DMs' time.

## Solution
DraftTable is an AI-powered DM prep assistant that understands RPG mechanics, remembers your campaign context, and generates content instantly. Create an NPC with a backstory in seconds. Generate a balanced encounter for your party's level. Get a session recap written automatically. All contextual — DraftTable remembers your world, your NPCs, your story arcs, so generated content fits seamlessly into your campaign.

## Target Audience
Tabletop RPG dungeon masters — primarily D&D 5e but system-agnostic design. The TTRPG market has 50M+ players worldwide (11.88% CAGR), with approximately 1 DM per 4-6 players = ~8-12M DMs globally. Target: DMs who run regular games (70% play weekly) and struggle with prep time.

## Key Differentiator
1. **Campaign-aware AI** — remembers your world, NPCs, locations, and story arcs (competitors are stateless)
2. **DM assistant, not DM replacement** — enhances human creativity instead of replacing it (avoids community backlash)
3. **System-aware** — understands challenge ratings, party composition, and RPG mechanics (generic AI doesn't)
4. **All-in-one prep tool** — NPCs + encounters + loot + recaps + maps in one place (competitors are fragmented)
5. **Affordable** — $4.99/mo vs MythWeaver's $8-13/mo, with generous free tier

## Origin
Brainstormed during Phase 1 Ideation Cycle 3 on 2026-02-15. Score: 9/10.
Highest-scoring idea from Cycle 3. Advancing to Phase 2 alongside SkillSprint (8) and ScrollGuard (8).

## Budget
- **Startup cost:** $0-50 (domain + free-tier services + initial AI API costs)
- **Monthly:** $0-20 at launch (Supabase free tier, Vercel hosting, AI API pay-per-use)

## Tech Stack
- **Frontend:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 with custom `brand-*` and `surface-*` design tokens
- **State:** Zustand (auth, app) + TanStack Query v5 (server state)
- **Database:** Supabase (PostgreSQL) with Row-Level Security
- **Auth:** Supabase Auth (Google OAuth + email/password)
- **AI:** Supabase Edge Functions proxying to Claude/GPT APIs
- **Icons:** Lucide React
- **Validation:** Zod v4 at form boundaries
- **Routing:** React Router v7

## Local Development

### Prerequisites
- Node.js 18+
- npm
- A Supabase project (free tier works)

### Setup
```bash
cd projects/drafttable/app
cp .env.example .env.local
# Fill in your Supabase URL, anon key, and AI API keys in .env.local
npm install
npm run dev
```

### Database Setup
1. Create a new Supabase project at https://supabase.com
2. Run the migration in `supabase/migrations/001_initial_schema.sql` via the Supabase SQL Editor
3. Enable Google OAuth in Supabase Auth settings (optional)
4. Copy your project URL and anon key into `.env.local`

### Environment Variables
See `.env.example` for all required variables:
- `VITE_SUPABASE_URL` — Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Your Supabase anon/public key
- `VITE_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key (for payments)
- Server-side keys for AI APIs and Stripe webhooks

## Development Checklist
- [x] Project initialization (Vite + React + TypeScript + Tailwind)
- [x] Type definitions (campaign, generation, user)
- [x] UI primitives (Button, Input, Card, Modal, Badge, etc.)
- [x] Auth (login, signup, OAuth, callback, guard)
- [x] Campaign CRUD (list, create wizard, dashboard, settings)
- [x] AI generators (NPC, encounter, loot, recap)
- [x] Content library (tabbed browser with search)
- [x] Settings (profile, privacy, data export, account deletion)
- [x] Public pages (landing, pricing, privacy policy)
- [x] GDPR cookie consent
- [x] Database schema with RLS
- [x] All pages wired to real Supabase/API hooks (no mock data)
- [x] TypeScript compiles with 0 errors (strict mode)
- [x] ESLint passes with 0 errors/warnings
