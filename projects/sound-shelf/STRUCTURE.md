# SoundShelf — Project Architecture

## Directory Layout

```
projects/sound-shelf/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md           ← this file
└── app/
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tailwind.config.ts
    ├── .env.example
    ├── .env               ← generated from .env.example
    ├── .gitignore
    ├── index.html
    ├── public/
    │   ├── manifest.json  ← PWA manifest
    │   ├── favicon.svg
    │   └── icons/         ← PWA icons (192x192, 512x512)
    ├── supabase/
    │   ├── config.toml
    │   └── migrations/
    │       ├── 001_init.sql           ← users extension, profiles
    │       ├── 002_shelves.sql        ← shelves table + RLS
    │       ├── 003_plays.sql          ← shelf_plays tracking
    │       └── 004_subscriptions.sql  ← pro subscription status
    └── src/
        ├── main.tsx           ← app entry, font imports
        ├── App.tsx            ← router setup, providers, CookieConsent
        ├── index.css          ← Tailwind directives, CSS vars, keyframes
        │
        ├── lib/
        │   ├── supabase.ts    ← Supabase client (singleton)
        │   ├── audio.ts       ← AudioContext singleton, sound management
        │   ├── stripe.ts      ← Stripe.js initialization
        │   └── consent.ts     ← cookie consent storage helpers
        │
        ├── types/
        │   ├── shelf.ts       ← Shelf, ShelfSound, ShelfVisibility types
        │   ├── audio.ts       ← Sound, SoundCategory, ActiveSound types
        │   └── user.ts        ← UserProfile, Subscription types
        │
        ├── stores/
        │   ├── useMixerStore.ts      ← active sounds, volumes, play state
        │   ├── useAuthStore.ts       ← current user, Pro status
        │   └── usePreferencesStore.ts ← persisted prefs (localStorage)
        │
        ├── hooks/
        │   ├── useAudio.ts         ← Web Audio API mixer hook
        │   ├── useShelf.ts         ← shelf CRUD operations
        │   ├── useShelves.ts       ← community shelves query (TanStack Query)
        │   ├── useAuth.ts          ← auth state + sign in/up/out
        │   └── useSubscription.ts  ← Pro status, upgrade flow
        │
        ├── components/
        │   ├── ui/
        │   │   ├── Button.tsx         ← primary/secondary/destructive variants
        │   │   ├── Modal.tsx          ← framer-motion animated modal wrapper
        │   │   ├── Slider.tsx         ← custom volume range slider
        │   │   ├── Avatar.tsx         ← initials-based color avatar
        │   │   ├── Badge.tsx          ← Pro badge, play count, sound tags
        │   │   ├── Skeleton.tsx       ← loading skeleton blocks
        │   │   ├── Toast.tsx          ← success/error toast system
        │   │   └── CookieConsent.tsx  ← GDPR consent banner (equal Accept/Reject)
        │   │
        │   ├── illustrations/
        │   │   ├── SoundShelfLogo.tsx   ← Logo SVG component (wordmark + icon)
        │   │   ├── HeroMixer.tsx        ← Landing page hero illustration
        │   │   ├── EmptyShelves.tsx     ← Empty dashboard state
        │   │   ├── EmptyCommunity.tsx   ← Empty community feed state
        │   │   ├── NotFound.tsx         ← 404 page illustration
        │   │   └── OfflineMode.tsx      ← Offline mode indicator illustration
        │   │
        │   ├── layout/
        │   │   ├── AppShell.tsx        ← nav + player bar + main content
        │   │   ├── Navbar.tsx          ← top navigation, auth state, Pro badge
        │   │   ├── MiniPlayer.tsx      ← persistent bottom player bar (shows on all pages when playing)
        │   │   └── Footer.tsx          ← minimal footer (privacy link, etc.)
        │   │
        │   └── DevToolsPanel.tsx       ← dev-only floating toolbar (renders null in prod)
        │
        ├── features/
        │   ├── mixer/
        │   │   ├── MixerPage.tsx        ← main mixer layout (route: /mixer)
        │   │   ├── SoundGrid.tsx        ← grid of SoundCard components
        │   │   ├── SoundCard.tsx        ← individual sound card (play + volume)
        │   │   ├── WaveformBars.tsx     ← animated waveform indicator
        │   │   ├── SaveShelfModal.tsx   ← save shelf modal (name input + public toggle)
        │   │   └── SOUNDS.ts            ← static sound library data (12 free sounds)
        │   │
        │   ├── community/
        │   │   ├── ExplorePage.tsx      ← community feed layout (route: /explore)
        │   │   ├── ShelfCard.tsx        ← community shelf card component
        │   │   ├── ShelfDetailPage.tsx  ← individual shelf page (route: /shelf/[slug])
        │   │   └── SortControls.tsx     ← sort by: popular/newest/staff picks
        │   │
        │   ├── dashboard/
        │   │   ├── DashboardPage.tsx    ← user's saved shelves (route: /dashboard)
        │   │   ├── ShelfListItem.tsx    ← saved shelf list item with edit/delete
        │   │   └── EditShelfModal.tsx   ← rename/update visibility
        │   │
        │   ├── auth/
        │   │   ├── LoginPage.tsx        ← email + password login
        │   │   ├── SignupPage.tsx        ← email + password signup
        │   │   └── ProtectedRoute.tsx   ← auth guard wrapper
        │   │
        │   ├── upgrade/
        │   │   ├── UpgradePage.tsx      ← Pro plan comparison (route: /upgrade)
        │   │   ├── PlanCard.tsx         ← free vs pro comparison card
        │   │   └── StripeCheckout.tsx   ← Stripe Elements payment form
        │   │
        │   └── settings/
        │       ├── SettingsPage.tsx     ← account settings (route: /settings)
        │       ├── ExportDataButton.tsx ← download shelves as JSON
        │       └── DeleteAccountSection.tsx ← GDPR delete account
        │
        └── pages/
            ├── LandingPage.tsx          ← route: /
            └── NotFoundPage.tsx         ← route: *
```

