# Project Structure: GigLedger

> Phase 4 — Architecture & Directory Layout

---

## Top-Level Layout

```
projects/gigledger/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md (this file)
└── app/                          # Next.js application code
```

---

## Application Directory: `app/`

```
app/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── .env.local                    # Supabase URL/key, Stripe key, Resend key (never committed)
├── .env.example                  # Documented env vars (committed)
│
├── public/
│   └── favicon.ico
│
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # All tables with RLS policies
│
└── src/
    ├── app/                      # Next.js App Router pages
    │   ├── layout.tsx            # Root layout (fonts, metadata, QueryProvider, Toaster)
    │   ├── globals.css           # Tailwind base + CSS variables
    │   ├── not-found.tsx         # 404 with NotFoundIllustration
    │   │
    │   ├── (marketing)/          # Route group — no auth required
    │   │   ├── layout.tsx        # Marketing layout (MarketingHeader + Footer)
    │   │   ├── page.tsx          # Landing page (/)
    │   │   ├── privacy/page.tsx  # Privacy policy
    │   │   └── terms/page.tsx    # Terms of service
    │   │
    │   ├── (auth)/               # Route group — redirects if already logged in
    │   │   ├── layout.tsx        # Centered auth card layout
    │   │   ├── login/page.tsx    # Login form
    │   │   ├── signup/page.tsx   # Sign up form
    │   │   └── reset-password/   
    │   │       ├── page.tsx      # Request reset
    │   │       └── confirm/page.tsx  # Set new password
    │   │
    │   ├── onboarding/           # First-time user setup
    │   │   └── tax-profile/page.tsx  # Filing status, W-2 income, state
    │   │
    │   ├── (app)/                # Route group — requires auth
    │   │   ├── layout.tsx        # App shell (Sidebar + MobileNav + main)
    │   │   ├── dashboard/page.tsx    # Home dashboard — Owe-O-Meter + summaries
    │   │   ├── income/
    │   │   │   ├── page.tsx      # All income sources + entry lists
    │   │   │   └── sources/new/page.tsx  # Add income source
    │   │   ├── expenses/page.tsx # Expense list + category totals
    │   │   ├── mileage/page.tsx  # Mileage log + deduction total
    │   │   ├── tax/
    │   │   │   ├── quarterly/page.tsx   # Quarterly breakdown + IRS link
    │   │   │   └── year-end/page.tsx    # Annual summary + export
    │   │   ├── upgrade/page.tsx  # Pro upgrade flow (Stripe)
    │   │   └── settings/
    │   │       └── page.tsx      # Account, tax profile, notifications, plan, data
    │   │
    │   └── api/                  # API routes
    │       ├── income/
    │       │   ├── route.ts          # GET (list), POST (create entry)
    │       │   └── [id]/route.ts     # PATCH, DELETE single entry
    │       ├── income/sources/
    │       │   ├── route.ts          # GET list, POST create source
    │       │   └── [id]/route.ts     # PATCH, DELETE source
    │       ├── expenses/
    │       │   ├── route.ts          # GET, POST
    │       │   └── [id]/route.ts     # PATCH, DELETE
    │       ├── mileage/
    │       │   ├── route.ts          # GET, POST
    │       │   └── [id]/route.ts     # PATCH, DELETE
    │       ├── tax-profile/route.ts  # GET, PATCH tax profile
    │       ├── export/
    │       │   ├── pdf/route.ts      # Generate & download PDF report
    │       │   └── data/route.ts     # Full account JSON export (GDPR)
    │       ├── stripe/
    │       │   ├── checkout/route.ts     # Create Stripe Checkout session
    │       │   ├── portal/route.ts       # Create Stripe Customer Portal session
    │       │   └── webhooks/route.ts     # Handle subscription events
    │       └── account/route.ts      # PATCH (email), DELETE (account + all data)
    │
    ├── components/               # Shared reusable components
    │   ├── ui/                   # Core UI primitives
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Select.tsx
    │   │   ├── Card.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Skeleton.tsx
    │   │   ├── Toast.tsx         # Toast notification system
    │   │   ├── ProgressRing.tsx  # Circular progress for Owe-O-Meter
    │   │   └── CookieConsent.tsx # GDPR cookie consent banner
    │   │
    │   ├── layout/               # Layout components
    │   │   ├── Sidebar.tsx       # Desktop sidebar navigation
    │   │   ├── MobileNav.tsx     # Bottom navigation bar (mobile)
    │   │   ├── MarketingHeader.tsx  # Landing page header
    │   │   └── Footer.tsx        # Marketing footer
    │   │
    │   ├── illustrations/        # SVG illustration components
    │   │   ├── Logo.tsx          # GigLedger logo mark + wordmark
    │   │   ├── EmptyDashboard.tsx
    │   │   ├── OweOMeterEmpty.tsx
    │   │   ├── TaxReminder.tsx
    │   │   ├── SuccessReport.tsx
    │   │   ├── EmptyMileage.tsx
    │   │   └── NotFound.tsx
    │   │
    │   └── charts/               # Chart wrapper components
    │       ├── IncomeLineChart.tsx  # Monthly income trend
    │       ├── SourceDonutChart.tsx # Income breakdown by source
    │       └── QuarterlyBarChart.tsx # Q1/Q2/Q3/Q4 tax breakdown
    │
    ├── features/                 # Feature-scoped components & logic
    │   ├── dashboard/
    │   │   ├── OweOMeter.tsx        # The tax estimate circular widget
    │   │   ├── IncomeSummaryCard.tsx
    │   │   ├── QuickLogButton.tsx   # Floating action button
    │   │   └── DeadlineBanner.tsx   # Amber warning bar near quarterly deadlines
    │   │
    │   ├── income/
    │   │   ├── IncomeSourceCard.tsx
    │   │   ├── AddIncomeModal.tsx
    │   │   ├── AddSourceModal.tsx
    │   │   └── IncomeEntryList.tsx
    │   │
    │   ├── expenses/
    │   │   ├── ExpenseEntry.tsx
    │   │   ├── AddExpenseModal.tsx
    │   │   └── CategoryBreakdown.tsx
    │   │
    │   ├── mileage/
    │   │   ├── MileageEntry.tsx
    │   │   ├── AddMileageModal.tsx
    │   │   └── MileageSummary.tsx
    │   │
    │   └── tax/
    │       ├── TaxCalculator.ts     # Pure calculation functions (SE tax, income tax estimate)
    │       ├── QuarterlyBreakdown.tsx
    │       └── YearEndSummary.tsx
    │
    ├── lib/                      # Shared utilities & configurations
    │   ├── supabase/
    │   │   ├── client.ts         # Browser Supabase client
    │   │   ├── server.ts         # Server Supabase client (for Server Components)
    │   │   └── middleware.ts     # Auth session refresher
    │   ├── stripe.ts             # Stripe client
    │   ├── tax-calc.ts           # Tax calculation logic (SE rate, quarterly estimates)
    │   ├── irs-rates.ts          # IRS mileage rates by year, SE tax rate
    │   ├── pdf.ts                # PDF generation helpers
    │   └── schemas.ts            # Zod schemas for all form inputs + API validation
    │
    ├── hooks/                    # Custom React hooks
    │   ├── useIncome.ts          # Income entries query + mutations
    │   ├── useExpenses.ts        # Expense entries query + mutations
    │   ├── useMileage.ts         # Mileage entries query + mutations
    │   ├── useTaxProfile.ts      # Tax profile query + mutation
    │   ├── useTaxEstimate.ts     # Computed tax estimates from income/expenses/mileage
    │   └── useConsent.ts         # Cookie consent state
    │
    ├── stores/                   # Client-side state
    │   └── toastStore.ts         # Toast notifications (Zustand)
    │
    ├── types/                    # TypeScript type definitions
    │   ├── income.ts
    │   ├── expenses.ts
    │   ├── mileage.ts
    │   ├── tax.ts
    │   └── user.ts
    │
    └── middleware.ts             # Supabase Auth session middleware (protects /dashboard, /income, etc.)
```

