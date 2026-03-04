# Project Structure: DreamLog

## Architecture

DreamLog is a React + Vite PWA with local-first data storage:
- **Client-side only for MVP** — no backend server needed
- **IndexedDB** for all user data (sleep logs, habits, settings)
- **Zustand** for runtime state management
- **Client-side statistics** for habit-sleep correlation analysis
- **Optional serverless functions** for Stripe payments (Pro upgrade)

### Data Flow
```
User Input (Morning Log) → Zustand State → IndexedDB (persist)
                                        → Statistics Engine (correlations)
                                        → UI Charts (Recharts)
                                        → Insight Generator (recommendations)
```

### Key Architecture Decisions
1. **Local-first, no backend** — Core privacy promise. All data in IndexedDB. No server calls for core functionality.
2. **PWA for distribution** — Installable from browser, works offline, no app store fees. Can add native wrapper later.
3. **Client-side correlation** — Pearson/Spearman correlation computed in-browser. No need to send data to a server.
4. **Zustand over Context** — Simpler API, better performance for frequent state updates (log form interactions).
5. **Vite over Next.js** — No SSR needed, lighter tooling, faster dev server, simpler PWA setup.

## Directory Layout

```
app/
├── public/
│   ├── favicon.svg                  # Moon/crescent favicon
│   ├── icon-192.png                 # PWA icon (192x192)
│   ├── icon-512.png                 # PWA icon (512x512)
│   └── apple-touch-icon.png         # iOS home screen icon
│
├── src/
│   ├── main.tsx                     # App entry point
│   ├── App.tsx                      # Root component with router
│   ├── vite-env.d.ts                # Vite type declarations
│   │
│   ├── pages/                       # Route-level page components
│   │   ├── DashboardPage.tsx        # Home — sleep chart + stats + quick log
│   │   ├── LogPage.tsx              # Morning sleep log form
│   │   ├── InsightsPage.tsx         # AI insights & correlations (Pro)
│   │   ├── HistoryPage.tsx          # Full entry history with search/filter
│   │   ├── SettingsPage.tsx         # App settings, data management
│   │   ├── OnboardingPage.tsx       # First-time setup flow
│   │   ├── UpgradePage.tsx          # Pro upgrade / payment
│   │   └── PrivacyPage.tsx          # Privacy policy
│   │
│   ├── components/                  # Shared components
│   │   ├── ui/                      # Generic UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Slider.tsx           # Quality/stress sliders
│   │   │   ├── Toggle.tsx           # Habit on/off toggles
│   │   │   ├── Counter.tsx          # Caffeine cups, wake-ups, etc.
│   │   │   ├── TimePicker.tsx       # Bedtime/wake time selector
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── Toast.tsx
│   │   ├── layout/
│   │   │   ├── AppShell.tsx         # Main layout (nav + content)
│   │   │   ├── BottomNav.tsx        # Mobile bottom navigation bar
│   │   │   └── PageHeader.tsx       # Page title + back button
│   │   ├── log/
│   │   │   ├── SleepQualityInput.tsx  # Slider with face icons
│   │   │   ├── SleepTimesInput.tsx    # Bedtime + wake time pickers
│   │   │   ├── HabitGrid.tsx          # Grid of habit toggles/sliders
│   │   │   ├── HabitCard.tsx          # Individual habit input card
│   │   │   └── NotesInput.tsx         # Optional free-text notes
│   │   ├── charts/
│   │   │   ├── SleepQualityChart.tsx  # Area chart — sleep quality over time
│   │   │   ├── CorrelationBars.tsx    # Horizontal bars for habit correlations
│   │   │   ├── WeeklySummaryCard.tsx  # Week-at-a-glance summary
│   │   │   └── StreakCounter.tsx      # Logging streak display
│   │   ├── insights/
│   │   │   ├── InsightCard.tsx        # Single insight display
│   │   │   ├── InsightList.tsx        # List of all insights
│   │   │   ├── ProgressIndicator.tsx  # "Day X of 14" progress bar
│   │   │   └── LockedInsight.tsx      # Blurred teaser for free users
│   │   ├── illustrations/           # SVG illustration components
│   │   │   ├── Logo.tsx             # DreamLog logo/wordmark
│   │   │   ├── NightSky.tsx         # Empty state / onboarding backdrop
│   │   │   ├── MoonPhases.tsx       # Insight progress illustration
│   │   │   ├── Sunrise.tsx          # Good sleep celebration
│   │   │   └── Sparkles.tsx         # Insight reveal animation
│   │   └── gdpr/
│   │       └── CookieConsent.tsx    # Minimal — only if analytics added
│   │
│   ├── lib/                         # Utilities and core logic
│   │   ├── db/
│   │   │   ├── index.ts             # IndexedDB initialization (idb)
│   │   │   ├── sleep-logs.ts        # CRUD for sleep log entries
│   │   │   ├── habits.ts            # CRUD for habit definitions
│   │   │   └── settings.ts          # User settings storage
│   │   ├── analysis/
│   │   │   ├── correlation.ts       # Pearson/Spearman correlation functions
│   │   │   ├── insights.ts          # Generate insights from correlation data
│   │   │   ├── weekly-summary.ts    # Compute weekly summary stats
│   │   │   └── sleep-score.ts       # Calculate composite sleep score
│   │   ├── stripe/
│   │   │   └── checkout.ts          # Stripe checkout session (client-side)
│   │   └── utils/
│   │       ├── cn.ts                # clsx + tailwind-merge helper
│   │       ├── dates.ts             # Date formatting (date-fns wrappers)
│   │       └── export.ts            # Data export (CSV/JSON generation)
│   │
│   ├── stores/                      # Zustand stores
│   │   ├── useAppStore.ts           # App state: theme, onboarding complete, pro status
│   │   ├── useLogStore.ts           # Current log form state
│   │   └── useInsightStore.ts       # Cached insights and correlation results
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── sleep-log.ts             # SleepLog, SleepEntry interfaces
│   │   ├── habit.ts                 # Habit, HabitCategory, HabitEntry types
│   │   ├── insight.ts               # Insight, Correlation, WeeklySummary types
│   │   └── settings.ts              # UserSettings interface
│   │
│   └── styles/
│       └── globals.css              # Tailwind directives + custom properties (theme colors)
│
├── index.html                       # Vite entry HTML
├── vite.config.ts                   # Vite config with PWA plugin
├── tailwind.config.ts               # Tailwind theme extensions (DreamLog colors, fonts)
├── tsconfig.json                    # TypeScript strict config
├── package.json
└── README.md                        # Setup + run instructions
```

