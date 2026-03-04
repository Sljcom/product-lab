# Project Structure: NudgeHabit

## Directory Layout

```
projects/nudgehabit/app/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts                  # React + TailwindCSS v4 Vite plugin + @ path alias
├── eslint.config.js
├── .env.example                    # Environment variable template
├── .gitignore
│
├── public/
│   ├── favicon.svg                 # Sprout emoji favicon
│   ├── manifest.json               # PWA manifest
│   ├── sw.js                       # Service worker (offline support)
│   ├── robots.txt
│   └── icons/
│       ├── icon-192.svg            # PWA icon 192x192
│       └── icon-512.svg            # PWA icon 512x512
│
└── src/
    ├── main.tsx                    # App entry point
    ├── App.tsx                     # Root component + router setup
    ├── vite-env.d.ts              # Vite type declarations
    │
    ├── components/                 # Shared/reusable components
    │   ├── Layout.tsx              # App shell: header + bottom nav + main content
    │   ├── BottomNav.tsx           # Bottom navigation bar (Today | Garden | History | Settings)
    │   ├── ConsistencyScore.tsx    # Circular score display (used on dashboard + habit detail)
    │   ├── HabitCard.tsx           # Single habit display (emoji + name + tap to complete)
    │   ├── CookieConsent.tsx       # GDPR cookie consent banner
    │   ├── ProBadge.tsx            # "Pro" upgrade prompt / badge
    │   ├── Modal.tsx               # Generic modal wrapper
    │   ├── Button.tsx              # Shared button component
    │   └── EmptyState.tsx          # Empty state placeholder (no habits, no data)
    │
    ├── pages/                      # Route-level page components
    │   ├── Landing.tsx             # Public landing page (/)
    │   ├── Onboarding.tsx          # Onboarding flow (/onboarding)
    │   ├── Dashboard.tsx           # Today view (/dashboard) — main app screen
    │   ├── Garden.tsx              # Full garden view (/garden)
    │   ├── History.tsx             # Calendar + history (/history)
    │   ├── Analytics.tsx           # Pro analytics (/analytics)
    │   ├── Settings.tsx            # Settings page (/settings)
    │   ├── Upgrade.tsx             # Pro upgrade / pricing (/upgrade)
    │   ├── Auth.tsx                # Login / Sign up (/auth)
    │   ├── Privacy.tsx             # Privacy policy (/privacy)
    │   └── Terms.tsx               # Terms of service (/terms)
    │
    ├── features/                   # Feature-specific components (co-located)
    │   ├── habits/
    │   │   ├── HabitList.tsx        # List of today's habits with completion state
    │   │   ├── HabitForm.tsx        # Add/edit habit form (name, emoji, schedule)
    │   │   ├── SchedulePicker.tsx   # Schedule type selector (daily/specific/x-per-week)
    │   │   ├── EmojiPicker.tsx      # Simple emoji picker for habit icons
    │   │   └── GraceDayPicker.tsx   # Grace day selection UI
    │   │
    │   ├── garden/
    │   │   ├── GardenScene.tsx      # Main garden canvas/SVG scene
    │   │   ├── Plant.tsx            # Individual plant component (growth stages)
    │   │   ├── GardenShare.tsx      # Share garden screenshot generation
    │   │   └── plants.ts           # Plant definitions (stages, SVG paths, colors)
    │   │
    │   ├── analytics/
    │   │   ├── ConsistencyChart.tsx # Line chart: consistency over time
    │   │   ├── BestDayChart.tsx     # Bar chart: best day of week
    │   │   └── HabitBreakdown.tsx   # Table: per-habit statistics
    │   │
    │   └── onboarding/
    │       ├── StepScore.tsx        # Onboarding step: consistency score explanation
    │       ├── StepGraceDays.tsx    # Onboarding step: grace days explanation
    │       ├── StepGarden.tsx       # Onboarding step: garden explanation
    │       └── HabitSuggestions.tsx  # Pre-populated habit suggestions
    │
    ├── stores/                     # Zustand state stores
    │   ├── habitStore.ts           # Habits CRUD, entries, grace days
    │   ├── settingsStore.ts        # User settings, theme, ADHD mode
    │   └── authStore.ts            # Auth state, subscription status
    │
    ├── lib/                        # Utility functions and helpers
    │   ├── consistency.ts          # Consistency score calculation logic
    │   ├── schedule.ts             # Schedule checking (is habit due today?)
    │   ├── dates.ts                # Date formatting and manipulation helpers
    │   ├── db.ts                   # IndexedDB setup and operations (via idb)
    │   ├── supabase.ts             # Supabase client initialization
    │   ├── stripe.ts               # Stripe checkout session creation
    │   ├── sync.ts                 # Cloud sync logic (local ↔ Supabase)
    │   └── constants.ts            # App constants (MAX_FREE_HABITS, GRACE_DAY_LIMIT, etc.)
    │
    ├── hooks/                      # Custom React hooks
    │   ├── useHabits.ts            # Hook for habit operations (wraps habitStore)
    │   ├── useConsistency.ts       # Hook for consistency score computation
    │   ├── useGraceDays.ts         # Hook for grace day management
    │   ├── useAuth.ts              # Hook for auth state and operations
    │   └── useTheme.ts             # Hook for theme management (light/dark/system)
    │
    ├── types/                      # TypeScript type definitions
    │   ├── habit.ts                # Habit, HabitEntry, HabitSchedule types
    │   ├── garden.ts               # Plant, GrowthStage, GardenTheme types
    │   └── settings.ts             # UserSettings, SubscriptionPlan types
    │
    └── styles/
        └── index.css               # Tailwind directives + custom CSS variables (garden colors, etc.)
```

