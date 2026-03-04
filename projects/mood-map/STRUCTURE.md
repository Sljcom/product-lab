# Project Structure: MoodMap

## Directory Layout (Actual — as built)

```
projects/mood-map/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md              <- this file
├── supabase/
│   ├── config.toml           — local Supabase dev config
│   └── migrations/
│       ├── 001_init.sql      — profiles + mood_entries tables + auto-create trigger
│       └── 002_rls.sql       — Row-Level Security: users see only their own data
└── app/
    ├── package.json
    ├── tsconfig.json         — references tsconfig.app.json + tsconfig.node.json
    ├── tsconfig.app.json     — strict: true, paths: @/* -> src/*
    ├── tsconfig.node.json
    ├── vite.config.ts        — React + TailwindCSS v4 plugins, @ alias
    ├── eslint.config.js
    ├── .env.example          — all env vars documented
    ├── .env                  — (gitignored) local dev defaults
    ├── .gitignore
    ├── index.html            — custom meta tags, favicon
    ├── public/
    │   ├── favicon.svg       — gradient pin logo
    │   └── vite.svg
    └── src/
        ├── main.tsx          — entry: StrictMode, BrowserRouter, QueryClientProvider, ToastProvider
        ├── App.tsx           — route definitions (React Router v7), AppShell with nav
        ├── index.css         — Tailwind v4 @theme: custom colors, fonts, radii, shadows, Leaflet overrides
        ├── App.css           — (unused, from scaffold)
        ├── assets/
        │   └── react.svg     — (unused, from scaffold)
        ├── components/       — shared, reusable components
        │   ├── Logo.tsx          — SVG gradient pin logo + wordmark
        │   ├── NavBar.tsx        — desktop sidebar + mobile bottom tab bar
        │   ├── CookieConsent.tsx — GDPR cookie consent (Accept All / Reject Non-Essential)
        │   ├── DevToolsPanel.tsx — dev-only floating toolbar (test users, Stripe cards, Supabase URLs)
        │   ├── MoodScale.tsx     — 5-button mood selector with custom SVG face icons
        │   └── Toast.tsx         — toast notification context + UI
        ├── features/
        │   ├── map/
        │   │   ├── MapView.tsx       — main map page: Leaflet map, FAB, time/mood filters, stats
        │   │   ├── MoodMap.tsx       — Leaflet MapContainer with CircleMarker pins + popups
        │   │   └── LogMoodSheet.tsx  — bottom sheet modal: mood scale, location, note, save
        │   ├── history/
        │   │   └── HistoryPage.tsx   — chronological log list + weekly summary cards
        │   ├── places/
        │   │   └── PlacesPage.tsx    — My Places: best/worst highlights + full place list
        │   └── settings/
        │       └── SettingsPage.tsx  — data export, cookie prefs, privacy link, delete all data
        ├── pages/
        │   ├── LandingPage.tsx   — public marketing: hero illustration + feature cards + CTA
        │   └── PrivacyPage.tsx   — full GDPR privacy policy
        ├── hooks/
        │   ├── useGeolocation.ts    — wraps navigator.geolocation with loading/error states
        │   └── useLocalEntries.ts   — IndexedDB CRUD: add, delete, getAll, refresh
        ├── lib/
        │   ├── supabase.ts          — Supabase client init (env vars)
        │   ├── db.ts                — IndexedDB schema via idb (entries store + createdAt index)
        │   └── moodUtils.ts         — mood helpers: formatMoodLevel, moodLevelToColor,
        │                               groupEntriesByPlace (~100m clustering), formatRelativeTime,
        │                               generateId
        ├── store/
        │   └── appStore.ts          — Zustand: user, tier, timeFilter, moodFilter, cookieConsent
        └── types/
            └── index.ts             — MoodEntry, Place, UserProfile, SubscriptionTier, MOOD_CONFIG
```

---

## Data Model

### MoodEntry (core entity)
```typescript
interface MoodEntry {
  id: string;             // UUID (crypto.randomUUID)
  userId: string | null;  // null for guest-mode entries
  moodLevel: 1 | 2 | 3 | 4 | 5;  // 1=VeryLow, 5=Excellent
  lat: number | null;     // GPS latitude (null if declined)
  lng: number | null;     // GPS longitude
  placeName: string | null; // user-typed location name
  note: string | null;    // max 100 chars
  createdAt: string;      // ISO 8601 timestamp
  syncedAt: string | null; // when synced to Supabase (null if local-only)
}
```

### Place (derived — computed at runtime from entries)
```typescript
interface Place {
  name: string;              // "Coffee Shop" or "37.7749, -122.4194"
  lat: number;               // centroid of cluster
  lng: number;
  entryCount: number;        // total logs at this place
  avgMoodLevel: number;      // 1-5 average
  entries: MoodEntry[];      // all entries within ~100m
}
```

### Supabase Tables

```sql
-- profiles (extends auth.users)
id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
email TEXT NOT NULL,
tier TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'pro')),
stripe_customer_id TEXT,
stripe_subscription_id TEXT,
created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
updated_at TIMESTAMPTZ NOT NULL DEFAULT now()

-- mood_entries
id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
mood_level SMALLINT NOT NULL CHECK (mood_level BETWEEN 1 AND 5),
lat DOUBLE PRECISION,
lng DOUBLE PRECISION,
place_name TEXT,
note TEXT CHECK (char_length(note) <= 100),
created_at TIMESTAMPTZ NOT NULL DEFAULT now()

-- RLS: user_id = auth.uid() for all operations (no public read)
```

---

## Phase 4 Gate Assessment

- [x] MVP delivers clear, tangible value users would pay for
- [x] Revenue model realistic
- [x] Defensible angle — first geo-tagged mood journal; privacy-first; no direct competitor
- [x] MVP scope achievable
- [x] Tech stack realistic
- [x] Safety checklist addressed

**GATE: PASSED**
