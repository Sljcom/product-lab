# Tech Stack: MoodMap

## Platform Decision

**Web app (React + Vite + TypeScript)** — Not Next.js.

**Rationale:**
- MoodMap is a **personal productivity app behind auth** — no SEO value for the main app; no server-side rendering needed
- **Offline-first** architecture (IndexedDB + localStorage) requires heavy client-side JS — SSR adds complexity with no benefit
- Geolocation API is browser-native; no server-side location logic needed
- Leaflet.js map library works best client-side
- Public pages (Landing, Privacy) are static and can be included in the Vite SPA with client-only routing

---

## Frontend

| Technology | Choice | Reason |
|-----------|--------|--------|
| Framework | React 18 | Component model perfect for map + sidebar layout; ecosystem for Leaflet |
| Build tool | Vite 5 | Fast HMR; first-class TypeScript support |
| Language | TypeScript (strict) | No `any`, no `unknown`; strict: true in tsconfig |
| Styling | TailwindCSS v3 | Custom design tokens in tailwind.config; no default Tailwind blue |
| Class management | clsx | For conditional className logic on mood buttons and map states |
| Map | Leaflet.js + react-leaflet | Free, open-source; OpenStreetMap + CartoDB Positron tiles; no API key |
| Routing | React Router v6 | SPA routing; nested routes for settings/sub-pages |
| State (local) | useState + useReducer | Mood log entries, map filter state |
| State (global) | Zustand | Auth state, user preferences, Pro status |
| Server state | TanStack Query (React Query) | Supabase queries; caching; optimistic updates |
| Icons | Lucide React | Outline style, tree-shakeable |
| Animations | Framer Motion | Pin drop animations, bottom sheet springs, page transitions |
| Fonts | @fontsource/plus-jakarta-sans + @fontsource/inter | No CDN; bundled at build |
| Forms | React Hook Form + Zod | Type-safe form validation |

---

## Backend

| Technology | Choice | Reason |
|-----------|--------|--------|
| Database + Auth | Supabase (PostgreSQL) | Free tier; RLS for user data isolation; Auth built-in; Realtime if needed later |
| Storage | Supabase Storage | Not needed at MVP (no photo uploads); reserved for future |
| Functions | Supabase Edge Functions | For Stripe webhook handling in Pro tier |
| ORM | Supabase JS client | Direct Supabase queries with TypeScript types |

---

## Local Storage Strategy

MoodMap uses a **local-first** approach:
- **Guest users:** All data in IndexedDB (via idb library for promise-based API)
- **Logged-in free users:** Data in IndexedDB + optional Supabase sync toggle in Settings
- **Pro users:** Data synced to Supabase; IndexedDB as offline cache

Sync architecture:
1. Write to IndexedDB first (immediate, offline-safe)
2. If online + sync enabled: write to Supabase in background (fire-and-forget with retry)
3. On app load: reconcile local vs. cloud (last-write-wins by timestamp)

---

## Maps

- **Leaflet.js** with `react-leaflet` wrapper
- **Tiles:** CartoDB Positron (light, minimal map — free, no API key required)
  - URL: `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`
- **Geocoding** (for place names): Nominatim (free, OpenStreetMap-based)
  - Used for: reverse geocoding GPS coordinates → "Coffee Street, Brooklyn"
  - Rate limit: 1 request/second — cache results to avoid re-querying same location
- **Clustering:** leaflet.markercluster plugin

---

## Payments

- **Stripe** — test mode at MVP
- Stripe Checkout for subscription start
- Stripe Customer Portal for plan management / cancellation
- Supabase Edge Function for webhook handling (subscription.updated, subscription.deleted)

---

## Hosting & Infrastructure

| Service | Choice | Cost |
|---------|--------|------|
| Frontend hosting | Vercel | Free tier |
| Database + Auth | Supabase | Free tier (up to 500MB, 50K MAU) |
| Map tiles | CartoDB/OSM | Free (attribution required) |
| Geocoding | Nominatim | Free (attribution required) |
| Payments | Stripe | 2.9% + $0.30 per transaction |

**Total startup cost: $0**

---

## TypeScript Strictness

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true
  }
}
```

- **Never use `any`** — all API responses typed via Zod schemas or Supabase generated types
- **Never use `unknown`** without immediate type narrowing
- Supabase types generated via `supabase gen types typescript`

---

## Local Development Setup

1. `supabase init && supabase start` — local Supabase stack (Postgres + Auth + Storage)
2. `supabase db push` — apply migrations
3. `npm install && npm run dev` — Vite dev server at localhost:5173
4. No external services required — Nominatim is a public API; CartoDB tiles are public; Geolocation works in localhost with Chrome/Firefox
5. Stripe CLI for webhook testing (optional — only needed for Pro tier testing)