## Architecture Decisions

### 1. Local-First, Cloud-Optional

All data stored in IndexedDB by default. Supabase sync is opt-in (Pro feature, requires account).

```
User action → Zustand store → IndexedDB (persist)
                             → Supabase (if Pro + logged in)
```

### 2. Zustand for State Management

Three stores, each with a clear responsibility:
- `habitStore` — habits, entries, grace days, mood entries. The core domain.
- `settingsStore` — UI preferences, ADHD mode, theme, onboarding state.
- `authStore` — authentication, subscription status, Pro feature gating.

Zustand stores persist to IndexedDB via a custom middleware (not localStorage, because IndexedDB supports larger datasets and binary data).

### 3. Feature-Based Co-Location

Feature-specific components live next to each other in `features/`. Shared components in `components/`. This follows the CLAUDE.md convention: "Co-locate everything: keep component files next to what they belong to. Shared things get their own folder."

### 4. No Server-Side Code

NudgeHabit is a fully client-side SPA. No API routes, no server functions. All backend operations go through:
- Supabase SDK (direct database access with RLS)
- Stripe Checkout (redirect to hosted checkout page)

This keeps the architecture simple and hosting costs at $0 (static files on Vercel).

### 5. PWA Strategy

- `vite-plugin-pwa` generates the service worker and manifest
- Cache strategy: app shell (HTML, CSS, JS) cached with stale-while-revalidate
- IndexedDB data is always local (no service worker caching needed for data)
- Offline support: app works fully offline, syncs when connection returns (Pro)

## Key Technical Patterns

### Consistency Score Algorithm

```
Input: habitId, date range (last 30 days)
1. Get all scheduled days for this habit in the range (based on schedule type)
2. Subtract grace days from scheduled days
3. Count completed entries on remaining scheduled days
4. Score = (completed / adjustedScheduled) × 100
```

### Grace Day Limits

- Maximum 4 grace days per rolling 30-day period
- Grace days can be set retroactively up to 3 days back
- Grace days apply globally (all habits on that day are excluded from calculation)

### Pro Feature Gating

```typescript
// Simple boolean check from authStore
const isPro = useAuthStore(state => state.isPro);

// In components:
if (!isPro && habits.length >= MAX_FREE_HABITS) {
  // Show upgrade prompt
}
```

### Garden Growth Mapping

```
Consistency 0-20%   → Seed
Consistency 21-40%  → Sprout
Consistency 41-60%  → Sapling
Consistency 61-80%  → Growing
Consistency 81-100% → Blooming
```

Each plant type has 5 SVG stages. The garden scene renders all active habit plants at their current growth stage.
