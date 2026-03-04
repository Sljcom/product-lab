# Project Structure: ScrollGuard

## Directory Layout

```
projects/scrollguard/app/
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.cjs
├── .gitignore
│
├── public/
│   └── icons/
│       ├── icon-16.png
│       ├── icon-32.png
│       ├── icon-48.png
│       └── icon-128.png
│
├── src/
│   ├── manifest.ts                     # Manifest V3 config (used by @crxjs/vite-plugin)
│   │
│   ├── background/
│   │   ├── index.ts                    # Service worker entry point
│   │   ├── tracker.ts                  # Tab tracking logic (onActivated, onUpdated, onFocusChanged)
│   │   ├── categorizer.ts             # Domain → category mapping engine
│   │   ├── domain-map.ts              # Built-in mapping of 200+ domains to categories
│   │   ├── budget-monitor.ts          # Budget threshold checking and nudge triggering
│   │   ├── storage.ts                 # chrome.storage.local read/write helpers
│   │   ├── idle-handler.ts            # Idle detection (pause tracking when AFK)
│   │   └── data-cleanup.ts            # Periodic cleanup of old data (alarms-based)
│   │
│   ├── content/
│   │   ├── index.ts                    # Content script entry point
│   │   ├── nudge-banner.ts            # Creates and renders the nudge banner
│   │   └── nudge-styles.ts            # Inline styles for nudge banner (Shadow DOM)
│   │
│   ├── popup/
│   │   ├── index.html                  # Popup HTML entry
│   │   ├── main.tsx                    # Popup React entry
│   │   ├── App.tsx                     # Popup root component
│   │   ├── popup.css                   # Popup-specific TailwindCSS entry
│   │   └── components/
│   │       ├── QuickStats.tsx          # Today's time breakdown summary
│   │       ├── CategoryBar.tsx         # Individual category bar with budget indicator
│   │       ├── CurrentSite.tsx         # Shows current tab's domain and category
│   │       └── PopupFooter.tsx         # Open Dashboard + Pause Tracking buttons
│   │
│   ├── dashboard/
│   │   ├── index.html                  # Dashboard HTML entry
│   │   ├── main.tsx                    # Dashboard React entry
│   │   ├── App.tsx                     # Dashboard root component
│   │   ├── dashboard.css              # Dashboard-specific TailwindCSS entry
│   │   ├── views/
│   │   │   ├── TodayView.tsx          # Daily view with pie chart, bars, timeline, top sites
│   │   │   ├── WeeklyView.tsx         # Weekly summary with stacked bars, averages, highlights
│   │   │   ├── BudgetsView.tsx        # Budget editor — set/edit/remove category budgets
│   │   │   └── SettingsView.tsx       # Full settings page (tracking, categories, data, about)
│   │   ├── components/
│   │   │   ├── Navigation.tsx         # Tab bar navigation (Today / This Week / Budgets / Settings)
│   │   │   ├── ContentDietPie.tsx     # Pie chart showing content category breakdown
│   │   │   ├── CategoryBarChart.tsx   # Horizontal bar chart of time per category
│   │   │   ├── TimelineChart.tsx      # Hourly timeline (Gantt-style) of categories
│   │   │   ├── TopSitesList.tsx       # Top visited sites list with domain, category, time
│   │   │   ├── WeeklyStackedBar.tsx   # Stacked bar chart for 7-day overview
│   │   │   ├── WeekComparison.tsx     # Week-over-week comparison metrics
│   │   │   ├── WeeklyHighlights.tsx   # Best day, worst day, biggest improvement
│   │   │   ├── BudgetSlider.tsx       # Single budget slider for a category
│   │   │   ├── BudgetProgress.tsx     # Budget progress bar with color coding
│   │   │   ├── StreakCounter.tsx      # Consecutive days within budget
│   │   │   ├── DatePicker.tsx         # Navigate between days/weeks
│   │   │   ├── DomainCategoryEditor.tsx # Override domain → category mappings
│   │   │   ├── DataManagement.tsx     # Export data, clear data, retention info
│   │   │   └── ProUpgradeCard.tsx     # Pro upgrade CTA with feature comparison
│   │   └── layouts/
│   │       └── DashboardLayout.tsx    # Main dashboard layout wrapper with nav
│   │
│   ├── onboarding/
│   │   ├── index.html                 # Onboarding page HTML entry
│   │   ├── main.tsx                   # Onboarding React entry
│   │   ├── App.tsx                    # Onboarding root component
│   │   ├── onboarding.css            # Onboarding TailwindCSS entry
│   │   └── steps/
│   │       ├── WelcomeStep.tsx        # Step 1: Welcome message + value prop
│   │       ├── PrivacyStep.tsx        # Step 2: Privacy promise + explanation
│   │       ├── BudgetSetupStep.tsx    # Step 3: Optional initial budget configuration
│   │       └── ReadyStep.tsx          # Step 4: All set confirmation
│   │
│   ├── shared/
│   │   ├── types/
│   │   │   ├── index.ts               # Re-export all types
│   │   │   ├── storage.ts             # Storage data types (DailySummary, TrackingState, etc.)
│   │   │   ├── categories.ts          # ContentCategory type, category metadata (colors, icons)
│   │   │   └── messages.ts            # Message types for background ↔ popup/dashboard communication
│   │   ├── hooks/
│   │   │   ├── useStorageData.ts      # Hook to read/subscribe to chrome.storage data
│   │   │   ├── useDailySummary.ts     # Hook to get today's (or a specific date's) summary
│   │   │   ├── useWeeklySummary.ts    # Hook to aggregate weekly data
│   │   │   ├── useBudgets.ts          # Hook to get/set budget configurations
│   │   │   ├── useSettings.ts         # Hook to get/set user settings
│   │   │   └── useCurrentSite.ts      # Hook to get current tab's domain/category
│   │   ├── utils/
│   │   │   ├── time.ts                # Time formatting (minutes → "1h 23m", etc.)
│   │   │   ├── domain.ts              # Domain extraction from URLs, normalization
│   │   │   ├── categories.ts          # Category utility functions, color mapping
│   │   │   ├── storage-keys.ts        # Storage key constants and builders
│   │   │   └── percentage.ts          # Percentage and budget math helpers
│   │   └── constants/
│   │       ├── categories.ts          # Category definitions with labels, colors, icons
│   │       └── defaults.ts            # Default settings, default budgets, etc.
│   │
│   └── assets/
│       └── logo.svg                   # ScrollGuard logo/icon (SVG source)
│
└── dist/                              # Build output (gitignored)
    ├── manifest.json
    ├── background.js
    ├── content.js
    ├── popup/
    ├── dashboard/
    ├── onboarding/
    └── icons/
```

