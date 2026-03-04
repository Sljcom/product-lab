# Project Structure: RentRadar

## Repository Layout

```
projects/rent-radar/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md               ← this file
├── REVIEW.md                  (Phase 6)
│
├── supabase/
│   ├── config.toml
│   └── migrations/
│       ├── 001_initial_schema.sql
│       ├── 002_rls_policies.sql
│       ├── 003_storage_buckets.sql
│       └── 004_seed_demo_data.sql
│
└── app/                       ← Next.js application
    ├── package.json
    ├── tsconfig.json
    ├── next.config.ts
    ├── tailwind.config.ts
    ├── .env.example
    ├── .env.local             (gitignored)
    ├── .gitignore
    │
    ├── public/
    │   ├── favicon.ico
    │   └── og-default.png     (default OG image)
    │
    └── src/
        ├── app/               (Next.js App Router)
        │   ├── layout.tsx         ← root layout (fonts, providers, DevToolsPanel)
        │   ├── page.tsx           ← landing page (/)
        │   ├── not-found.tsx      ← 404 page
        │   ├── error.tsx          ← error boundary
        │   │
        │   ├── search/
        │   │   └── page.tsx       ← /search?q=... results page
        │   │
        │   ├── property/
        │   │   └── [id]/
        │   │       ├── page.tsx   ← /property/[id] — individual property page
        │   │       └── opengraph-image.tsx  ← dynamic OG image
        │   │
        │   ├── review/
        │   │   └── new/
        │   │       └── page.tsx   ← /review/new?property=... — multi-step review form
        │   │
        │   ├── landlord/
        │   │   └── [id]/
        │   │       └── page.tsx   ← /landlord/[id] — landlord profile page
        │   │
        │   ├── dashboard/
        │   │   └── page.tsx       ← /dashboard — user's reviews, saved properties
        │   │
        │   ├── account/
        │   │   └── page.tsx       ← /account — settings, GDPR controls
        │   │
        │   ├── auth/
        │   │   ├── login/
        │   │   │   └── page.tsx   ← /auth/login
        │   │   ├── signup/
        │   │   │   └── page.tsx   ← /auth/signup
        │   │   └── callback/
        │   │       └── route.ts   ← /auth/callback (Supabase OAuth/magic link callback)
        │   │
        │   ├── privacy/
        │   │   └── page.tsx       ← /privacy — privacy policy
        │   │
        │   ├── [city]/
        │   │   └── page.tsx       ← /chicago, /nyc etc — SEO city pages (Could Have)
        │   │
        │   └── api/
        │       ├── properties/
        │       │   ├── search/
        │       │   │   └── route.ts
        │       │   └── [id]/
        │       │       └── route.ts
        │       ├── reviews/
        │       │   ├── route.ts           ← POST new review
        │       │   └── [id]/
        │       │       ├── route.ts       ← GET review
        │       │       ├── verify/
        │       │       │   └── route.ts   ← POST lease verification
        │       │       └── flag/
        │       │           └── route.ts   ← POST flag review
        │       ├── landlords/
        │       │   ├── claim/
        │       │   │   └── route.ts
        │       │   └── [id]/
        │       │       └── respond/
        │       │           └── route.ts
        │       ├── account/
        │       │   ├── export/
        │       │   │   └── route.ts       ← GET data export
        │       │   └── route.ts           ← DELETE account
        │       └── webhooks/
        │           └── stripe/
        │               └── route.ts
        │
        ├── components/
        │   ├── DevToolsPanel.tsx          ← dev-only floating toolbar
        │   ├── CookieConsent.tsx          ← GDPR cookie consent banner
        │   │
        │   ├── layout/
        │   │   ├── NavBar.tsx
        │   │   ├── Footer.tsx
        │   │   └── PageContainer.tsx
        │   │
        │   ├── search/
        │   │   ├── SearchBar.tsx          ← main address/landlord search input
        │   │   ├── SearchResults.tsx      ← results list
        │   │   └── SearchResultsSkeleton.tsx
        │   │
        │   ├── property/
        │   │   ├── PropertyCard.tsx       ← search result card
        │   │   ├── PropertyCardSkeleton.tsx
        │   │   ├── PropertyHeader.tsx     ← address + aggregate stats
        │   │   ├── PropertyStats.tsx      ← maintenance/deposit/communication scores
        │   │   ├── PropertyMap.tsx        ← Leaflet map embed
        │   │   └── SavePropertyButton.tsx
        │   │
        │   ├── reviews/
        │   │   ├── ReviewCard.tsx         ← single review display
        │   │   ├── ReviewCardSkeleton.tsx
        │   │   ├── ReviewList.tsx         ← ordered list of ReviewCards
        │   │   ├── ReviewForm/
        │   │   │   ├── ReviewForm.tsx     ← multi-step wrapper
        │   │   │   ├── Step1Property.tsx  ← address confirmation + dates
        │   │   │   ├── Step2Ratings.tsx   ← star rating inputs
        │   │   │   ├── Step3Text.tsx      ← text + photo upload
        │   │   │   ├── Step4Verify.tsx    ← lease upload (optional)
        │   │   │   └── ReviewFormStepper.tsx
        │   │   ├── StarRating.tsx         ← reusable star rating display/input
        │   │   ├── VerifiedBadge.tsx      ← "Verified Tenant" badge
        │   │   └── PhotoUpload.tsx        ← image upload with preview
        │   │
        │   ├── landlord/
        │   │   ├── LandlordCard.tsx
        │   │   ├── LandlordResponse.tsx   ← response display below review
        │   │   └── ResponseForm.tsx       ← landlord response input
        │   │
        │   ├── ui/
        │   │   ├── Button.tsx
        │   │   ├── Input.tsx
        │   │   ├── Textarea.tsx
        │   │   ├── Select.tsx
        │   │   ├── Badge.tsx
        │   │   ├── Card.tsx
        │   │   ├── Modal.tsx
        │   │   ├── Toast.tsx
        │   │   ├── Skeleton.tsx           ← shimmer skeleton base
        │   │   └── Tooltip.tsx
        │   │
        │   └── illustrations/
        │       ├── Logo.tsx               ← full wordmark SVG
        │       ├── LogoMark.tsx           ← icon-only SVG (favicon context)
        │       ├── HeroIllustration.tsx
        │       ├── EmptySearch.tsx
        │       ├── EmptyDashboard.tsx
        │       ├── ReviewSubmitted.tsx
        │       ├── VerificationComplete.tsx
        │       ├── NotFound.tsx           ← 404 illustration
        │       └── ErrorState.tsx
        │
        ├── hooks/
        │   ├── useAuth.ts                 ← auth state, sign in/out helpers
        │   ├── useSearch.ts               ← search query + debounce
        │   ├── useProperty.ts             ← TanStack Query: fetch property + reviews
        │   ├── useReviews.ts              ← TanStack Query: reviews list
        │   ├── useSavedProperties.ts      ← saved properties list + toggle
        │   └── useAddressAutocomplete.ts  ← Mapbox/Nominatim autocomplete
        │
        ├── lib/
        │   ├── supabase/
        │   │   ├── client.ts              ← createBrowserClient
        │   │   ├── server.ts              ← createServerClient (for Server Components)
        │   │   └── middleware.ts          ← session refresh in Next.js middleware
        │   ├── stripe.ts                  ← Stripe client setup
        │   ├── resend.ts                  ← email client setup
        │   ├── geocoding.ts               ← Mapbox/Nominatim wrapper
        │   ├── demo-data.ts               ← mock data for DEMO_MODE
        │   ├── rate-limit.ts              ← edge rate limiting utilities
        │   └── utils.ts                   ← shared utilities (cn, formatDate, etc.)
        │
        ├── types/
        │   ├── database.ts                ← Supabase generated types (supabase gen types)
        │   ├── api.ts                     ← API request/response types
        │   └── app.ts                     ← application-level types (Property, Review, etc.)
        │
        └── middleware.ts                  ← Next.js middleware (auth guard + rate limiting)
```

