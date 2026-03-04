# Tech Stack: DebtFree

**Date:** 2026-02-16

---

## Platform Decision: Next.js (App Router)

### Why Next.js, Not React + Vite
DebtFree needs both **SEO-critical public pages** and an **auth-protected app**:
- **Public pages needing SSR/SEO:** Landing page, pricing page, privacy policy, public debt calculator (key SEO keywords: "debt payoff calculator", "snowball vs avalanche")
- **Auth-protected pages:** Dashboard, debt management, strategy comparison, profile, community
- Next.js App Router handles both with route groups: `(marketing)` for public, `(app)` for authenticated

### Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | Next.js (App Router) | 15.x | SSR for landing/SEO pages, RSC for performance, route groups for public/private split |
| **Language** | TypeScript | 5.x | `strict: true`, no `any`, no `unknown` |
| **Styling** | TailwindCSS | 4.x | Utility-first, responsive, dark mode support |
| **Class Management** | clsx | latest | Complex conditional className composition |
| **Database** | Supabase (PostgreSQL) | latest | Free tier: 500MB, 50K MAU. Auth, RLS, realtime |
| **Auth** | Supabase Auth | (included) | Email + Google OAuth. Session management via cookies |
| **Payments** | Stripe | latest | Checkout for subscription + one-time lifetime purchase |
| **State (Server)** | TanStack Query | 5.x | Server state caching, optimistic updates |
| **State (Local)** | Zustand | 5.x | Global app state (user preferences, UI state) |
| **Validation** | Zod | 3.x | Runtime validation at system boundaries (forms, API inputs) |
| **Hosting** | Vercel | — | Free tier: 100GB bandwidth, edge CDN, serverless functions |

### Visualization Libraries

| Library | Purpose |
|---------|---------|
| **Framer Motion** | Mountain climb animation, confetti celebrations, page transitions, progress animations |
| **Canvas Confetti** | Milestone celebration confetti bursts |

**No charting library needed.** Progress bars, mountain visualization, and strategy comparisons are custom components using Tailwind + Framer Motion. This avoids heavy dependencies like Chart.js or Recharts for simple visualizations.

### Calculation Engine

All debt calculations run **client-side** in the browser:
- Snowball/Avalanche sorting and payment scheduling
- Amortization schedule generation
- Interest calculations
- What-if scenario modeling

**Zero server compute cost.** The Supabase backend only stores debt data, user profiles, and community posts.

---

## Key Architecture Decisions

### 1. No Bank Connections
- No Plaid, no open banking, no auto-sync
- Manual entry only — privacy by design
- Eliminates $0.30-1.50/user API costs
- Eliminates financial data compliance burden

### 2. Client-Side Calculations
- All debt math happens in the browser
- Server only stores/retrieves debt records
- Results are deterministic — no server-side computation needed
- Enables offline viewing (PWA)

### 3. Supabase for Everything Backend
- PostgreSQL for debt data, user profiles, community posts
- Supabase Auth for email + Google OAuth
- Row Level Security for data isolation
- Realtime subscriptions for community feed
- Edge Functions for Stripe webhooks

### 4. Stripe for Payments
- Checkout Session for initial purchase (monthly, annual, lifetime)
- Customer Portal for subscription management
- Webhook for payment confirmation → update Supabase `subscriptions` table
- Support for both recurring (monthly/annual) and one-time (lifetime)

### 5. PWA-Ready
- Service worker for offline viewing of dashboard/debt data
- Installable on home screen
- manifest.json with app icons
- Offline support is read-only (viewing cached data, not syncing)

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_MONTHLY=
STRIPE_PRICE_ANNUAL=
STRIPE_PRICE_LIFETIME=
```

---

## Third-Party Services (All Free Tier)

| Service | Free Tier Limit | When We Need to Pay |
|---------|----------------|---------------------|
| Supabase | 500MB DB, 50K MAU, 2GB bandwidth | >50K users → $25/mo Pro |
| Vercel | 100GB bandwidth, 100 serverless executions/day | >100K visits/mo → $20/mo Pro |
| Stripe | 2.9% + $0.30 per transaction | Always (no free tier, but scales with revenue) |

**Total cost at 0-10K users: $0/month** (excluding Stripe transaction fees on revenue).
