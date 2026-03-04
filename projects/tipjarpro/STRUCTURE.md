# Project Structure: TipJar Pro

> Phase 4 — Architecture & Directory Layout

---

## Tech Stack Summary

- **Framework:** Next.js 15 (App Router + TypeScript strict)
- **Styling:** TailwindCSS + clsx (indigo+amber custom theme)
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Payments:** Stripe Connect Express + Stripe Billing + Stripe Elements
- **Email:** Resend
- **Animations:** Framer Motion + canvas-confetti
- **Editor:** Tiptap (rich text for posts)
- **Charts:** Recharts
- **Icons:** lucide-react
- **Fonts:** Cal Sans + Inter + JetBrains Mono (all @fontsource)

---

## Directory Layout

```
projects/tipjarpro/app/
├── public/
│   ├── favicon.svg
│   └── og-default.png
│
├── supabase/
│   └── migrations/
│       └── 001_schema.sql         # Full DB schema + RLS policies
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (fonts, providers, CookieConsent)
│   │   ├── page.tsx               # Landing page (/)
│   │   ├── not-found.tsx          # 404 page
│   │   ├── error.tsx              # Global error boundary
│   │   │
│   │   ├── (auth)/                # Route group — no sidebar/header
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── reset-password/
│   │   │       ├── page.tsx
│   │   │       └── confirm/page.tsx
│   │   │
│   │   ├── (creator)/             # Route group — authenticated creator dashboard
│   │   │   ├── layout.tsx         # Dashboard layout (Sidebar + MobileNav + Header)
│   │   │   ├── onboarding/page.tsx
│   │   │   ├── dashboard/page.tsx # Quick stats + share panel
│   │   │   ├── dashboard/tiers/page.tsx
│   │   │   ├── dashboard/posts/
│   │   │   │   ├── page.tsx       # Posts list
│   │   │   │   └── new/page.tsx   # Create/edit post
│   │   │   ├── dashboard/posts/[id]/edit/page.tsx
│   │   │   ├── dashboard/analytics/page.tsx
│   │   │   ├── dashboard/settings/
│   │   │   │   ├── page.tsx       # Redirect to /profile
│   │   │   │   ├── profile/page.tsx
│   │   │   │   ├── payments/page.tsx
│   │   │   │   ├── subscription/page.tsx
│   │   │   │   └── privacy/page.tsx
│   │   │
│   │   ├── (public-creator)/      # Route group — public creator pages (SSR for og:image)
│   │   │   ├── [slug]/
│   │   │   │   ├── page.tsx       # Public support page (SSR)
│   │   │   │   └── thanks/page.tsx # Thank-you page after payment
│   │   │   └── post/[postId]/page.tsx  # Gated post (magic link token)
│   │   │
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   │
│   │   └── api/
│   │       ├── creators/
│   │       │   └── [slug]/route.ts    # GET creator page data (public)
│   │       ├── tiers/
│   │       │   ├── route.ts           # GET (list), POST (create) — auth
│   │       │   └── [id]/route.ts      # PATCH, DELETE — auth
│   │       ├── posts/
│   │       │   ├── route.ts           # GET, POST — auth
│   │       │   └── [id]/route.ts      # GET, PATCH, DELETE — auth
│   │       ├── tips/route.ts          # POST (create payment intent) — public
│   │       ├── subscriptions/
│   │       │   ├── route.ts           # POST (create subscription) — public
│   │       │   └── [id]/route.ts      # DELETE (cancel) — supporter token
│   │       ├── analytics/
│   │       │   └── pageview/route.ts  # POST (track page view) — public
│   │       ├── stripe/
│   │       │   ├── connect/route.ts   # POST (create Stripe Connect account link)
│   │       │   ├── portal/route.ts    # POST (create creator billing portal)
│   │       │   └── webhook/route.ts   # POST (Stripe webhook handler)
│   │       ├── post-access/route.ts   # POST (send magic link) — public
│   │       ├── account/route.ts       # PATCH (update profile), DELETE (delete account)
│   │       └── export/data/route.ts   # GET (GDPR data export)
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── ProgressBar.tsx    # Generic (used for goal bar)
│   │   │   └── Tabs.tsx
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── illustrations/
│   │   │   ├── Logo.tsx           # Jar mark + TipJarPro wordmark
│   │   │   ├── EmptyDashboard.tsx
│   │   │   ├── EmptyAnalytics.tsx
│   │   │   ├── GoalReached.tsx
│   │   │   ├── StripeConnect.tsx
│   │   │   └── NotFound.tsx
│   │   └── CookieConsent.tsx
│   │
│   ├── features/
│   │   ├── public/
│   │   │   ├── GoalBar.tsx        # Animated goal progress bar
│   │   │   ├── TierCard.tsx       # Recurring tier display card
│   │   │   ├── TipPanel.tsx       # One-time tip slide-up panel
│   │   │   ├── CheckoutPanel.tsx  # Stripe Elements embedded checkout
│   │   │   ├── SupporterCount.tsx # Animated supporter count
│   │   │   ├── RecentSupporters.tsx
│   │   │   ├── ContentFeed.tsx    # Post list with gated previews
│   │   │   └── ThankYouView.tsx   # Post-payment thank-you + confetti
│   │   ├── dashboard/
│   │   │   ├── QuickStats.tsx     # Earnings, supporters, conversion
│   │   │   ├── SharePanel.tsx     # Copy link, social share
│   │   │   ├── TierForm.tsx       # Create/edit tier
│   │   │   ├── PostEditor.tsx     # Tiptap-based post editor
│   │   │   ├── EarningsChart.tsx  # Recharts monthly earnings
│   │   │   ├── ConversionChart.tsx
│   │   │   └── TrafficSources.tsx
│   │   └── landing/
│   │       ├── HeroSection.tsx
│   │       ├── DemoPage.tsx       # Embedded live demo creator page
│   │       ├── PricingSection.tsx
│   │       └── FAQSection.tsx
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── middleware.ts
│   │   ├── stripe.ts
│   │   ├── resend.ts
│   │   ├── consent.ts
│   │   ├── validators.ts          # Zod schemas
│   │   └── magic-links.ts         # Post access magic link generation/verification
│   │
│   ├── stores/
│   │   └── ui.ts                  # Zustand: toast, modal state
│   │
│   ├── types/
│   │   ├── creator.ts
│   │   ├── tier.ts
│   │   ├── post.ts
│   │   ├── transaction.ts
│   │   └── database.ts
│   │
│   └── middleware.ts              # Auth guard for (creator) routes
│
├── tailwind.config.ts
├── next.config.ts                 # Security headers, og:image rewrite
├── tsconfig.json
├── .env.local.example
└── package.json
```

