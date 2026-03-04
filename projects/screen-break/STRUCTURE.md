# ScreenBreak — Project Structure (Actual Implementation)

## Directory Layout

```
projects/screen-break/
├── README.md                         # Project overview, setup, status
├── MARKET-ANALYSIS.md                # Competitors, market size, differentiation
├── MONETIZATION.md                   # Revenue plan, costs, projections
├── PERSONAS.md                       # User personas and simulated journeys
├── FEATURES.md                       # MoSCoW feature list
├── USER-FLOW.md                      # User journey and screen descriptions
├── DESIGN.md                         # Visual design: colors, fonts, icons, layout
├── TECH-STACK.md                     # Technology choices and architecture
├── STRUCTURE.md                      # This file
└── app/                              # Extension source code
    ├── public/
    │   └── icons/                    # Extension icons (generated PNGs)
    │       ├── icon-16.png
    │       ├── icon-32.png
    │       ├── icon-48.png
    │       └── icon-128.png
    ├── src/
    │   ├── popup/                    # Extension popup app (400x500px)
    │   │   ├── main.tsx              # Popup entry point
    │   │   ├── index.html            # Popup HTML
    │   │   ├── Popup.tsx             # Root popup component (tab switching, first-run)
    │   │   ├── views/
    │   │   │   ├── DailyView.tsx     # Today's stats: total time, chart, sites, breaks
    │   │   │   ├── FocusView.tsx     # Focus mode setup (duration, blocked sites) + active timer
    │   │   │   ├── ExerciseView.tsx  # Break exercise card with stick figure SVG
    │   │   │   ├── SettingsView.tsx  # Quick settings: theme, break interval, data
    │   │   │   └── WelcomeView.tsx   # First-run welcome with browser sprout SVG
    │   │   └── components/
    │   │       ├── StatCard.tsx       # Large stat number display with optional trend
    │   │       ├── CategoryChart.tsx  # SVG donut chart of time by category
    │   │       ├── SiteList.tsx       # Top 5 sites with colored progress bars
    │   │       └── NavTabs.tsx        # Bottom navigation (Today, Focus, Break, Settings)
    │   │
    │   ├── options/                   # Options page (full tab, desktop layout)
    │   │   ├── main.tsx              # Options entry point
    │   │   ├── index.html            # Options HTML
    │   │   ├── Options.tsx           # Root options component with nav
    │   │   └── pages/
    │   │       ├── DashboardPage.tsx  # Weekly: summary cards, bar chart, category bars
    │   │       ├── SettingsPage.tsx   # Full settings: theme, breaks, retention, export, delete
    │   │       └── PrivacyPage.tsx    # Privacy policy with permissions explanation
    │   │
    │   ├── background/               # Service worker (MV3)
    │   │   ├── index.ts              # Entry: starts tracking, handles alarms + messages
    │   │   ├── tracker.ts            # Tab time tracking (onActivated, onUpdated, onFocusChanged)
    │   │   ├── breaks.ts             # Break alarm scheduling and notification
    │   │   └── focus.ts              # Focus session start/end, URL blocking, badge
    │   │
    │   ├── content/                   # Focus mode blocked page
    │   │   ├── focus-blocked.html    # HTML entry for blocked page
    │   │   ├── focus-blocked.tsx     # React blocked page: timer ring, override input
    │   │   └── focus-interstitial.ts # Stub (kept for reference, not in manifest)
    │   │
    │   ├── shared/                    # Shared between all entry points
    │   │   ├── types.ts              # All TypeScript interfaces
    │   │   ├── categories.ts         # 150+ domain-to-category mappings + classification
    │   │   ├── constants.ts          # Default settings, exercises, category colors/labels
    │   │   └── storage-api.ts        # Typed chrome.storage.local wrapper
    │   │
    │   ├── components/               # Shared UI components
    │   │   └── illustrations/
    │   │       ├── Logo.tsx           # ScreenBreak logo: rounded square + crack + leaf
    │   │       └── EmptyStateIllustration.tsx  # Clock face with empty chart frame
    │   │
    │   ├── hooks/
    │   │   ├── useStorage.ts         # Generic chrome.storage.local hook with change listener
    │   │   ├── useDailyStats.ts      # Today's DailyData with auto-refresh on storage change
    │   │   ├── useTheme.ts           # Light/dark/system theme with media query listener
    │   │   └── useFocusMode.ts       # Focus state + countdown via chrome.runtime.sendMessage
    │   │
    │   ├── index.css                 # Tailwind @theme: custom colors, fonts, dark mode
    │   └── fonts.d.ts                # TypeScript declarations for @fontsource imports
    │
    ├── manifest.json                 # Chrome MV3 manifest
    ├── vite.config.ts                # Vite + React + TailwindCSS + CRXJS
    ├── tsconfig.json                 # References app + node configs
    ├── tsconfig.app.json             # strict: true, noUncheckedIndexedAccess, etc.
    ├── tsconfig.node.json            # Node config for vite.config.ts
    ├── package.json
    ├── generate-icons.mjs            # Script to generate PNG icons
    ├── .env.example                  # VITE_DEMO_MODE, VITE_STRIPE_PUBLISHABLE_KEY
    ├── .env                          # Local env (gitignored)
    └── .gitignore
```

## Architecture Overview

### Entry Points

The extension has 4 entry points, all handled by CRXJS:

1. **Popup** (`src/popup/main.tsx`) — React app in 400x500px popup window
2. **Options** (`src/options/main.tsx`) — React app in full browser tab
3. **Background** (`src/background/index.ts`) — MV3 service worker (no DOM)
4. **Focus Blocked** (`src/content/focus-blocked.tsx`) — Full-page React interstitial for blocked sites

### Communication Pattern

- **Popup/Options → Background:** `chrome.runtime.sendMessage` (focus mode start/stop)
- **Background → Storage:** `chrome.storage.local` (all state)
- **Popup/Options ← Storage:** `chrome.storage.onChanged` listener (real-time updates)
- **Background → Blocked Page:** `chrome.tabs.update` redirect (on blocked site navigation)

### Data Flow

```
User browses → chrome.tabs.onActivated → background/tracker.ts → chrome.storage.local
                                                                        ↓
Popup opens → hooks/useDailyStats → reads storage → renders DailyView
                                                                        ↓
Options opens → getWeekData() → reads storage → renders DashboardPage
```

### Key Design Decisions

1. **No external dependencies for tracking** — pure chrome.* APIs
2. **30-second flush interval** — balances accuracy with storage write frequency
3. **Message passing for focus mode** — popup sends messages to background; avoids cross-context imports
4. **@fontsource for fonts** — bundled with extension, zero network requests
5. **Custom SVG charts** — no Recharts needed for the MVP (donut chart + bar chart in pure SVG)
6. **chrome.storage.local IS the state** — no Zustand/Redux needed; hooks read directly from storage
7. **CRXJS for build** — handles MV3 manifest, multi-entry, HMR for development
