# InvoiceZen

> Dead-simple invoice generator for solopreneurs — create a professional invoice in under 60 seconds.

## Status

- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development (65 source files, 7,449 lines)
- [x] Phase 6: Review (score: 9.5/10, ready for deployment)

**Current Phase:** ALL PHASES COMPLETE — ready for deployment
**Score:** 8/10 (Cycle 10 ideation)
**Date Started:** 2026-02-18

## Problem

Freelancers hate invoicing. QuickBooks is bloated and expensive ($19-100/mo). FreshBooks targets agencies ($21+/mo). Wave is paywalling formerly-free features. Most freelancers resort to Word templates or janky free generators that don't track payments. They lose track of who owes them money.

## Solution

InvoiceZen is the simplest invoicing tool on the planet. Create a professional invoice in under 60 seconds: Client → Service → Amount → Send. Save client profiles, auto-number invoices, track paid/unpaid status, and see your revenue at a glance. No accounting degree required.

## Target Audience

- **Primary:** Freelancers, solopreneurs, independent contractors (73M+ in US, 1.57B globally)
- **Secondary:** Micro-businesses (<5 employees), gig workers, side hustlers, marketplace sellers

## Key Differentiator

1. **Radically simple** — no accounting, no ledgers, no chart of accounts. Just invoicing.
2. **Generous free tier** — 5 invoices/month with full features (no watermarks)
3. **Cheapest Pro** — $3.99/mo vs $10-30/mo competitors
4. **Lifetime deal** — $34.99 one-time payment, own it forever
5. **Built-in viral loop** — every invoice sent markets InvoiceZen to the recipient

## Market Opportunity

- Invoice software market: $6.5B (2026), growing 8.5% CAGR
- Gig economy: $674.1B (2026), 73M+ US freelancers
- QuickBooks users actively fleeing due to 70%+ price increases
- Wave paywalling features, eroding trust

## Documents

| File | Status | Description |
|------|--------|-------------|
| [MARKET-ANALYSIS.md](MARKET-ANALYSIS.md) | Complete | Competitors, market size, trends, differentiation |
| [MONETIZATION.md](MONETIZATION.md) | Complete | Revenue plan, costs, projections, break-even |
| [PERSONAS.md](PERSONAS.md) | Complete | 5 personas, simulated journeys, pricing sensitivity |
| [FEATURES.md](FEATURES.md) | Complete | 14 Must Have, 6 Should Have, 8 Could Have, 11 Won't Have |
| [USER-FLOW.md](USER-FLOW.md) | Complete | 5 flows, 15 screens, error states |
| [TECH-STACK.md](TECH-STACK.md) | Complete | Next.js 15 + Supabase + Vercel + Resend |
| [STRUCTURE.md](STRUCTURE.md) | Complete | ~75 files, full directory layout |
| [REVIEW.md](REVIEW.md) | Complete | Persona walkthroughs, security audit, GDPR check, deployment instructions |

## Quick Start

### Prerequisites

- Node.js 18+
- A Supabase project (free tier works)
- (Optional) Resend API key for email sending

### Setup

```bash
cd projects/invoicezen/app

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase and Resend credentials

# Run the Supabase schema
# Copy contents of supabase/schema.sql into your Supabase SQL editor and execute

# Start dev server
npm run dev
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Your Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Your Supabase service role key |
| `RESEND_API_KEY` | For emails | Resend API key for sending invoices |
| `RESEND_FROM_EMAIL` | For emails | From email address for invoices |
| `NEXT_PUBLIC_APP_URL` | For links | App URL (default: http://localhost:3000) |
| `CRON_SECRET` | For cron | Secret for the overdue cron endpoint |

### Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** TailwindCSS 4 + clsx
- **Database:** Supabase (PostgreSQL) + Row Level Security
- **Auth:** Supabase Auth (email/password + magic link)
- **PDF:** @react-pdf/renderer
- **Email:** Resend
- **Icons:** Lucide React
- **Charts:** Custom SVG bar chart
- **Hosting:** Vercel (recommended)

### Deploy to Production

See [REVIEW.md](REVIEW.md) for full deployment instructions. Quick summary:

1. **Supabase:** Create project, run `supabase/schema.sql`, configure auth redirect URLs
2. **Vercel:** Import repo, set environment variables, deploy
3. **Cron (optional):** Add `vercel.json` with daily cron for overdue invoice detection
4. **Resend (optional):** Configure for invoice email sending (3,000/mo free tier)
