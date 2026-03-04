# TripKit

> A collaborative trip planning & itinerary builder where travel groups brainstorm, vote, plan day-by-day itineraries, track expenses, and access everything offline.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

### Phase 5 Features Implemented
- [x] Trip creation & management (CRUD, validation)
- [x] Shareable invite links (unique token per trip)
- [x] Day-by-day itinerary builder (activities with time, location, category)
- [x] Activity voting (propose, thumbs up/down, vote counts)
- [x] Map view (Leaflet + OpenStreetMap, color-coded markers by day)
- [x] Task assignment (create, assign, status tracking)
- [x] Offline access (Dexie.js IndexedDB, sync queue)
- [x] User auth (Supabase Auth, email/password)
- [x] Responsive PWA (mobile-first, bottom nav on mobile)
- [x] Expense tracking (add, categorize, settlement summary)
- [x] Privacy & GDPR (cookie consent, privacy policy, data export, delete account)
- [x] Database schema with full RLS policies

### Phase 6 Review Summary (Final)
- **Score: 7.5/10** — Strong foundation, critical integration fixes identified
- All 5 persona walkthroughs PASSED (Mia, David & Priya, Carlos, Linda, Raj)
- Security checklist: 14/16 items PASS, 2 PARTIAL (delete account, data export)
- All 7 empty states verified, all 7 error handling paths verified
- Responsive design: excellent (mobile-first, all breakpoints work)
- 6 critical bugs, 6 high-priority issues, 4 low-priority issues documented
- Key gaps: guest access route, map tab not visible, PWA icons, service worker
- See `REVIEW.md` for full assessment with deployment instructions

## Problem
Trip planning is currently scattered across 5+ tools: Google Docs for itineraries, WhatsApp for discussion, Google Maps for saved places, Splitwise for expenses, and email for booking confirmations. One person does all the planning while others freeload. Group trips are chaotic, and existing tools like Wanderlog and TripIt don't handle the collaborative decision-making aspect well.

## Solution
TripKit is a collaborative, offline-first trip planning PWA where groups brainstorm destinations, vote on activities, build day-by-day itineraries, track shared expenses, and access everything without internet. It's the group's shared brain for any trip — desktop for planning at home, mobile for on-the-go.

## Target Audience
Travel groups (friends, couples, families) planning trips together. 80% of millennials plan at least one group trip per year. The trip planning app market is $4.2B and growing at 13.8% CAGR.

## Key Differentiator
- **Group-first**: Voting on activities, collaborative editing, task assignment — not solo itinerary management
- **Offline-first**: Entire trip available offline (critical for international travel)
- **All-in-one**: Itinerary + expenses + packing list + photos in one place
- **Zero-friction**: Share a link, no download needed (PWA)

## Tech Stack
- **Frontend:** React 18 + Vite + TypeScript (strict) + TailwindCSS
- **State:** Zustand (app state) + TanStack Query (server state)
- **Offline:** Dexie.js (IndexedDB) + Service Worker
- **Maps:** Leaflet + React Leaflet + OpenStreetMap
- **Database:** Supabase (PostgreSQL with RLS)
- **Auth:** Supabase Auth (email/password)
- **Hosting:** Vercel
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## Quick Start

### Prerequisites
- Node.js 18+
- Supabase account (free tier)

### Setup
```bash
cd projects/tripkit/app
npm install
cp .env.example .env
```

### Environment Variables
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Setup
1. Create a Supabase project
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL editor
3. Enable Email/Password auth in Auth settings

### Run Locally
```bash
npm run dev
```

### Deploy to Vercel
1. Push to GitHub
2. Connect to Vercel
3. Set env vars in Vercel dashboard
4. Deploy (auto-detects Vite)

## Project Structure
See `STRUCTURE.md` for full architecture and directory layout.

## Documentation
| File | Contents |
|------|----------|
| `MARKET-ANALYSIS.md` | Competitors, market size, differentiation |
| `MONETIZATION.md` | Revenue model, projections, break-even |
| `PERSONAS.md` | 5 user personas with simulated journeys |
| `FEATURES.md` | MoSCoW feature list |
| `USER-FLOW.md` | 18-screen user journey |
| `TECH-STACK.md` | Technology choices and rationale |
| `STRUCTURE.md` | Project architecture |
| `REVIEW.md` | Phase 6 self-review, bugs fixed, next steps |