---

## Database Schema

### Table: `profiles`
```sql
id          uuid    PK (FK → auth.users.id)
username    text    UNIQUE, NOT NULL
display_name text   nullable
created_at  timestamptz DEFAULT now()
```

### Table: `shelves`
```sql
id          uuid    PK DEFAULT gen_random_uuid()
user_id     uuid    FK → profiles.id, NOT NULL
name        text    NOT NULL (max 60 chars)
slug        text    UNIQUE (auto-generated from name + random suffix)
sounds      jsonb   NOT NULL  -- [{id: string, volume: number}]
visibility  text    CHECK IN ('public', 'private') DEFAULT 'public'
play_count  integer DEFAULT 0
created_at  timestamptz DEFAULT now()
updated_at  timestamptz DEFAULT now()
```

### Table: `shelf_plays`
```sql
id          uuid    PK DEFAULT gen_random_uuid()
shelf_id    uuid    FK → shelves.id ON DELETE CASCADE
played_at   timestamptz DEFAULT now()
-- no user_id: anonymous play tracking by shelf only
```

### Table: `subscriptions`
```sql
id                  uuid    PK DEFAULT gen_random_uuid()
user_id             uuid    FK → profiles.id UNIQUE
stripe_customer_id  text
stripe_subscription_id text
plan                text    CHECK IN ('free', 'pro', 'business') DEFAULT 'free'
status              text    CHECK IN ('active', 'canceled', 'past_due')
current_period_end  timestamptz
created_at          timestamptz DEFAULT now()
```

### RLS Policies
- `shelves`: SELECT public where visibility='public'; ALL for owner
- `profiles`: SELECT for authenticated users; UPDATE for own row only
- `subscriptions`: SELECT/UPDATE for own row only
- `shelf_plays`: INSERT for any user (anonymous play tracking)

---

## API Layer (Supabase Edge Functions)

| Function | Trigger | Purpose |
|----------|---------|---------|
| `stripe-webhook` | POST /functions/v1/stripe-webhook | Handle payment events → update subscriptions table |
| `create-checkout` | POST /functions/v1/create-checkout | Create Stripe checkout session |

All other data operations go directly through the Supabase JS client with RLS for authorization — no Express/API server needed.

---

## Environment Variables

```bash
# Supabase (local values from `supabase status` after `supabase start`)
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<from supabase status>

# Stripe (test mode keys)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...       # Edge Function only
STRIPE_WEBHOOK_SECRET=whsec_...     # Edge Function only

# App
VITE_APP_URL=http://localhost:5173
VITE_DEMO_MODE=false               # Set to true for no-Supabase dev

# Stripe Price IDs
VITE_STRIPE_PRO_MONTHLY_PRICE_ID=price_...
VITE_STRIPE_PRO_YEARLY_PRICE_ID=price_...
```

---

## Audio Sound Library Data Structure

```typescript
// src/features/mixer/SOUNDS.ts
interface Sound {
  id: string;           // 'rain', 'coffee-shop', etc.
  name: string;         // Display name
  category: SoundCategory; // 'nature' | 'urban' | 'noise' | 'lofi'
  icon: string;         // Lucide icon name
  accentColor: string;  // Category color (tailwind class)
  storageKey: string;   // Supabase storage path: 'sounds/rain.mp3'
  isPro: boolean;       // false for 12 free sounds
  defaultVolume: number; // 0.6 default
}

// 12 free sounds:
const FREE_SOUNDS: Sound[] = [
  { id: 'rain', name: 'Rain', category: 'nature', icon: 'CloudRain', ... },
  { id: 'thunderstorm', name: 'Thunderstorm', category: 'nature', ... },
  { id: 'ocean', name: 'Ocean Waves', category: 'nature', ... },
  { id: 'forest', name: 'Forest & Birds', category: 'nature', ... },
  { id: 'wind', name: 'Wind', category: 'nature', ... },
  { id: 'coffee-shop', name: 'Coffee Shop', category: 'urban', ... },
  { id: 'keyboard', name: 'Keyboard Typing', category: 'urban', ... },
  { id: 'traffic', name: 'Distant Traffic', category: 'urban', ... },
  { id: 'brown-noise', name: 'Brown Noise', category: 'noise', ... },
  { id: 'white-noise', name: 'White Noise', category: 'noise', ... },
  { id: 'fireplace', name: 'Fireplace', category: 'nature', ... },
  { id: 'lofi-piano', name: 'Lo-fi Piano', category: 'lofi', ... },
];
```

---

## Performance Targets

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 2s |
| Audio latency (first play) | < 500ms after click |
| Lighthouse Performance | > 85 |
| Bundle size (initial JS) | < 200KB gzipped |

Audio files fetched on demand (not preloaded). Loaded into AudioBuffer and looped. Subsequent plays use cached buffer.
