# Tech Stack: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Platform Decision: Next.js (App Router)

FeedVault needs server-side rendering for its public-facing pages (landing page, pricing, privacy policy) to ensure strong SEO and fast initial page loads. The authenticated app portion benefits from server components for data fetching and API routes for RSS parsing. Next.js App Router is the right choice per the project's tech stack rules.

**Why not plain React (Vite)?** The landing page, pricing page, and privacy policy are public content that must rank well in search engines. "Best Pocket alternatives 2026" and "privacy-first RSS reader" are key SEO terms. SSR/SSG is mandatory for these pages.

---

## Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | Next.js (App Router) | 15.x | SSR for SEO pages, server components for data fetching, API routes for RSS parsing, server actions for mutations |
| **Language** | TypeScript | 5.x | Strict mode enabled, no `any`, no `unknown` without narrowing |
| **Styling** | TailwindCSS | 4.x | Utility-first, design system via `@theme` directive, dark mode via `dark:` variant |
| **Class Merging** | clsx | Latest | Conditional className composition for multi-state components |
| **Runtime** | Node.js | 20.x LTS | Vercel serverless runtime |

### TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Rules:
- `strict: true` always
- Never use `any` — define proper interfaces and types
- Never use `unknown` unless performing proper type narrowing immediately after
- Zod for runtime validation at all system boundaries

---

## Database: Supabase (PostgreSQL)

| Feature | Detail |
|---------|--------|
| **Service** | Supabase (hosted PostgreSQL) |
| **Auth** | Supabase Auth (email/password + OAuth) |
| **Database** | PostgreSQL 15 with Row Level Security |
| **Free Tier** | 500MB database, 50K monthly active users, 1GB file storage |
| **Scaling** | Supabase Pro ($25/mo) at ~10K users |

### Why Supabase

1. **All-in-one:** Auth + PostgreSQL + Realtime + Storage in a single service — no need to stitch together separate services
2. **Row Level Security (RLS):** Users can only access their own data at the database level — critical for a privacy-first product. Even if application code has a bug, RLS prevents data leakage between users.
3. **Free tier is generous:** 500MB handles text-heavy data well (articles are ~5-15KB each; 50K articles = ~375MB)
4. **Full PostgreSQL:** Full-text search via `tsvector`/`tsquery`, JSONB for flexible metadata, proper indexes, triggers, functions — no feature limitations compared to raw PostgreSQL
5. **Supabase Auth with SSR:** `@supabase/ssr` package provides cookie-based server-side sessions that work with Next.js App Router and middleware

### Database Schema (Core Tables)

