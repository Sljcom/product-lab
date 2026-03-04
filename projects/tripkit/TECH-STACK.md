# Tech Stack: TripKit

## Platform
- **Type:** Web App (PWA, no SSR needed for MVP — trip pages are behind auth, not public/SEO)
- **Skills File:** `skills/react.md`
- **Why not Next.js?** Trip content is private and behind authentication — there's nothing to index with SEO. A React + Vite PWA is simpler, faster to build, and better for offline-first architecture. If we add public trip sharing or a marketing landing page later, we can add a Next.js marketing site separately.

## Frontend
- **Framework:** React 18 + Vite + TypeScript (strict mode)
- **Styling:** TailwindCSS + clsx
- **State Management:**
  - `useState` / `useReducer` for local component state
  - Zustand for global app state (current trip, user settings, offline queue)
  - TanStack Query for server state (trips, activities, votes, expenses — with offline caching)
- **Routing:** React Router v6 (client-side routing)
- **TypeScript:** `strict: true`, no `any`, no `unknown` without immediate type narrowing
- **PWA:** Workbox (service worker) for offline support, precaching, and background sync
- **Maps:** Leaflet + React Leaflet (free, no API key, uses OpenStreetMap tiles)
- **Offline Storage:** Dexie.js (IndexedDB wrapper) for local-first data
- **Forms:** React Hook Form + Zod for validation
- **Icons:** Lucide React (tree-shakeable, consistent design)
- **Date Handling:** date-fns (lightweight, immutable)
- **Drag & Drop:** @dnd-kit/core (accessible, performant)

## Backend
- **Database:** Supabase (PostgreSQL) — free tier: 500MB, 2 projects
  - Row Level Security (RLS) for trip access control
  - Real-time subscriptions for collaborative editing
  - Storage for trip photos (if added)
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Realtime:** Supabase Realtime (WebSocket-based subscriptions for live collaboration)
- **Edge Functions:** Supabase Edge Functions (for email parsing, notifications — if needed)
- **Payments:** Stripe (for Premium subscriptions — integrated when monetization is live)

## Infrastructure
- **Hosting:** Vercel (free tier: 100GB bandwidth, automatic deployments from GitHub)
- **CDN:** Vercel Edge Network (global CDN included)
- **Domain:** Custom domain on Vercel ($12/yr for domain)
- **Email (transactional):** Resend (free: 100 emails/day — for notifications)
- **Error Tracking:** Sentry free tier (optional, post-launch)

## Estimated Cost
- **Startup:** $0-20 (domain only)
- **Monthly (0-10K users):** $0-1 (everything on free tiers)
- **Monthly (10K+ users):** ~$65 (Vercel Pro $20 + Supabase Pro $25 + misc $20)
- **Max Investment:** $200 (well under $1,000 budget)

## Key Technical Decisions

### 1. Offline-First Architecture
- **Strategy:** Local-first with Dexie.js (IndexedDB), sync to Supabase when online
- **Why:** Offline access is our free-tier differentiator (competitors charge $40-60/yr for this). International travelers need it. PWA service workers handle caching and background sync.
- **Conflict resolution:** Last-write-wins for simple fields (trip name, activity details). For votes and expenses, operations are additive (no conflicts). For itinerary ordering, optimistic reorder with server reconciliation.

### 2. Shareable Links (Guest Access)
- **Strategy:** Each trip gets a unique ID + optional password. Anyone with the link can view. Editing requires a free account.
- **Why:** Zero-friction guest access is critical for adoption. The "share a link" UX pattern is proven (Google Docs, Figma, Canva).
- **Security:** Trip IDs are UUIDs (not guessable). Optional password protection for sensitive trips.

### 3. Real-Time Collaboration
- **Strategy:** Supabase Realtime subscriptions for trip data changes. TanStack Query cache invalidation on incoming changes.
- **Why:** Trip members need to see updates from others immediately. Supabase Realtime is free and handles WebSocket connections.
- **Limitations:** Not a CRDT-based system — simple last-write-wins. Acceptable for MVP (conflicts are rare in trip planning).

### 4. PWA Instead of Native App
- **Strategy:** React PWA with service worker, manifest.json, offline caching.
- **Why:** Zero-download friction (critical for group adoption), single codebase for desktop + mobile, installable on iOS/Android, offline-capable. Native apps can come later if needed.
- **Limitations:** iOS PWA has limited push notification support. Acceptable for MVP.

### 5. Map Integration
- **Strategy:** Leaflet with OpenStreetMap tiles (free, no API key). React Leaflet for React integration.
- **Why:** Google Maps API costs $7/1000 requests after free tier. OpenStreetMap is free forever. Leaflet is lightweight and well-supported.
- **Offline maps:** OpenStreetMap tiles can be cached by the service worker for recently viewed areas (not full country downloads).

## Rationale
This stack follows the mandatory rules from CLAUDE.md:
- Web app not needing SSR → React + Vite + TailwindCSS
- TypeScript strict mode, no `any`
- Supabase for database (free tier for MVP)
- Vercel for hosting
- clsx for complex className management
- Functional components only, co-located files
- Props interface directly above component, destructured in function signature

The offline-first approach with Dexie.js + Workbox + TanStack Query creates a robust PWA that works without internet — TripKit's core competitive advantage.
