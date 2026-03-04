# Project Structure: DebtFree MVP

> Phase 5 — 2026-02-16 (Development Complete)

---

## Directory Layout

```
projects/debtfree/app/
├── public/
│   ├── favicon.ico
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg
│
├── supabase/
│   ├── schema.sql                    # Full database schema with RLS
│   └── migrations/                   # Database migrations
│
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Root layout — fonts, metadata, providers
│   │   ├── globals.css                 # Tailwind v4 theme + custom animations
│   │   │
│   │   ├── (marketing)/               # Public, SSR-rendered pages (SEO)
│   │   │   ├── layout.tsx             # Marketing layout (header + footer)
│   │   │   ├── page.tsx               # Landing page (/)
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx           # Pricing page (/pricing)
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx           # Privacy policy (/privacy)
│   │   │   └── terms/
│   │   │       └── page.tsx           # Terms of service (/terms)
│   │   │
│   │   ├── (auth)/                    # Auth pages (no app shell)
│   │   │   ├── login/
│   │   │   │   └── page.tsx           # Login page
│   │   │   ├── signup/
│   │   │   │   └── page.tsx           # Sign-up page
│   │   │   └── callback/
│   │   │       └── route.ts           # OAuth callback handler
│   │   │
│   │   ├── (app)/                     # Authenticated app (auth-guarded)
│   │   │   ├── layout.tsx             # App shell — desktop top nav, mobile bottom nav, auth guard
│   │   │   ├── onboarding/
│   │   │   │   └── page.tsx           # First-time onboarding (add first debt)
│   │   │   ├── dashboard/
│   │   │   │   ├── page.tsx           # Dashboard server page
│   │   │   │   └── dashboard-client.tsx # Dashboard client component
│   │   │   ├── strategies/
│   │   │   │   ├── page.tsx           # Strategies server page
│   │   │   │   └── strategies-client.tsx # Strategies client component
│   │   │   ├── debts/
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx       # Debt detail server page
│   │   │   │       └── debt-detail-client.tsx # Debt detail client component
│   │   │   ├── badges/
│   │   │   │   └── page.tsx           # Achievement badge collection
│   │   │   └── settings/
│   │   │       ├── page.tsx           # Settings server page
│   │   │       ├── settings-client.tsx # Settings client component
│   │   │       └── data/
│   │   │           └── page.tsx       # Export data / delete account
│   │   │
│   │   └── api/                       # API Route Handlers
│   │       ├── auth/
│   │       │   └── callback/
│   │       │       └── route.ts       # Supabase Auth callback
│   │       └── stripe/
│   │           └── webhook/
│   │               └── route.ts       # Stripe webhook handler
│   │
│   ├── lib/                           # Shared utilities and configuration
│   │   ├── supabase/
│   │   │   ├── client.ts              # Browser Supabase client
│   │   │   ├── server.ts              # Server Supabase client
│   │   │   ├── middleware.ts           # Auth session refresh middleware
│   │   │   └── types.ts               # Supabase database types
│   │   ├── stripe/
│   │   │   └── client.ts              # Stripe client configuration
│   │   ├── calculations/
│   │   │   ├── engine.ts              # Snowball/avalanche/custom/minimum calculation engine
│   │   │   ├── types.ts               # DebtInput type for calculations
│   │   │   └── index.ts               # Re-exports
│   │   ├── validations.ts             # Zod schemas for all user inputs
│   │   ├── constants.ts               # App-wide constants (pricing, limits)
│   │   ├── utils.ts                   # Utility functions (formatting, dates)
│   │   └── consent.ts                 # Cookie consent state management
│   │
│   ├── types/                         # Shared TypeScript types
│   │   ├── debt.ts                    # Debt, Payment, DebtWithPayments, DebtType
│   │   ├── user.ts                    # UserProfile, Subscription, PlanFeature, PLAN_FEATURES
│   │   ├── badge.ts                   # Badge, UserBadge interfaces
│   │   └── strategy.ts               # StrategyType, PayoffResult, MonthlyBreakdown, DebtPayment
│   │
│   ├── stores/                        # Zustand global state
│   │   └── app-store.ts              # UI state (strategy, extra payment, celebration, toasts)
│   │
│   ├── components/                    # Shared components
│   │   ├── ui/                        # Design system primitives
│   │   │   ├── button.tsx             # Button with variants (primary/secondary/outline/ghost/danger)
│   │   │   ├── input.tsx              # Input with label and hint
│   │   │   ├── card.tsx               # Card with padding variants
│   │   │   ├── modal.tsx              # Modal overlay
│   │   │   ├── badge.tsx              # Badge display component
│   │   │   ├── badge-ui.tsx           # Badge UI variant
│   │   │   ├── progress-bar.tsx       # Progress bar
│   │   │   ├── toast.tsx              # Toast notifications + container
│   │   │   ├── slider.tsx             # Range slider with label
│   │   │   └── select.tsx             # Select dropdown
│   │   ├── layout/
│   │   │   ├── navbar.tsx             # Top navigation bar
│   │   │   ├── bottom-nav.tsx         # Mobile bottom navigation
│   │   │   └── footer.tsx             # Marketing page footer
│   │   ├── cookie-consent.tsx         # GDPR cookie consent banner
│   │   └── providers.tsx              # Toast container + cookie consent
│   │
│   ├── features/                      # Feature-specific components and logic
│   │   ├── auth/
│   │   │   ├── auth-provider.tsx       # Auth context provider
│   │   │   ├── auth-guard.tsx          # Route protection component
│   │   │   ├── auth-form.tsx           # Login/signup form (email + Google)
│   │   │   └── use-auth.ts            # Auth hook (signIn, signUp, signOut, Google)
│   │   │
│   │   ├── debts/
│   │   │   ├── debt-actions.ts         # Server actions: addDebt, updateDebt, deleteDebt, logPayment
│   │   │   ├── use-debts.ts            # Hooks for debt data
│   │   │   ├── debt-card.tsx           # Individual debt display card
│   │   │   ├── debt-list.tsx           # List of all debts with actions
│   │   │   ├── add-debt-form.tsx       # Add/edit debt form
│   │   │   ├── log-payment-modal.tsx   # Payment logging modal
│   │   │   └── payment-history.tsx     # Payment history list for a debt
│   │   │
│   │   ├── strategies/
│   │   │   ├── strategy-comparison.tsx # Side-by-side snowball vs avalanche cards
│   │   │   ├── strategy-selector.tsx   # Choose strategy with extra payment slider
│   │   │   ├── payoff-timeline.tsx     # Visual timeline of payoff order
│   │   │   └── use-strategies.ts       # Hook that runs calculations on debt data
│   │   │
│   │   ├── progress/
│   │   │   ├── progress-dashboard.tsx  # Main progress display
│   │   │   ├── mountain-visual.tsx     # Mountain climb SVG visualization
│   │   │   ├── debt-free-countdown.tsx # Days/months to debt-free date
│   │   │   └── stats-summary.tsx       # Total paid, interest saved, progress
│   │   │
│   │   ├── milestones/
│   │   │   ├── celebration-overlay.tsx # Full-screen confetti + badge animation
│   │   │   ├── badge-card.tsx          # Individual badge display
│   │   │   ├── badge-grid.tsx          # Badge collection grid
│   │   │   └── use-milestones.ts       # Hook for milestone checking
│   │   │
│   │   └── subscription/
│   │       ├── subscription-actions.ts # Server actions: createCheckout, manage subscription
│   │       └── pricing-section.tsx     # Pricing section component
│   │
│   └── hooks/                         # Shared hooks (currently empty, feature hooks in features/)
│
├── middleware.ts                       # Next.js middleware (auth session refresh)
├── next.config.ts                     # Next.js config (security headers)
├── tsconfig.json                      # TypeScript strict configuration
├── postcss.config.mjs                 # PostCSS for Tailwind
├── eslint.config.mjs                  # ESLint config
├── package.json
├── .env.local.example                 # Environment variable template
└── .gitignore
```