```sql
-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT '',
  subscription_tier TEXT NOT NULL DEFAULT 'free' CHECK (subscription_tier IN ('free', 'plus', 'pro')),
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  onboarding_completed BOOLEAN NOT NULL DEFAULT false,
  feed_count INTEGER NOT NULL DEFAULT 0,
  bookmark_count INTEGER NOT NULL DEFAULT 0,
  collection_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RSS Feeds
CREATE TABLE feeds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  feed_url TEXT NOT NULL,
  description TEXT,
  favicon_url TEXT,
  folder TEXT,
  last_fetched_at TIMESTAMPTZ,
  fetch_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, feed_url)
);

-- Articles (fetched from RSS feeds)
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  feed_id UUID NOT NULL REFERENCES feeds(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  author TEXT,
  content TEXT,
  summary TEXT,
  image_url TEXT,
  published_at TIMESTAMPTZ,
  is_read BOOLEAN NOT NULL DEFAULT false,
  is_bookmarked BOOLEAN NOT NULL DEFAULT false,
  is_read_later BOOLEAN NOT NULL DEFAULT false,
  reading_progress REAL NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, url)
);

-- Bookmarks (manually saved URLs, not from RSS)
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  favicon_url TEXT,
  content TEXT,
  is_read_later BOOLEAN NOT NULL DEFAULT false,
  reading_progress REAL NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, url)
);

-- Collections
CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Collection Items (polymorphic: articles or bookmarks)
CREATE TABLE collection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  bookmark_id UUID REFERENCES bookmarks(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (
    (article_id IS NOT NULL AND bookmark_id IS NULL) OR
    (article_id IS NULL AND bookmark_id IS NOT NULL)
  )
);

-- Tags (Plus/Pro)
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, name)
);

-- Tag assignments (polymorphic)
CREATE TABLE taggings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  bookmark_id UUID REFERENCES bookmarks(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (
    (article_id IS NOT NULL AND bookmark_id IS NULL) OR
    (article_id IS NULL AND bookmark_id IS NOT NULL)
  )
);

-- Highlights (Plus/Pro)
CREATE TABLE highlights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  bookmark_id UUID REFERENCES bookmarks(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  note TEXT,
  color TEXT NOT NULL DEFAULT 'yellow',
  position_start INTEGER,
  position_end INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (
    (article_id IS NOT NULL AND bookmark_id IS NULL) OR
    (article_id IS NULL AND bookmark_id IS NOT NULL)
  )
);

-- Full-text search indexes
CREATE INDEX idx_articles_fts ON articles USING gin(to_tsvector('english', title || ' ' || COALESCE(content, '')));
CREATE INDEX idx_bookmarks_fts ON bookmarks USING gin(to_tsvector('english', title || ' ' || COALESCE(content, '')));

-- Performance indexes
CREATE INDEX idx_articles_user_id ON articles(user_id);
CREATE INDEX idx_articles_feed_id ON articles(feed_id);
CREATE INDEX idx_articles_published_at ON articles(user_id, published_at DESC);
CREATE INDEX idx_articles_is_read ON articles(user_id, is_read);
CREATE INDEX idx_articles_is_read_later ON articles(user_id, is_read_later);
CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX idx_bookmarks_created_at ON bookmarks(user_id, created_at DESC);
CREATE INDEX idx_collections_user_id ON collections(user_id);
CREATE INDEX idx_collection_items_collection ON collection_items(collection_id);
CREATE INDEX idx_feeds_user_id ON feeds(user_id);
CREATE INDEX idx_feeds_last_fetched ON feeds(last_fetched_at);
CREATE INDEX idx_tags_user_id ON tags(user_id);
CREATE INDEX idx_highlights_user_id ON highlights(user_id);
```

### Row Level Security Policies

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE feeds ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE taggings ENABLE ROW LEVEL SECURITY;
ALTER TABLE highlights ENABLE ROW LEVEL SECURITY;

-- Policy pattern: users can only access their own data
-- Example for articles (replicate for all tables):
CREATE POLICY "Users can view own articles" ON articles
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own articles" ON articles
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own articles" ON articles
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own articles" ON articles
  FOR DELETE USING (auth.uid() = user_id);

-- For collection_items, check via collection ownership:
CREATE POLICY "Users can view own collection items" ON collection_items
  FOR SELECT USING (
    collection_id IN (SELECT id FROM collections WHERE user_id = auth.uid())
  );
```

---

## Authentication: Supabase Auth (SSR)

| Feature | Implementation |
|---------|---------------|
| **Email/Password** | Supabase Auth native support |
| **OAuth** | Google + GitHub via Supabase Auth providers |
| **Session Management** | Cookie-based via `@supabase/ssr` — httpOnly, Secure, SameSite=Lax |
| **Middleware** | Next.js middleware refreshes session tokens on every request |
| **Password Reset** | Supabase Auth built-in email flow |
| **Email Verification** | Supabase Auth built-in |

### Packages

```bash
npm install @supabase/supabase-js @supabase/ssr
```

### Session Flow

1. User logs in via Supabase Auth (client-side)
2. Supabase sets auth cookies (handled by `@supabase/ssr`)
3. Next.js middleware reads cookies on every request, refreshes tokens if needed
4. Server components and API routes create server-side Supabase clients using the cookies
5. RLS policies enforce that queries only return the authenticated user's data

---

## State Management

| State Type | Solution | When to Use |
|-----------|----------|-------------|
| **Server state** | TanStack Query (`@tanstack/react-query`) | Fetching, caching, and syncing feeds, articles, bookmarks, collections. Handles loading, error, and stale states. |
| **Local UI state** | React `useState` / `useReducer` | Modal open/close, form inputs, sidebar collapse, dropdown state |
| **Cross-component client state** | Zustand | Theme preference, global toast notifications, reading view settings (font size, line spacing) |
| **Form state** | React Hook Form + Zod | Login, signup, settings forms — with Zod schema validation |
| **URL state** | Next.js `searchParams` | Feed filters, sort order, search query, pagination — synced to URL for shareability and back/forward navigation |

### Packages

```bash
npm install @tanstack/react-query zustand react-hook-form zod @hookform/resolvers
```

### TanStack Query Setup

```tsx
// src/providers/QueryProvider.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