## Data Schema (IndexedDB)

### Object Stores

**sleepLogs**
```typescript
interface SleepLog {
  id: string;              // UUID
  date: string;            // ISO date (YYYY-MM-DD) — one entry per day
  sleepQuality: number;    // 1-10
  bedtime: string;         // ISO time (HH:mm)
  wakeTime: string;        // ISO time (HH:mm)
  wakeUps: number;         // 0-5+
  restedness: number;      // 1-10
  habits: HabitEntry[];    // Array of habit values for this day
  notes: string;           // Optional free text
  createdAt: string;       // ISO datetime
  updatedAt: string;       // ISO datetime
}
```

**habits**
```typescript
interface Habit {
  id: string;              // UUID
  name: string;            // Display name ("Caffeine", "Exercise")
  icon: string;            // Lucide icon name
  type: 'toggle' | 'counter' | 'slider' | 'time';
  min?: number;            // For counter/slider
  max?: number;            // For counter/slider
  unit?: string;           // "cups", "drinks", "hours", etc.
  isDefault: boolean;      // Built-in or user-created
  sortOrder: number;       // Display order
  createdAt: string;
}
```

**settings**
```typescript
interface UserSettings {
  theme: 'dark' | 'light' | 'system';
  reminderTime: string;    // HH:mm
  reminderEnabled: boolean;
  onboardingComplete: boolean;
  proStatus: 'free' | 'monthly' | 'annual' | 'lifetime';
  proActivatedAt?: string;
  dataRetentionDays: number; // Free: 14, Pro: unlimited (-1)
}
```

### Indexes
- `sleepLogs` indexed by `date` (unique, primary query key)
- `habits` indexed by `sortOrder`
