# Promptbook — Tech Stack

## Platform Decision: React (Vite + TypeScript)

**Rationale:** Promptbook does NOT need SSR/SEO because:
1. The app is behind an "account" wall — search engines don't benefit from indexing the prompt library
2. Public profile pages (promptbook.io/[username]) could use SSR, but can be pre-rendered or handled via Vercel's partial rendering
3. The core value is a fast, interactive SPA — React Vite is better suited than Next.js for keyboard-driven, real-time search UI

**Exception for public profiles:** Public profile pages will use Next.js API Routes or simple SSG — OR we route them through a lightweight server function. At MVP: Vite SPA with client-side rendering for public profiles (acceptable since they're not the main acquisition channel — Product Hunt and Twitter are).

**Tech:** Vite + React 18 + TypeScript (strict) + TailwindCSS + clsx

---

## Full Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Vite + React 18 | Fast SPA, no SSR overhead needed for app interior |
| Language | TypeScript (strict) | No `any`, proper interfaces everywhere |
| Styling | TailwindCSS 3 + clsx | Dark mode via class strategy, consistent design system |
| Font Loading | @fontsource packages | SSR-safe (no Next.js), bundled, no CDN |
| Database | Supabase (PostgreSQL) | Free tier; full-text search built in; Auth + Realtime |
| Auth | Supabase Auth | Email/password + Google OAuth |
| Payments | Stripe | Checkout Sessions (packs) + Subscriptions (Pro) |
| Hosting | Vercel | Static deploy; zero-config for Vite projects |
| Icons | lucide-react | Outline style, consistent, tree-shakeable |
| Animations | framer-motion | Modal slide-in, list animations |
| State (global) | Zustand | Current user, Pro status, UI state (sidebar filters) |
| Data fetching | TanStack Query | Prompt CRUD, search, saved lists |
| Forms | React Hook Form + Zod | Type-safe validation at form boundaries |
| Search (client) | Fuse.js | Fuzzy search over locally cached prompts (< 50ms) |
| CSV parsing | Papa Parse | Browser-side CSV parsing for import feature |

---

## Search Strategy: Client-Side Fuzzy Search

**Why Fuse.js instead of Supabase full-text search:**
- For < 10,000 prompts per user, client-side search over a cached array is faster (< 50ms) than a network round-trip (200ms+)
- On library load: fetch ALL user prompts into TanStack Query cache
- Search: Fuse.js fuzzy-searches the in-memory array — results appear as you type
- This is how Raycast, Bear, and Linear achieve their instant-search feel

**When to switch to server-side:** At 10,000+ prompts per user. MVP doesn't need this.

---

## Database Schema (Supabase)

```sql
-- Users managed by Supabase Auth (auth.users)

-- Extended profile
create table public.profiles (
  id uuid references auth.users(id) primary key,
  username text unique,                    -- for public profile URL
  display_name text,
  bio text,
  subscription_tier text default 'free',  -- 'free' | 'pro' | 'teams'
  subscription_status text,               -- 'active' | 'canceled' | 'past_due'
  stripe_customer_id text,
  prompt_count integer default 0,         -- denormalized for limit checking
  is_public_profile boolean default false,
  created_at timestamptz default now()
);

-- Core prompt storage
create table public.prompts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  body text not null,                      -- the actual prompt text
  description text,
  ai_model text,                           -- 'chatgpt' | 'claude' | 'gemini' | 'midjourney' | 'general'
  is_public boolean default false,
  copy_count integer default 0,            -- how many times this prompt was copied
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tags (many-to-many)
create table public.tags (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  color text,                              -- optional tag color
  unique(user_id, name)
);

create table public.prompt_tags (
  prompt_id uuid references public.prompts(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (prompt_id, tag_id)
);

-- Consent log (GDPR)
create table public.consent_log (
  id uuid default gen_random_uuid() primary key,
  session_id text,
  consent_given boolean,
  created_at timestamptz default now()
);

-- Row Level Security
alter table public.prompts enable row level security;
create policy "Users can only access their own prompts"
  on public.prompts for all
  using (auth.uid() = user_id);

create policy "Public prompts are readable by anyone"
  on public.prompts for select
  using (is_public = true);
```

---

## Stripe Integration

### Products
1. **Promptbook Pro Monthly** — $4/month recurring
2. **Promptbook Pro Annual** — $36/year recurring (save 25%)

### Flow
1. User clicks "Upgrade to Pro"
2. POST `/api/create-checkout-session` → Stripe Checkout URL → redirect
3. User pays in Stripe hosted checkout
4. Stripe sends `checkout.session.completed` webhook
5. Backend updates `profiles.subscription_tier = 'pro'`
6. User redirected back to app with `?upgraded=true` → toast notification

### Local Dev
- Stripe test mode keys in `.env`
- `stripe listen --forward-to localhost:5173/api/webhooks/stripe`
- All test card numbers work (4242 4242 4242 4242)

---

## Local Development Setup

```bash
# Prerequisites: Node 20+, Supabase CLI, Stripe CLI, Docker

# 1. Install dependencies
npm install

# 2. Start local Supabase (requires Docker)
supabase start
# Outputs: local API URL, anon key, service role key

# 3. Configure environment
cp .env.example .env
# Fill in VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY from supabase start output
# Fill in VITE_STRIPE_PUBLISHABLE_KEY (test key from Stripe dashboard)
# Fill in STRIPE_SECRET_KEY + STRIPE_WEBHOOK_SECRET (test keys)

# 4. Run migrations
supabase db push

# 5. Start dev server
npm run dev
# → http://localhost:5173

# 6. (Optional) Forward Stripe webhooks
stripe listen --forward-to localhost:5173/api/webhooks/stripe
```

---

## TypeScript Strictness

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

**Rules:**
- Never use `any`
- Zod validation at Supabase read boundaries (treat DB data as external)
- Props interface directly above each component
- Zustand stores fully typed with interfaces