---

## Database Schema

```sql
-- 8 core tables

-- creators (extends Supabase auth.users)
CREATE TABLE creators (
  id UUID REFERENCES auth.users PRIMARY KEY,
  display_name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  bio TEXT,
  category TEXT,                   -- artist, developer, writer, podcaster, streamer, other
  profile_photo_url TEXT,
  social_links JSONB DEFAULT '[]', -- [{platform, url}]
  page_theme TEXT DEFAULT 'light' CHECK (page_theme IN ('light', 'dark', 'warm', 'minimal')),
  monthly_goal NUMERIC(10,2),
  goal_label TEXT,
  show_supporter_count BOOLEAN DEFAULT true,
  show_recent_supporters BOOLEAN DEFAULT true,
  stripe_account_id TEXT,          -- Stripe Connect Express
  stripe_customer_id TEXT,         -- for Pro subscription
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- tiers
CREATE TABLE tiers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  benefits JSONB DEFAULT '[]',     -- ["Benefit 1", "Benefit 2"]
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  stripe_price_id TEXT,            -- Stripe Price object for this tier
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- posts
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,              -- Tiptap HTML or Markdown
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'supporters', 'tier')),
  tier_id UUID REFERENCES tiers(id),  -- null unless visibility='tier'
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- tips (one-time payments)
CREATE TABLE tips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL,
  platform_fee NUMERIC(10,2),      -- 5% on free plan, 0 on pro
  supporter_name TEXT,
  supporter_email TEXT,
  message TEXT,
  show_publicly BOOLEAN DEFAULT true,
  stripe_payment_intent_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- subscriptions (recurring supporters)
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE,
  tier_id UUID REFERENCES tiers(id),
  supporter_email TEXT NOT NULL,
  supporter_name TEXT,
  show_publicly BOOLEAN DEFAULT true,
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'cancelled')),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- page_views (for creator analytics)
CREATE TABLE page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  creator_id UUID REFERENCES creators(id) ON DELETE CASCADE,
  referrer TEXT,
  viewed_at TIMESTAMPTZ DEFAULT NOW()
);

-- post_access (magic link tracking)
CREATE TABLE post_access_tokens (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  supporter_email TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Row-Level Security

```sql
-- Creators own their data
ALTER TABLE tiers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Creators manage own tiers" ON tiers
  FOR ALL USING (creator_id = auth.uid());

-- Public read for active tiers on a creator's page
CREATE POLICY "Public read active tiers" ON tiers
  FOR SELECT USING (is_active = true);

-- Tips and subscriptions: creator reads, service role inserts (via API)
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Creator sees own tips" ON tips
  FOR SELECT USING (creator_id = auth.uid());

-- Page views: service role inserts, creator reads
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Creator reads own views" ON page_views
  FOR SELECT USING (creator_id = auth.uid());
```

---

## Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRO_PRICE_ID=
STRIPE_CONNECT_CLIENT_ID=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@tipjar.pro

# App
NEXT_PUBLIC_APP_URL=https://tipjar.pro
MAGIC_LINK_SECRET=                 # HMAC secret for magic link signing
```

---

## Key Architectural Decisions

1. **Stripe Connect Express** — creators are paid directly; platform takes `application_fee_amount`. No escrow, no KYC complexity for platform.
2. **Stripe Elements (embedded)** — keeps checkout within the creator's page (no redirect). Critical for conversion.
3. **Magic links for gated posts** — supporters don't create accounts. Email = identity. 30-day token expiry, auto-refreshed on click.
4. **SSR for `/[slug]` pages** — needed for og:image and og:description social previews. Creator page content is SSR'd; interactivity (checkout panel, tip buttons) hydrated client-side.
5. **Page views stored in Supabase** — privacy-first analytics (no third-party tracking). Raw row per view → aggregated in creator dashboard queries.
6. **Plausible.io** for marketing-page analytics (landing page, blog) — consent-gated. Creator page analytics come from Supabase only.
