# MoodMap

> Log how you feel right now, tagged to where you are — over weeks, your personal mood map reveals where you feel most alive, most stressed, and most at peace. Understand how your environment shapes your wellbeing.

## Status
- [x] Phase 2: Market Research — PASSED (2026-02-17)
- [x] Phase 3: Persona Testing — PASSED (2026-02-17)
- [x] Phase 4: Design & Features — PASSED (2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-17)
- [x] Phase 6: Review — COMPLETE (2026-02-17) — Score: 8.5/10 — SHIP IT

### Phase 5 Feature Checklist
**Must Have (MVP Core):**
- [x] Quick log panel (FAB + bottom sheet with mood scale)
- [x] 5-point mood scale with custom SVG face icons
- [x] Color-coded mood spectrum (warm red to teal)
- [x] GPS location capture via Geolocation API
- [x] Manual location input (fallback)
- [x] Quick note field (100 chars max)
- [x] Auto-timestamp
- [x] IndexedDB local storage (works offline)
- [x] Interactive Leaflet map with OpenStreetMap tiles
- [x] Mood pins on map with tooltips (mood, date, note, place)
- [x] Time filter (7d / 30d / 90d / All)
- [x] Mood filter (show only specific mood levels)
- [x] Top places / My Places list with avg mood
- [x] Best place / Worst place highlight cards
- [x] Log history (chronological list, delete entries)
- [x] Weekly summaries (avg mood, best day, top place)
- [x] Cookie consent banner (GDPR)
- [x] Privacy policy page (/privacy)
- [x] Data export (JSON download)
- [x] Delete all data (with confirmation phrase)
- [ ] Email/password signup (Supabase Auth) — auth UI not yet built
- [ ] Google OAuth — not yet built
- [x] Guest mode (fully functional without account)

**Infrastructure:**
- [x] Supabase migrations (profiles, mood_entries, RLS)
- [x] .env.example with all vars documented
- [x] .env with local defaults
- [x] DevToolsPanel mounted (dev-only)
- [x] Git repo initialized

## Problem
Mood journaling apps (Daylio, Bearable) are time-based — they tell you WHEN you felt a certain way, but never WHERE. There's no app that answers the question "do I always feel anxious at the office but calm at the park?" — a question many people have but can't easily answer. The combination of geo-tagging + mood visualization is entirely unexplored in consumer wellness.

## Solution
MoodMap is a geo-tagged mood journal that:
- Lets users log their current mood in under 10 seconds (5-tier emoji-free scale + optional note)
- Tags the entry to the user's current location (or a named place) using the browser Geolocation API
- Shows a personal mood map — color-coded pins on an interactive map showing mood history
- Reveals patterns: which places correlate with high/low moods over time
- Works offline-first with IndexedDB; optional Supabase cloud sync
- 100% privacy-controlled: location is stored locally by default, shared to cloud only if user opts in

## Target Audience
- Mental wellness enthusiasts doing self-tracking (Daylio, Bearable, Finch users)
- Therapists' patients doing between-session self-reflection exercises
- Digital nomads and remote workers who move between multiple locations
- People working from home, office, cafes — who suspect location affects productivity/mood
- Productivity-focused individuals interested in "environment design" for wellbeing

## Key Differentiator
- **Geo + mood = new category** — no competitor has this combination for consumer wellness
- **Local-first privacy** — location data stays on device by default; explicit opt-in for cloud sync
- **Pattern discovery** — the "aha moment" is seeing that you always feel bad at a specific location
- **Zero friction logging** — single tap on a 5-point scale; location is auto-captured; done in 5 seconds

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### Run locally (guest mode — no backend needed)

```bash
cd projects/mood-map/app
npm install
npm run dev
```

Open http://localhost:5173 in your browser. The app works fully in guest mode using IndexedDB for storage. No Supabase or Stripe keys required.

### With Supabase (for cloud sync + auth)

1. Install the [Supabase CLI](https://supabase.com/docs/guides/local-development)
2. Start local Supabase:
   ```bash
   cd projects/mood-map
   supabase start
   ```
3. Get your local keys:
   ```bash
   supabase status
   ```
4. Update `app/.env` with the `API URL` and `anon key` from the status output
5. Start the app:
   ```bash
   cd app
   npm run dev
   ```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | No | Supabase API URL (default: local instance) |
| `VITE_SUPABASE_ANON_KEY` | No | Supabase anonymous key |
| `VITE_APP_URL` | No | App URL (default: http://localhost:5173) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | No | Stripe test publishable key (for Pro tier) |

Note: All variables are optional for guest mode. The app is fully functional without any external services.

## Tech Stack
- React 19 + Vite 7 + TypeScript (strict mode)
- Tailwind CSS 4
- Leaflet + React-Leaflet (OpenStreetMap tiles)
- Zustand (state management)
- TanStack Query (server state, when auth is added)
- Framer Motion (animations)
- IndexedDB via `idb` (local storage)
- Supabase (auth + cloud sync — optional)
- Lucide React (icons)
- Plus Jakarta Sans + Inter (typography via @fontsource)