---

## Database Schema (Supabase / PostgreSQL)

```sql
-- Tax profile per user
create table tax_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade unique,
  filing_status text not null default 'single', -- 'single' | 'mfj' | 'hoh'
  w2_income_estimate numeric(12,2) not null default 0,
  state text not null default 'CA',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Income sources (DoorDash, Upwork, Etsy, etc.)
create table income_sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  source_type text not null default 'other', -- 'rideshare' | 'delivery' | 'freelance' | 'marketplace' | 'other'
  archived_at timestamptz,
  created_at timestamptz default now()
);

-- Income entries
create table income_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source_id uuid not null references income_sources(id) on delete cascade,
  amount numeric(12,2) not null,
  date date not null,
  note text,
  created_at timestamptz default now()
);

-- Expense entries
create table expense_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null, -- 'vehicle' | 'phone' | 'supplies' | 'equipment' | 'platform_fee' | 'home_office' | 'other'
  amount numeric(12,2) not null,
  date date not null,
  note text,
  receipt_url text, -- Supabase Storage URL (optional, post-MVP)
  created_at timestamptz default now()
);

-- Mileage entries
create table mileage_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  miles numeric(8,1) not null,
  date date not null,
  purpose text not null default 'Business - Delivery',
  created_at timestamptz default now()
);

-- Subscription status (managed by Stripe webhooks)
create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade unique,
  stripe_customer_id text not null,
  stripe_subscription_id text,
  plan text not null default 'free', -- 'free' | 'pro'
  status text not null default 'active', -- 'active' | 'cancelled' | 'past_due'
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security: all tables require auth.uid() = user_id
```

---

## Key Files / Logic Notes

### `lib/tax-calc.ts`
Contains pure calculation functions:
- `calculateSETax(netIncome: number): number` — 15.3% on 92.35% of net SE income (IRS formula)
- `calculateFederalIncomeTax(totalIncome: number, w2Income: number, filingStatus: FilingStatus): number` — progressive bracket calculation using 2026 tax brackets
- `calculateQuarterlyPayment(ytdNetIncome: number, ytdTaxesPaid: number, quarter: 1|2|3|4): number` — divide annual estimate by 4, minus what's been paid
- `calculateMileageDeduction(totalMiles: number, taxYear: number): number` — miles × IRS rate

### `lib/irs-rates.ts`
- IRS mileage rate per year (2024: $0.67/mile; updated annually)
- SE tax rate: 15.3%
- Self-employment income reduction: 92.35% (IRS formula)
- Standard deduction amounts by filing status and year
- Federal income tax brackets by year and filing status

---

## Environment Variables (.env.local)

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRO_MONTHLY_PRICE_ID=
STRIPE_PRO_ANNUAL_PRICE_ID=

# Resend (email)
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