---

## Architecture Layers

### Layer 1: Background (Service Worker)
**Location:** `src/background/`

The always-running brain of the extension. Handles:
- **Tab tracking** (`tracker.ts`): Listens to `chrome.tabs` events and records which domain is active
- **Categorization** (`categorizer.ts` + `domain-map.ts`): Maps domains to content categories using the built-in 200+ domain list plus user overrides
- **Budget monitoring** (`budget-monitor.ts`): Checks category time against budgets, triggers nudges via content scripts
- **Storage I/O** (`storage.ts`): All chrome.storage.local reads/writes go through typed helper functions
- **Idle detection** (`idle-handler.ts`): Uses `chrome.idle` API to pause tracking when user is inactive
- **Data cleanup** (`data-cleanup.ts`): Periodic alarm-based task to purge data older than retention window

**Key constraint:** Service workers are ephemeral in MV3. No persistent in-memory state. Everything reads from and writes to `chrome.storage.local`.

### Layer 2: Content Scripts
**Location:** `src/content/`

Minimal scripts injected into web pages only when needed (budget threshold crossed). Responsibilities:
- Create a Shadow DOM container to isolate styles
- Render the nudge banner inside the shadow root
- Handle dismiss click → send message to background → remove banner
- Self-cleanup after timeout or navigation

**Key constraint:** No React, no TailwindCSS. Vanilla TypeScript with inline styles to minimize footprint and avoid style conflicts with host pages.

### Layer 3: Popup UI
**Location:** `src/popup/`

Small React app (400x500px popup window). Shows at-a-glance stats when the user clicks the extension icon. Reads from chrome.storage and displays:
- Category breakdown bars
- Budget progress indicators
- Current site info
- Quick actions (Open Dashboard, Pause Tracking)

### Layer 4: Dashboard UI
**Location:** `src/dashboard/`