---

## Key Architectural Decisions

### Server Components vs Client Components

**Default to Server Components.** Only add `"use client"` when:
- Using React hooks (useState, useEffect, etc.)
- Using browser APIs (localStorage, window, camera)
- Using event listeners
- Using TanStack Query (client-side data fetching)

**Server Components (no "use client"):**
- `app/page.tsx` — landing page (static + ISR)
- `app/property/[id]/page.tsx` — property page (SSR for SEO)
- `app/search/page.tsx` — search results page (SSR)
- All layout components

**Client Components ("use client"):**
- `SearchBar.tsx` — needs controlled input + autocomplete
- `ReviewForm/*.tsx` — multi-step form with state
- `StarRating.tsx` — interactive input
- `PropertyMap.tsx` — Leaflet requires browser DOM
- `CookieConsent.tsx` — needs localStorage + useState
- `DevToolsPanel.tsx` — dev-only, needs browser APIs

### Data Fetching Strategy

| Page | Strategy | Cache |
|------|----------|-------|
| Landing page | Static (ISR, revalidate: 3600) | 1 hour |
| Property page | SSR + TanStack Query for reviews | Dynamic SSR + client cache |
| Search results | SSR (no cache — queries vary) | No cache |
| Dashboard | Client-side (auth required) | TanStack Query |
| Landlord profile | SSR | Dynamic SSR |

