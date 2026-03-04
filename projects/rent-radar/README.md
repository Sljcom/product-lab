# RentRadar

> The Glassdoor for renters — verified reviews of landlords, buildings, and neighborhoods so you never move into a nightmare property again.

## Status
- [x] Phase 2: Market Research (PASS — all gates met)
- [x] Phase 3: Persona Testing (PASS — 5/5 try, 4/5 pay)
- [x] Phase 4: Design & Features (PASS — all gate criteria met)
- [x] Phase 5: Development (COMPLETE — 85 files, 13,011 insertions, git: edeb405)
- [x] Phase 6: Review (COMPLETE — Score: 8.5/10 — SHIP IT)

**Current Phase:** COMPLETE — Project #41
**Score:** 8/10 (Cycle 20 ideation)
**Date Started:** 2026-02-17
**Date Completed:** 2026-02-17

## Problem

Renters sign legally-binding leases on apartments they've barely researched. Landlords have all the power: they run credit checks on tenants, but tenants have no equivalent tool to check landlords. Bad landlords — slow repairs, illegal entry, security deposit theft, retaliatory behavior — cost renters thousands of dollars and months of stress. Reddit threads asking for "Glassdoor for landlords" routinely get thousands of upvotes. No dominant player owns this category.

## Solution

RentRadar is a verified review platform where renters can:
- **Search** any address, landlord name, or property management company
- **Read** detailed reviews: maintenance responsiveness, lease fairness, security deposit handling, noise, building condition
- **Rate** their rental experience (current or past tenants)
- **Upload** photos of issues (mold, broken appliances, pest problems)
- **Verify** reviews via lease document upload (anonymized — just confirms residency)
- **See** landlord response rates and public responses

Think: Glassdoor for employers → RentRadar for landlords.

## Target Audience

- **Primary:** 44M+ US renters (especially 22-35 year olds who move frequently)
- **Secondary:** Relocating professionals, international students, first-time renters
- **Geographic:** US first, then UK/Australia/Canada (all have similar renter pain points)

## Key Differentiator

1. **Verified reviews** — lease upload confirmation (anonymized) prevents fake reviews
2. **Property + landlord dual search** — search by address OR management company
3. **Photo evidence** — users can attach photos to reviews
4. **Landlord response system** — landlords can respond publicly (accountability + fairness)
5. **Neighborhood context** — noise, safety, transit scores alongside building reviews
6. **Renter-first design** — not just a listing site with reviews bolted on

## Documents

| File | Status | Description |
|------|--------|-------------|
| [MARKET-ANALYSIS.md](MARKET-ANALYSIS.md) | Done | Competitors, market size, trends |
| [MONETIZATION.md](MONETIZATION.md) | Done | Revenue plan, costs, projections |
| [PERSONAS.md](PERSONAS.md) | Done | User personas and journeys |
| [FEATURES.md](FEATURES.md) | Done | MoSCoW feature list |
| [USER-FLOW.md](USER-FLOW.md) | Done | User journey maps |
| [DESIGN.md](DESIGN.md) | Done | Visual design direction |
| [TECH-STACK.md](TECH-STACK.md) | Done | Technology choices |
| [STRUCTURE.md](STRUCTURE.md) | Done | Architecture and directory layout |
| [REVIEW.md](REVIEW.md) | Done | Phase 6 self-review |

## Quick Start (Local Development)

```bash
# Prerequisites: Node.js 20+, Supabase CLI, Docker Desktop

# 1. Start local Supabase stack
cd projects/rent-radar
supabase start
# Copy API URL and keys from `supabase status` into app/.env.local

# 2. Apply migrations + seed demo data
supabase db push

# 3. Install dependencies and start app
cd app
npm install
npm run dev
# → http://localhost:3002
```

### DEMO_MODE (no external accounts needed)
The app ships with `DEMO_MODE=true` in `.env.local`. In this mode:
- Address search returns 5 hardcoded demo properties
- Review submission simulates success (no DB write)
- Email sending is logged to console
- Stripe redirects to a mock success page

All flows can be exercised end-to-end without any paid accounts.

### Environment Variables Required by User
These keys must be supplied manually (leave empty to use DEMO_MODE):
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from `supabase status`
- `SUPABASE_SERVICE_ROLE_KEY` — from `supabase status`
- `STRIPE_SECRET_KEY` — from Stripe test dashboard
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe test dashboard
- `STRIPE_WEBHOOK_SECRET` — from `stripe listen`
- `RESEND_API_KEY` — from Resend dashboard (optional, uses console log)
- `NEXT_PUBLIC_MAPBOX_TOKEN` — optional, falls back to Nominatim

### Supabase Email Testing
With `supabase start`, email links (signup confirmation, magic link) are captured at:
http://127.0.0.1:54324 (Inbucket — local email UI)
