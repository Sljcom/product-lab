# PrintParty

> The beautiful, dead-simple printable generator for parties, classrooms, and events.

## Status

- [x] Phase 1: Ideation (Score: 8/10 — Cycle 19 winner)
- [x] Phase 2: Market Research (all gates PASS — niche differentiated from ugly incumbents)
- [x] Phase 3: Persona Testing (5/5 personas try it, 3/5 pay — all gates PASS)
- [x] Phase 4: Design & Features (all gates PASS — MVP scope defined, tech stack chosen, design system established)
- [x] Phase 5: Development (MVP complete — homepage, bingo generator, word search generator, privacy page, 404)
- [x] Phase 6: Review (Score: 7.5/10 — PASS. All 5 personas succeed. GDPR compliant. 0 TS errors.)

**Current Phase:** COMPLETE — Project #36
**Date Started:** 2026-02-17

## Problem

Teachers, parents, and party planners need printable activities fast — bingo cards, word searches, scavenger hunts, invitations, coloring pages. The current options are terrible:

- **Free sites** (BingoBaker, WordMint, Play Party Plan): 2010-era design, ad-heavy, each site does only one type of template
- **Canva**: Requires design skills, not optimized for party printables, templates feel generic
- **Adobe Express**: Requires an account, learning curve, not instant
- **Teachers Pay Teachers**: Paid ($2-10 per template), not real-time customizable

No tool lets you type "unicorn birthday party for 8-year-olds" and immediately get a full set of matching printables — bingo card, word search, coloring page, party invitation — in one beautiful, branded PDF.

## Solution

PrintParty is a free online printable generator with:
- **Instant themed sets**: Type a theme → get matching bingo, word search, coloring page, invitation in one click
- **Beautiful modern design**: Looks like a 2025 product, not a 2010 website
- **No account required for basic use**: Reduce friction to zero for first-time users
- **Mobile-friendly**: Works on phones (parents need this while planning at 11pm)
- **Premium packs**: Curated, hand-crafted themed packs for special occasions ($2-5 each)
- **Educator subscription**: Unlimited premium packs + classroom licenses ($4.99/mo)

## Target Audience

1. **Parents** planning kids' birthday parties (ages 3-12 focus)
2. **Teachers** (PreK-5) needing classroom party activities, end-of-year celebrations
3. **Event planners** doing themed parties, bachelorette games, bridal showers, office parties
4. **Homeschool parents** creating custom curriculum materials

## Key Differentiator

1. **Themed sets, not single templates** — one theme generates a full matching set of printables
2. **Modern, beautiful UI** — looks like a real 2025 product
3. **Zero-friction free tier** — no account, instant download
4. **Mobile-first** — usable on a phone at midnight while planning tomorrow's party

## Documents

| File | Status | Description |
|------|--------|-------------|
| [MARKET-ANALYSIS.md](MARKET-ANALYSIS.md) | Complete | Competitors, market size, trends, differentiation |
| [MONETIZATION.md](MONETIZATION.md) | Complete | Revenue plan, costs, projections, break-even |
| [PERSONAS.md](PERSONAS.md) | Complete | User personas and simulated journeys |
| [FEATURES.md](FEATURES.md) | Complete | MoSCoW feature list |
| [USER-FLOW.md](USER-FLOW.md) | Complete | Step-by-step user journey |
| [DESIGN.md](DESIGN.md) | Complete | Visual design direction |
| [TECH-STACK.md](TECH-STACK.md) | Complete | Technology choices |
| [STRUCTURE.md](STRUCTURE.md) | Complete | Project architecture |

## Quick Start

```bash
cd projects/printparty/app
npm install
cp .env.example .env.local   # already pre-filled for local dev
npm run dev
# Open http://localhost:3000
```

The core generators work fully without any environment variables. Supabase and Stripe are only needed if you add accounts/payments.

## Pages Built (Phase 5 MVP)

| Page | URL | Status |
|------|-----|--------|
| Homepage | `/` | Complete |
| Bingo Generator | `/create/bingo` | Complete |
| Word Search Generator | `/create/wordsearch` | Complete |
| Pricing | `/pricing` | Complete |
| Privacy Policy | `/privacy` | Complete |
| 404 Not Found | - | Complete |

## Env Variables

- `NEXT_PUBLIC_APP_URL` — pre-filled to `http://localhost:3000`
- `NEXTAUTH_SECRET` — auto-generated on first setup
- `NEXT_PUBLIC_SUPABASE_*` — leave empty until you add accounts
- `STRIPE_*` — leave empty until you add Teacher Pro subscriptions

## Tech Stack

- Next.js (App Router + TypeScript) — SSR/SEO required for organic discovery
- TailwindCSS — styling
- Supabase — auth + premium pack storage
- Browser print API — PDF generation (no server-side PDF library needed for MVP)
- Stripe — one-time pack purchases and subscriptions