### Review Moderation Flow

```
User submits review
  → stored in DB with moderation_status: 'pending'
  → NOT shown publicly
  → Admin receives email notification (Resend)
  → Admin visits /admin (MVP: basic password-protected route)
  → Approves review → moderation_status: 'approved' → published_at set
  → User receives email notification
  → Review appears on property page
```

**MVP moderation:** Manual, admin reviews via simple table. No automated AI moderation in scope.

### Lease Verification Flow

```
User uploads lease document (Supabase Storage: 'verification-docs' bucket)
  → Stored privately, path recorded in review record
  → Background job (or on-demand): extract address + dates from document
    → MVP: Manually reviewed by admin (same moderation queue)
    → Post-MVP: OCR extraction (Tesseract or similar)
  → Document DELETED from storage after review
  → review.is_verified set to true
  → User's review gets "Verified Tenant" badge
```

**Privacy guarantee:** Document is deleted after processing. Only address and date range extracted. No name, no signature, no financial data stored.

---

## Supabase Migrations Plan

```
001_initial_schema.sql
  - Create users, properties, landlords, reviews, review_photos,
    landlord_responses, saved_properties tables
  - Set up foreign keys, indexes on frequently-queried columns
    (reviews.property_id, reviews.moderation_status, properties.city)

002_rls_policies.sql
  - Enable RLS on all tables
  - Define policies: public SELECT on published reviews/properties,
    auth-only INSERT on reviews, user-only UPDATE/DELETE

003_storage_buckets.sql
  - Create review-photos bucket (public read)
  - Create verification-docs bucket (private, authenticated write)
  - Storage policies: owner can insert, public can read review-photos

004_seed_demo_data.sql
  - 5 demo properties (3 cities: Chicago, Austin, Seattle)
  - 15 demo reviews (mix of ratings, some verified)
  - 2 demo landlord accounts with responses
  - Loads only when DEMO_MODE=true or via `supabase db seed`
```

---

## Component Design Patterns

### Props Interface Convention
```tsx
// Always directly above the component
interface ReviewCardProps {
  review: Review;
  showPropertyAddress?: boolean;
  onFlag?: (reviewId: string) => void;
}

function ReviewCard({ review, showPropertyAddress = false, onFlag }: ReviewCardProps) {
  // ...
}
```

### API Route Pattern
```ts
// app/api/reviews/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/server';

const ReviewSchema = z.object({
  propertyId: z.string().uuid(),
  overallRating: z.number().min(1).max(5).int(),
  // ...
});

export async function POST(request: NextRequest) {
  // 1. Rate limit check
  // 2. Auth check (must be logged in)
  // 3. Zod parse + validate
  // 4. Supabase insert
  // 5. Return typed response
}
```

### Page Metadata Pattern
```tsx
// app/property/[id]/page.tsx
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const property = await fetchProperty(params.id);
  return {
    title: `${property.address} — RentRadar Reviews`,
    description: `Read ${property.reviewCount} verified tenant reviews for ${property.address}`,
    openGraph: { /* ... */ }
  };
}
```

---

## File Naming Conventions

- **Components:** PascalCase (`ReviewCard.tsx`, `PropertyHeader.tsx`)
- **Hooks:** camelCase with `use` prefix (`useProperty.ts`, `useAuth.ts`)
- **Utilities/lib:** camelCase (`geocoding.ts`, `rate-limit.ts`)
- **API routes:** always `route.ts` (Next.js App Router convention)
- **Types:** camelCase, single file per domain (`database.ts`, `api.ts`, `app.ts`)
- **Migrations:** `NNN_descriptive_name.sql` (zero-padded 3-digit prefix)

---

## Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| LCP (landing page) | < 2.0s | ISR + static hero, lazy-load illustration |
| LCP (property page) | < 2.5s | SSR, skeleton for reviews |
| CLS | < 0.1 | Reserve space for skeletons, font preload via next/font |
| Time to first review visible | < 1.5s | SSR renders first 5 reviews server-side |
| Search autocomplete latency | < 200ms | Debounce 250ms + Mapbox edge CDN |
| Lighthouse score (mobile) | > 85 | Mobile-first CSS, no layout thrash |