Full-page React app that opens as a Chrome extension page. The main user interface with:
- **TodayView**: Pie chart, bar chart, timeline, top sites
- **WeeklyView**: Stacked bars, week-over-week comparison, highlights
- **BudgetsView**: Budget configuration with sliders
- **SettingsView**: Tracking, categories, data management, about

Uses tab-based navigation (no router — just React state).

### Layer 5: Onboarding
**Location:** `src/onboarding/`

Multi-step welcome flow that opens on first install. Steps through value proposition, privacy explanation, optional budget setup, and completion.

### Layer 6: Shared Code
**Location:** `src/shared/`

Code shared between popup, dashboard, and onboarding:
- **Types**: TypeScript interfaces and type definitions
- **Hooks**: React hooks wrapping chrome.storage access patterns
- **Utils**: Pure utility functions (formatting, domain parsing, math)
- **Constants**: Category definitions, default values, storage keys

---

## Data Flow

### Tab Tracking Flow
```
chrome.tabs.onActivated / onUpdated
    → tracker.ts: extract domain from URL
    → categorizer.ts: map domain to category
    → storage.ts: update active session data
    → budget-monitor.ts: check if budget threshold crossed
    → (if threshold crossed) chrome.scripting.executeScript → content script → nudge banner
```

### Popup Data Flow
```
User clicks extension icon
    → popup/App.tsx mounts
    → useStorageData() reads chrome.storage.local
    → QuickStats renders today's breakdown
    → CategoryBar shows budget progress
    → CurrentSite shows active tab info
```

### Dashboard Data Flow
```
User opens dashboard
    → dashboard/App.tsx mounts
    → useDailySummary() / useWeeklySummary() reads storage
    → Charts render from aggregated data
    → Budget/settings changes write back to storage
    → Background service worker picks up new settings via storage.onChanged
```

---

## Communication Patterns

### Background ↔ Popup/Dashboard
Communication via `chrome.storage.onChanged` listener:
- Popup/Dashboard subscribe to storage changes
- Background writes tracking data to storage
- UI updates reactively when storage changes

### Background → Content Script
Communication via `chrome.scripting.executeScript` and `chrome.tabs.sendMessage`:
- Background detects budget threshold crossed
- Sends message to content script in the active tab
- Content script renders/updates nudge banner

### Content Script → Background
Communication via `chrome.runtime.sendMessage`:
- Content script sends "nudge dismissed" message
- Background records dismissal timestamp for cooldown logic

---

## Component Patterns

### Props Convention
All components follow the project-standard props pattern:
```tsx
interface ContentDietPieProps {
  categories: Record<ContentCategory, number>;
  totalMinutes: number;
}

function ContentDietPie({ categories, totalMinutes }: ContentDietPieProps) {
  // ...
}
```

### Hook Convention
Custom hooks wrap chrome.storage access:
```tsx
function useDailySummary(date: string): {
  data: DailySummary | null;
  isLoading: boolean;
} {
  // Reads from chrome.storage.local using the date key
  // Returns typed data
}
```

### Shared Types
All data types defined in `src/shared/types/` and imported throughout:
```tsx
import type { DailySummary, ContentCategory, UserSettings } from '@/shared/types';
```

---

## Build Outputs

| Entry Point | Source | Output | Purpose |
|------------|--------|--------|---------|
| Background | `src/background/index.ts` | `dist/background.js` | Service worker |
| Content | `src/content/index.ts` | `dist/content.js` | Nudge banner injector |
| Popup | `src/popup/index.html` | `dist/popup/index.html` + assets | Extension popup |
| Dashboard | `src/dashboard/index.html` | `dist/dashboard/index.html` + assets | Full dashboard page |
| Onboarding | `src/onboarding/index.html` | `dist/onboarding/index.html` + assets | Welcome flow |

---

## Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Components | PascalCase | `ContentDietPie.tsx` |
| Hooks | camelCase with `use` prefix | `useDailySummary.ts` |
| Utils | camelCase | `formatMinutes()` |
| Types/Interfaces | PascalCase | `DailySummary` |
| Constants | UPPER_SNAKE_CASE for values, camelCase for objects | `DEFAULT_BUDGETS` |
| Storage keys | `scrollguard:` prefixed, colon-separated | `scrollguard:daily:2026-02-16` |
| CSS classes | TailwindCSS utilities (no custom CSS classes) | `className="flex items-center gap-2"` |
| Files | kebab-case for utilities, PascalCase for components | `budget-monitor.ts`, `BudgetSlider.tsx` |