---

## Database Schema (Supabase PostgreSQL)

### Tables

| Table | Purpose | RLS |
|-------|---------|-----|
| `profiles` | User profile (name, avatar, strategy, extra payment) | Self-only read/write |
| `debts` | Individual debt records (name, type, balance, APR, minimum) | Self-only CRUD |
| `payments` | Payment log entries (amount, date, debt_id) | Self-only CRUD |
| `badges` | Earned badges/achievements per user | Self-only read/insert |
| `subscriptions` | Stripe subscription/lifetime status | Self-only read, server-only write |

### Key Relationships
- `profiles.id` → `auth.users.id` (1:1, auto-created on signup)
- `debts.user_id` → `profiles.id` (1:many)
- `payments.debt_id` → `debts.id` (1:many)
- `payments.user_id` → `profiles.id` (1:many)
- `badges.user_id` → `profiles.id` (1:many)
- `subscriptions.user_id` → `profiles.id` (1:1, auto-created on signup)

### Triggers
- `handle_new_user()` — auto-creates profile + subscription on user signup
- `update_updated_at()` — auto-updates `updated_at` on profiles, debts, subscriptions

---

## Feature-to-File Mapping

| Feature | Key Files |
|---------|-----------|
| Debt Management | `features/debts/*`, `lib/validations.ts` |
| Strategy Engine | `features/strategies/*`, `lib/calculations/engine.ts` |
| Progress Visualization | `features/progress/*` (mountain SVG, countdown, stats) |
| Milestones & Badges | `features/milestones/*`, `types/badge.ts` |
| Auth | `features/auth/*`, `lib/supabase/*` |
| Payments/Subscription | `features/subscription/*`, `lib/stripe/*`, `api/stripe/webhook` |
| Settings/GDPR | `app/(app)/settings/*`, `components/cookie-consent.tsx`, `lib/consent.ts` |
| Landing/Marketing | `app/(marketing)/*`, `components/layout/*` |

---

## Key Architectural Notes

1. **Calculation engine is fully client-side** (`lib/calculations/engine.ts`). No server compute for debt math. This keeps costs at zero and enables instant feedback.

2. **Feature-based organization** (`features/`). Each feature is self-contained with its own server actions, hooks, and components. Shared UI primitives live in `components/ui/`.

3. **Route groups** split marketing `(marketing)/` from auth `(auth)/` from app `(app)/`. Each group has its own layout.

4. **Server actions** handle all mutations (debt CRUD, payment logging). No separate API routes needed except for Stripe webhooks and auth callbacks.

5. **Stripe webhook** at `api/stripe/webhook/route.ts` handles payment confirmations and updates the `subscriptions` table via service role key.

6. **TypeScript strict mode** with `noUncheckedIndexedAccess` — zero `any` types anywhere in the codebase.

7. **Tailwind v4** with `@theme inline` for custom color tokens in `globals.css`.
