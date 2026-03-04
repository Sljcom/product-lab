# PrintParty — Tech Stack

## Platform Decision: Next.js (App Router)

**Rationale:** PrintParty needs SSR/SEO because:
1. Primary acquisition is organic search (200K+ monthly searches)
2. Each theme variation (unicorn, Minecraft, dinosaur) needs its own indexable URL
3. Pack pages need OpenGraph meta for Pinterest sharing
4. Landing page needs fast initial load for SEO ranking

**Tech:** Next.js 15 (App Router) + TypeScript (strict mode) + TailwindCSS + clsx

---

## Full Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 15 (App Router) | SSR/SEO required; React Server Components |
| Language | TypeScript (strict) | No `any`, proper interfaces everywhere |
| Styling | TailwindCSS 3 + clsx | Consistent design system, no runtime CSS |
| Font Loading | next/font/google | SSR-safe, no layout shift, no CDN dependency |
| Database | Supabase (PostgreSQL) | Free tier sufficient for MVP; auth + DB + storage |
| Auth | Supabase Auth | Email/password + Google OAuth, built-in session management |
| Payments | Stripe | Checkout Sessions for packs; Subscriptions for Teacher Pro |
| Hosting | Vercel | Zero-config Next.js deployment; Edge Functions |
| Icons | lucide-react | Outline style, tree-shakeable, consistent |
| Animations | framer-motion | Page transitions, generator render animations |
| State (client) | Zustand | Cart state, generator configuration |
| Data fetching | TanStack Query | Saved lists, user dashboard, premium pack data |
| Forms | React Hook Form + Zod | Type-safe form validation |
| PDF | Browser Print API | No server-side PDF generation at MVP; `window.print()` on a styled print view. Avoids Puppeteer/Playwright complexity and cost. |

---

## PDF Generation Strategy (Important Decision)

**Approach: Browser Print API (window.print() + CSS print media query)**

Instead of server-side PDF rendering (Puppeteer, Playwright, or PDF libraries):
- The printable is rendered as a React component with CSS `@media print` styling
- User clicks "Download PDF" → opens a print-preview window → "Save as PDF"
- This is free, fast, and works everywhere

**Why not server-side PDF:**
- Puppeteer on Vercel is complex and expensive at scale
- Browser rendering already produces high-quality output
- Zero infrastructure cost

**Tradeoff:** User must do one manual step (Save as PDF in the print dialog). For MVP this is acceptable — it's what BingoBaker does, and it converts fine.

**Future:** When scale justifies it, add server-side PDF with Puppeteer/Playwright + edge function for "true" one-click download without the print dialog.

---

## Database Schema (Supabase)

```sql
-- Users (managed by Supabase Auth)
-- auth.users is the source of truth

-- User profiles
create table public.profiles (
  id uuid references auth.users(id) primary key,
  email text,
  subscription_tier text default 'free', -- 'free' | 'teacher_pro' | 'event_pro'
  subscription_status text,              -- 'active' | 'canceled' | 'past_due'
  stripe_customer_id text,
  generations_this_month integer default 0,
  generation_month text,                 -- 'YYYY-MM' to reset counter monthly
  created_at timestamptz default now()
);

-- Saved word lists
create table public.word_lists (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  words text[] not null,
  theme text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Premium pack purchases
create table public.pack_purchases (
  id uuid default gen_random_uuid() primary key,
  email text not null,                   -- no auth required for purchases
  user_id uuid references auth.users(id), -- optional, if logged in
  theme_slug text not null,
  stripe_session_id text unique,
  download_token text unique,            -- for secure download links
  created_at timestamptz default now()
);

-- Cookie consent log
create table public.consent_log (
  id uuid default gen_random_uuid() primary key,
  session_id text,
  consent_given boolean,
  created_at timestamptz default now()
);
```

---

## Stripe Integration

### Products
1. **Teacher Pro Monthly** — `price_teacherpro_monthly` ($4.99/month, recurring)
2. **Teacher Pro Annual** — `price_teacherpro_annual` ($39.99/year, recurring)
3. **Premium Pack [theme]** — individual price IDs per theme ($2.99 one-time)

### Flow
- Teacher Pro: Stripe Checkout → Subscription → webhook updates `profiles.subscription_tier`
- Premium Pack: Stripe Checkout → Payment → webhook creates `pack_purchases` row + sends email with download link

### Local Development
- Use Stripe test mode keys (no real charges)
- `stripe listen --forward-to localhost:3000/api/webhooks/stripe` for local webhook testing
- `.env.example` includes test key placeholders

---

## Local Development Setup

```bash
# Prerequisites: Node 20+, Supabase CLI, Stripe CLI

# 1. Install dependencies
npm install

# 2. Start local Supabase (requires Docker)
supabase start

# 3. Configure environment
cp .env.example .env.local
# Fill in SUPABASE_URL, SUPABASE_ANON_KEY from supabase start output
# Fill in STRIPE_TEST_SECRET_KEY from Stripe dashboard (test mode)

# 4. Run migrations
supabase db push

# 5. Start dev server
npm run dev

# 6. (Optional) Forward Stripe webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## TypeScript Strictness

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Rules:**
- Never use `any` — define proper interfaces
- Zod validation at all API route boundaries
- Props interfaces defined directly above each component
- No class components — functional only
