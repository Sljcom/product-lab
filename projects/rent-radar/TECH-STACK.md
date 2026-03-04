# Tech Stack: RentRadar

## Platform Decision

**Next.js (App Router + TypeScript)**

**Rationale:**
RentRadar is fundamentally an SEO-dependent product. The entire value flywheel is:
1. Users search Google for "[city/address] landlord reviews"
2. They find RentRadar property pages
3. They read reviews → become users → write reviews

This requires:
- **Server-side rendering** for property pages, search results, and landing pages
- **Static generation** for city landing pages ("/chicago") and SEO meta tags
- **Dynamic OG images** for shareable review links
- **Structured data (JSON-LD)** for rich Google results (Review schema)

A React SPA (Vite) would be invisible to search engines for this critical content. Next.js App Router is the mandatory choice.

---

## Full Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | Next.js 15 (App Router) | SSR/SSG/ISR for SEO, TypeScript strict mode |
| Language | TypeScript 5 (strict: true) | Type safety, no `any`, no `unknown` |
| Styling | TailwindCSS 4 | Utility-first, custom theme extensions |
| Class management | `clsx` | Complex conditional className handling |
| Icons | `lucide-react` | Stroke-based, tree-shakeable, consistent |
| Animations | `framer-motion` | Page transitions, review card mount stagger |
| Fonts | `next/font/google` (DM Sans + Inter) | No CDN, zero layout shift |
| Database | Supabase (PostgreSQL) | Free tier, RLS, realtime, Storage |
| Auth | Supabase Auth | Email + magic link, no extra service needed |
| Storage | Supabase Storage | Photo uploads, lease document processing |
| State (server) | TanStack Query v5 | Reviews, search results, property data |
| State (local) | React useState + Context | Form state, UI state, auth context |
| Validation | Zod | Runtime validation at API boundaries, form data |
| Forms | React Hook Form + Zod | Type-safe, performant form handling |
| Map | Leaflet + `react-leaflet` | Free, open-source, no API key required |
| Address search | Mapbox Geocoding API | Free tier (50K requests/mo) or Nominatim fallback |
| Email | Resend | Transactional emails (review moderation, notifications) |
| Payments | Stripe | Pro subscriptions (renter + landlord tiers) |
| Hosting | Vercel | Next.js native, Edge Network, free tier |
| CI/CD | GitHub Actions + Vercel | Auto-deploy on push |
| Local services | Supabase CLI (`supabase start`) | Full local Supabase stack via Docker |

---

## Why NOT React (Vite)?

| Concern | Next.js | React SPA |
|---------|---------|-----------|
| Google indexing of property pages | Full server-side HTML | Crawler sees empty div |
| City landing pages | Static generation | Not viable |
| OG images for sharing | `next/og` built in | Complex workaround |
| Review schema (JSON-LD) | Easy in page metadata | Fragile JS injection |
| Time to First Byte (TTFB) | Fast (SSR/edge) | Slow (JS parse + render) |

SEO is RentRadar's primary growth channel. There is no valid reason to choose Vite.

---

## Database: Supabase (PostgreSQL)

### Schema Overview

**Core tables:**
```
properties
  id, address_line1, city, state, zip, country
  lat, lng, landlord_id (FK), created_at

landlords
  id, name, company_name, verified (bool), claimed_at

reviews
  id, property_id (FK), user_id (FK)
  overall_rating, maintenance_rating, communication_rating
  deposit_rating, condition_rating
  review_text, tenancy_start, tenancy_end, is_current
  is_verified (bool), moderation_status, published_at, created_at

review_photos
  id, review_id (FK), storage_path, created_at

landlord_responses
  id, review_id (FK), landlord_id (FK), response_text, created_at

users (extends auth.users)
  id (UUID, FK to auth.users)
  account_type (renter | landlord)
  created_at

saved_properties
  user_id, property_id, created_at
```

### RLS Policies
- `reviews`: SELECT public; INSERT auth.uid() = user_id; UPDATE/DELETE restricted
- `users`: SELECT/UPDATE self only
- `review_photos`: SELECT public; INSERT auth.uid() = owning review's user_id
- `landlord_responses`: SELECT public; INSERT/UPDATE landlord_id = authenticated landlord
- `saved_properties`: All operations restricted to auth.uid() = user_id

