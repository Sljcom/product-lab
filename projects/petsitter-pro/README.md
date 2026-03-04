# PetSitter Pro

> The modern, mobile-first business management tool for solo pet sitters and dog walkers — client profiles, booking calendar, photo visit reports, invoicing, and payments — at a price solo sitters can actually afford.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research — ALL GATES PASS (note: crowded market, narrow angle)
- [x] Phase 3: Persona Testing — ALL GATES PASS (5/5 would try, 4/5 would pay)
- [x] Phase 4: Design & Features — ALL GATES PASS (STRUCTURE.md 2026-02-17)
- [x] Phase 5: Development — COMPLETE (TypeScript 0 errors, dev server starts OK)
- [x] Phase 6: Review — COMPLETE (Score: 8.0/10, 2026-02-17)

## Problem
Independent pet sitters and dog walkers (99% of the market is solo/small) face a painful choice: use Rover/Wag and give up 20-25% commission, or pay $28-45/mo for business software (Time To Pet, Pet Sitter Plus) designed for multi-sitter companies. There is no modern, polished, mobile-first tool priced for solo sitters at $10-15/mo.

## Solution
PetSitter Pro is the pet sitter's business-in-a-pocket:
- **Client & pet profiles** — Store client contact info, pet details (age, breed, vet, medications, notes), keyed access notes
- **Booking calendar** — Visualize schedule, block off time, manage repeat visits
- **Visit reports with photos** — After each visit, send a photo report card to pet owners via link. Builds trust, reduces "is my pet okay?" anxiety
- **Simple invoicing** — Weekly/monthly invoice generation by client, sent via email link
- **Payment collection** — Accept card payments via Stripe or record cash/check payments
- **Client portal link** — Optional self-booking link for existing clients

## Target Audience
- Primary: Solo pet sitters and dog walkers with 5-20 active clients
- Secondary: Small pet care businesses with 2-5 sitters who outgrew spreadsheets
- NOT targeting: Large pet care businesses or daycare facilities (too complex for MVP)

## Key Differentiator
**Price + simplicity for solo operators.** Current $28-45/mo tools feel like enterprise software. PetSitter Pro does exactly what a solo sitter needs — no payroll, no team management, no complex features — at $12/mo.

## Quick Start

### Prerequisites
- Node.js 20+
- Supabase account (free tier)
- Stripe account (for payments)
- Resend account (for email)

### Setup

1. **Install dependencies**
   ```bash
   cd projects/petsitter-pro/app
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your credentials
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Run `supabase/migrations/001_schema.sql` in the SQL editor
   - Create two storage buckets: `visit-photos` (private) and `logos` (public)

4. **Set up Stripe** (optional for local dev)
   - Create a Stripe account
   - Set up Stripe Connect for Express (for client payments)
   - Create a Pro subscription price and add `STRIPE_PRO_PRICE_ID` to env

5. **Run locally**
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

### Environment Variables

See `.env.local.example` for all required variables:
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — From Supabase project settings
- `SUPABASE_SERVICE_ROLE_KEY` — For admin operations
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY` — From Stripe dashboard
- `RESEND_API_KEY` — From Resend dashboard for email delivery
- `NEXT_PUBLIC_APP_URL` — Your deployment URL (http://localhost:3000 for local)

### Deploy to Vercel

```bash
vercel deploy
```
Add all environment variables in the Vercel project settings.