interface QueryProviderProps {
  children: ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 60 * 1000, // 1 minute
          gcTime: 5 * 60 * 1000, // 5 minutes
          retry: 1,
          refetchOnWindowFocus: false,
        },
      },
    })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

---

## RSS Feed Parsing

| Concern | Solution |
|---------|----------|
| **RSS/Atom parsing** | `rss-parser` npm package — mature, handles RSS 2.0, Atom, and common feed variants |
| **Feed discovery** | Custom utility: fetch a URL, parse HTML for `<link rel="alternate" type="application/rss+xml">` tags |
| **Article content extraction** | `@extractus/article-extractor` — extracts clean article content from URLs (like Readability) |
| **HTML sanitization** | `dompurify` + `jsdom` (server-side) — sanitize fetched HTML before storing |
| **Background polling** | Vercel Cron Jobs — scheduled API route that polls feeds for new articles |

### Packages

```bash
npm install rss-parser @extractus/article-extractor dompurify jsdom
npm install -D @types/dompurify @types/jsdom
```

### Feed Fetching Architecture

1. **On feed add:** Server action validates URL, discovers feed URL, fetches initial articles, stores in database
2. **Background polling:** Vercel Cron triggers `/api/cron/fetch-feeds` every 15 minutes
3. **Smart scheduling:** feeds are grouped by last-fetch time; only feeds not fetched in the last 15 minutes are polled
4. **Shared feeds:** If multiple users follow the same feed URL, the feed is fetched once and articles are duplicated per user (each user gets their own read/bookmark state)
5. **Error handling:** Track consecutive fetch errors per feed; after 5 consecutive failures, reduce polling frequency; notify user of persistent errors
6. **SSRF prevention:** Validate feed URLs — reject private IP ranges (10.x, 172.16-31.x, 192.168.x, 127.x, ::1), file:// protocol, and other internal addresses
7. **Timeout:** 10-second timeout on all fetch requests; 5MB content size limit

### Vercel Cron Configuration

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/fetch-feeds",
      "schedule": "*/15 * * * *"
    }
  ]
}
```

---

## Payments: Stripe

| Feature | Implementation |
|---------|---------------|
| **Checkout** | Stripe Checkout (hosted) — we never touch card data |
| **Customer Portal** | Stripe Customer Portal for plan changes, cancellation, invoices |
| **Webhooks** | `/api/webhooks/stripe` — process `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted` |
| **Pricing** | Two products: Plus ($3/mo or $30/yr), Pro ($5/mo or $48/yr) |

### Packages

```bash
npm install stripe
```

### Webhook Flow

1. User completes Stripe Checkout
2. Stripe sends `checkout.session.completed` webhook to `/api/webhooks/stripe`
3. Server verifies webhook signature with Stripe secret
4. Server updates `profiles.subscription_tier` and `profiles.stripe_customer_id` in Supabase
5. User's features unlock immediately on next page load

---

## Hosting: Vercel

| Feature | Detail |
|---------|--------|
| **Platform** | Vercel (Hobby tier to start, Pro at $20/mo when needed) |
| **Deployment** | Git push to main triggers automatic deployment |
| **Serverless Functions** | API routes run as Vercel serverless functions (Node.js 20) |
| **Edge Middleware** | Auth session refresh runs at the edge for low latency |
| **Cron Jobs** | Vercel Cron for RSS feed polling (Pro plan required for < 1 day intervals) |
| **Analytics** | Vercel Web Analytics (privacy-friendly, no cookies) — only if user consents |
| **CDN** | Automatic edge caching for static assets and SSG pages |
| **Domain** | Custom domain `feedvault.app` via Vercel |
| **SSL** | Automatic HTTPS via Vercel — no configuration needed |

---

## UI Libraries

| Library | Package | Purpose |
|---------|---------|---------|
| **Icons** | `lucide-react` | Outline icon library — consistent stroke weight, tree-shakeable |
| **Animations** | `framer-motion` | Page transitions, mount animations, layout animations in client components |
| **Class Merging** | `clsx` | Conditional className composition |
| **Fonts** | `next/font/google` | Self-hosted Google Fonts — Source Serif 4 (reading) + Inter (UI) |
| **Toasts** | `sonner` | Lightweight toast notification library — works with server actions |
| **Date Formatting** | `date-fns` | Lightweight date utility — relative dates ("3 hours ago"), formatting |

### Packages

```bash
npm install lucide-react framer-motion clsx sonner date-fns
```

---

## Validation: Zod

All API inputs, form data, and external data (RSS feeds, imported files) are validated at the boundary using Zod schemas.

```bash
npm install zod @hookform/resolvers
```

### Example Schemas

```ts
// src/lib/schemas/feed.ts
import { z } from "zod";

