# DebtFree

> A beautiful, motivating debt payoff tracker that turns crushing debt into a winnable game — visualize your progress, compare payoff strategies, celebrate milestones, and stay motivated with a supportive community.

## Status
- [x] Phase 2: Market Research (PASS)
- [x] Phase 3: Persona Testing (PASS — 4-5/5 personas would try, 3-4 would pay)
- [x] Phase 4: Design & Features (PASS — 9 Must-Have feature groups, Next.js + Supabase + Stripe)
- [x] Phase 5: Development (COMPLETE — all Must Have features built, TypeScript + ESLint clean)
- [x] Phase 6: Review (COMPLETE — see REVIEW.md for full findings)

### Phase 5 Feature Checklist
- [x] Debt Management (CRUD + payment logging)
- [x] Strategy Engine (snowball/avalanche/custom/minimum comparison, client-side)
- [x] Progress Visualization (mountain visual, countdown, stats summary)
- [x] Milestones & Celebrations (10 badges, confetti overlay)
- [x] Auth (email + Google OAuth via Supabase)
- [x] Landing Page & Marketing (hero, features, pricing preview, how it works)
- [x] Pricing Page & Subscription (Stripe integration, 3 plans)
- [x] Responsive Design (mobile-first, bottom nav mobile, top nav desktop)
- [x] Privacy & Compliance (cookie consent, privacy policy, terms, data export, delete account)
- [x] Settings Page (account, subscription, data, privacy)
- [x] Onboarding Flow (2-step add-debts-then-dashboard)

## Problem
77% of American households carry some form of debt (average $104K). People know they need a plan but feel paralyzed. Existing tools are either overwhelming (YNAB tries to do everything), dead (Mint shut down), or expensive. Spreadsheets work mathematically but provide zero motivation. No app does the "emotional side" of debt payoff well — the celebration, the visualization, the community support.

## Solution
A single-purpose debt payoff tracker that:
- **Visualizes progress** with satisfying animations (mountain to climb, debt snowball melting, progress bars)
- **Compares strategies** — snowball vs avalanche with real numbers, so users can see the math
- **Celebrates milestones** — confetti, badges, achievements for payoff progress
- **Provides community** — anonymous debt-free journeys, encouragement, shared wins
- **Shows the countdown** — exact payoff date, total interest saved, daily progress
- **Keeps it simple** — not a budget app. Just debts, payments, progress.

## Target Audience
1. **25-45 year olds with debt** — student loans, credit cards, car loans, medical debt
2. **"Debt-free journey" community** — active on TikTok, Instagram, and Reddit
3. **Dave Ramsey followers** — millions who know the snowball method but need a tool
4. **People overwhelmed by YNAB** — want something simpler and cheaper

## Key Differentiator
- **Single-purpose** — debt payoff only, not a full budget app. Laser focus.
- **Emotional design** — visualizations and celebrations make the hard work feel rewarding
- **Strategy comparison** — see snowball vs avalanche vs custom payoff side by side
- **Affordable** — $2.99/mo or $29.99 lifetime (vs YNAB at $14.99/mo)
- **Community** — anonymous journey sharing for motivation and accountability
- **Lifetime purchase option** — for debt-conscious users who hate another subscription

## Quick Start

### Prerequisites
- Node.js 18+
- A Supabase project (free tier works)
- A Stripe account (for payment processing)

### Environment Variables

Create `app/.env.local` with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Stripe Price IDs
STRIPE_PRICE_MONTHLY=price_...
STRIPE_PRICE_LIFETIME=price_...
```

### Supabase Setup

Run the SQL migration in `supabase/schema.sql` against your Supabase project to create the required tables: `profiles`, `debts`, `payments`, `badges`, `subscriptions`, `community_posts`.

### Install & Run

```bash
cd projects/debtfree/app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack
- **Framework:** Next.js 16 (App Router) + TypeScript (strict mode)
- **Styling:** Tailwind CSS 4 + clsx
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (email + Google OAuth)
- **Payments:** Stripe (monthly $2.99, lifetime $29.99)
- **State:** Zustand (client), TanStack React Query (ready)
- **Animations:** Framer Motion
- **Charts:** Recharts (ready)
- **Icons:** Lucide React