### Supabase Storage Buckets
- `review-photos` — public read, authenticated write; max 10MB per file, images only
- `verification-docs` — private; write once (deleted after processing); lease documents

---

## Address Search / Geocoding

**Primary:** Mapbox Geocoding API
- Free tier: 50,000 requests/month
- Used for: address autocomplete, lat/lng lookup, display maps

**Fallback (DEMO_MODE):** Nominatim (OpenStreetMap)
- Fully free, no API key
- Lower rate limits (1 req/sec) — fine for MVP/demo
- Used when `DEMO_MODE=true` or no Mapbox key provided

**Map rendering:** Leaflet + react-leaflet
- 100% free and open source
- No API key required
- Loads tiles from OpenStreetMap (free)

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

**Rules:**
- Never use `any` — define proper interfaces
- Never use `unknown` without immediate type narrowing
- Zod schemas at all API boundaries
- Supabase types generated from schema (`supabase gen types typescript`)

---

## API Design

**All API routes under `/app/api/`**

| Route | Method | Description |
|-------|--------|-------------|
| `/api/properties/search` | GET | Search by address, ZIP, landlord name |
| `/api/properties/[id]` | GET | Property details + stats |
| `/api/reviews` | POST | Submit a new review |
| `/api/reviews/[id]` | GET | Single review |
| `/api/reviews/[id]/verify` | POST | Trigger lease verification |
| `/api/reviews/[id]/flag` | POST | Flag review for moderation |
| `/api/landlords/[id]/respond` | POST | Landlord response to review |
| `/api/landlords/claim` | POST | Initiate property claim |
| `/api/account/export` | GET | Data export (JSON) |
| `/api/account` | DELETE | Delete account |
| `/api/webhooks/stripe` | POST | Stripe webhook handler |

**Rate limiting:** Edge middleware (`middleware.ts`) — 10 requests/minute per IP for write endpoints (review submission, claims, responses)

---

## Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
DEMO_MODE=true

# Supabase (local: from `supabase status`)
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<from supabase status>
SUPABASE_SERVICE_ROLE_KEY=<from supabase status>

# Mapbox (optional — falls back to Nominatim if not set)
NEXT_PUBLIC_MAPBOX_TOKEN=

# Stripe (test keys — user must supply)
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# Email (user must supply — mock mode if not set)
RESEND_API_KEY=

# Security
JWT_SECRET=<generated: openssl rand -hex 32>
CRON_SECRET=<generated: openssl rand -hex 32>
```

---

## Local Development Setup

```bash
# 1. Start local Supabase stack
supabase start
# Copy credentials from `supabase status` into .env.local

# 2. Apply migrations
supabase db push

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev
# → http://localhost:3000
```

### DEMO_MODE
When `DEMO_MODE=true`:
- Address search returns hardcoded sample addresses (no Mapbox key needed)
- Email sending is logged to console (no Resend key needed)
- Stripe redirects to a mock success page
- Full app flow is testable with zero external accounts

---

## Deployment

**Vercel (recommended):**
1. Connect GitHub repo to Vercel
2. Set production environment variables in Vercel dashboard
3. Auto-deploys on push to `main`
4. Run `supabase db push` after production Supabase project is created

**Estimated Vercel costs:** Free tier (Hobby) covers MVP traffic easily; Pro ($20/mo) if >100K requests/mo.

---

## Decision Log

| Decision | Choice | Rejected Alternative | Reason |
|----------|--------|---------------------|--------|
| Framework | Next.js | React Vite | SEO is existential for this product |
| Map | Leaflet | Google Maps | Google Maps costs $7/1K requests; Leaflet is free |
| Address search | Mapbox | Google Places | Mapbox free tier 50K/mo is sufficient |
| Auth | Supabase Auth | Clerk | Supabase Auth is included in Supabase — no extra service |
| Email | Resend | SendGrid | Resend has better DX and generous free tier (3K/mo) |
| Icons | lucide-react | Heroicons | Lucide is the project standard |