export const addFeedSchema = z.object({
  url: z.string().url("Please enter a valid URL").max(2048),
  folder: z.string().max(100).optional(),
});

export const importOpmlSchema = z.object({
  content: z.string().min(1, "OPML file is empty").max(5_000_000, "File too large"),
});

// src/lib/schemas/bookmark.ts
export const addBookmarkSchema = z.object({
  url: z.string().url("Please enter a valid URL").max(2048),
  title: z.string().min(1).max(500).optional(),
  collectionId: z.string().uuid().optional(),
});

// src/lib/schemas/auth.ts
export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});
```

---

## Security Implementation

Per `skills/security.md` requirements:

| Measure | Implementation |
|---------|---------------|
| **HTTPS** | Enforced by Vercel — all HTTP redirected to HTTPS |
| **Security headers** | Configured in `next.config.ts`: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy |
| **CORS** | Restricted to `feedvault.app` in production |
| **CSRF** | Next.js Server Actions have built-in CSRF protection; SameSite=Lax on cookies |
| **Rate limiting** | Upstash Redis (`@upstash/ratelimit`) on auth endpoints (5 attempts/minute) and API routes (60 requests/minute) |
| **Input validation** | Zod schemas on every API route and server action |
| **XSS prevention** | React auto-escaping + DOMPurify for rendered article HTML |
| **SQL injection** | Supabase parameterized queries; no raw SQL concatenation |
| **Secrets** | All sensitive keys server-only (no `NEXT_PUBLIC_` prefix for secrets); `.env.local` in `.gitignore` |
| **Auth tokens** | httpOnly cookies via `@supabase/ssr` — never in localStorage |
| **Dependency audit** | `npm audit` before deployment |

### Rate Limiting Packages

```bash
npm install @upstash/ratelimit @upstash/redis
```

---

## Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Linting — Next.js default config + strict rules |
| **Prettier** | Code formatting (via ESLint integration or standalone) |
| **TypeScript** | Type checking — `npx tsc --noEmit` |
| **Turbopack** | Next.js dev server bundler (enabled via `--turbopack` flag) |

---

## Environment Variables

```env
# .env.local (never committed)

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PLUS_PRICE_ID=price_...
STRIPE_PRO_PRICE_ID=price_...

# Upstash Redis (rate limiting)
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxxx

# App
NEXT_PUBLIC_APP_URL=https://feedvault.app
CRON_SECRET=xxxxx  # Vercel cron job authentication
```

```env
# .env.example (committed — placeholder values)

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_PLUS_PRICE_ID=price_xxx
STRIPE_PRO_PRICE_ID=price_xxx

UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token

NEXT_PUBLIC_APP_URL=http://localhost:3000
CRON_SECRET=your_cron_secret
```

---

## Complete Package List

```json
{
  "dependencies": {
    "@extractus/article-extractor": "^8.x",
    "@hookform/resolvers": "^3.x",
    "@supabase/ssr": "^0.5.x",
    "@supabase/supabase-js": "^2.x",
    "@tanstack/react-query": "^5.x",
    "@upstash/ratelimit": "^2.x",
    "@upstash/redis": "^1.x",
    "clsx": "^2.x",
    "date-fns": "^4.x",
    "dompurify": "^3.x",
    "framer-motion": "^11.x",
    "jsdom": "^25.x",
    "lucide-react": "^0.450.x",
    "next": "^15.x",
    "react": "^19.x",
    "react-dom": "^19.x",
    "react-hook-form": "^7.x",
    "rss-parser": "^3.x",
    "sonner": "^1.x",
    "stripe": "^17.x",
    "zod": "^3.x",
    "zustand": "^5.x"
  },
  "devDependencies": {
    "@types/dompurify": "^3.x",
    "@types/jsdom": "^21.x",
    "@types/node": "^22.x",
    "@types/react": "^19.x",
    "@types/react-dom": "^19.x",
    "eslint": "^9.x",
    "eslint-config-next": "^15.x",
    "tailwindcss": "^4.x",
    "typescript": "^5.x"
  }
}
```
