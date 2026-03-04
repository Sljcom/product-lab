# Tech Stack: ScrollGuard

## Platform: Chrome Extension (Manifest V3) + React Dashboard

ScrollGuard is a Chrome browser extension with an embedded React dashboard. There is no separate backend server for the MVP — all data is stored locally in `chrome.storage.local`.

---

## Architecture Overview

```
┌──────────────────────────────────────────────────┐
│                  Chrome Browser                   │
│                                                   │
│  ┌─────────────────┐  ┌───────────────────────┐  │
│  │  Background      │  │  Content Script       │  │
│  │  Service Worker  │  │  (injected into pages) │  │
│  │                  │  │                        │  │
│  │  - Tab tracking  │  │  - Nudge banner UI     │  │
│  │  - Categorize    │  │  - Dismiss handling    │  │
│  │  - Budget check  │  │                        │  │
│  │  - Idle detect   │  │                        │  │
│  └────────┬─────────┘  └────────────────────────┘  │
│           │                                        │
│  ┌────────▼─────────┐  ┌───────────────────────┐  │
│  │ chrome.storage   │  │  Popup (400x500)       │  │
│  │ .local           │  │  React mini-app        │  │
│  │                  │  │  - Quick stats view    │  │
│  │  All browsing    │  │  - Budget progress     │  │
│  │  data lives here │  │  - Open Dashboard      │  │
│  │  (10MB+ quota)   │  └───────────────────────┘  │
│  └──────────────────┘                              │
│                       ┌───────────────────────┐    │
│                       │  Dashboard            │    │
│                       │  (extension page)     │    │
│                       │  React + TailwindCSS  │    │
│                       │  - Pie/bar charts     │    │
│                       │  - Weekly summary     │    │
│                       │  - Budget editor      │    │
│                       │  - Settings           │    │
│                       │  - Data export        │    │
│                       └───────────────────────┘    │
└──────────────────────────────────────────────────────┘
```

---

## Tech Choices

### Extension Framework
- **Manifest V3** — Chrome's current extension platform. Required for all new extensions.
- **Service Worker** — Background script runs as a service worker (not a persistent background page). Must handle wake/sleep lifecycle.
- **TypeScript** — Strict mode, no `any`. Chrome extension APIs have official `@types/chrome` typings.

### UI Framework
- **React 19** — Used for the popup, dashboard, and options pages
- **Vite** — Build tool for the React apps
- **TailwindCSS** — Styling
- **clsx** — Conditional class management

### Charting
- **Recharts** — React-based charting library for pie charts, bar charts, and area charts. Lightweight, well-typed, customizable. Alternatives considered: Chart.js (heavier, not React-native), Nivo (heavier), Victory (good but larger bundle).

### Build & Tooling
- **Vite** with custom config to output Chrome extension format (multi-entry: popup, dashboard, options, background, content script)
- **CRXJS Vite Plugin** (`@crxjs/vite-plugin`) — Vite plugin specifically for Chrome extensions with Manifest V3 support. Handles HMR for popup/dashboard during development, auto-generates manifest entries.
- **TypeScript strict mode** — `strict: true`, `noUncheckedIndexedAccess: true`

### State Management
- **chrome.storage.local** — Persistent data store (browsing data, budgets, settings)
- **React useState/useReducer** — UI state within popup and dashboard
- **Custom hooks** — `useStorageData()`, `useBudgets()`, `useSettings()` wrapping chrome.storage API

### No Backend (MVP)
The MVP has **no server-side component**. All data stays in `chrome.storage.local`. This is a deliberate architectural choice:
- Zero hosting cost for free users
- Maximum privacy (data never leaves the device)
- Simplifies development (no API, no auth, no database)
- Pro features (sync, email reports) come post-MVP with a Supabase backend

---

## Key Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "recharts": "^2.15.0",
    "clsx": "^2.1.0",
    "date-fns": "^4.1.0"
  },
  "devDependencies": {
    "@crxjs/vite-plugin": "^2.0.0-beta.30",
    "@types/chrome": "^0.0.300",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "eslint": "^9.0.0",
    "@eslint/js": "^9.0.0",
    "typescript-eslint": "^8.0.0"
  }
}
```

**Why each dependency:**
| Package | Purpose | Size |
|---------|---------|------|
| `react` / `react-dom` | UI framework for popup, dashboard, options | ~45KB gzipped |
| `recharts` | Charts (pie, bar, area) for dashboard visualizations | ~70KB gzipped |
| `clsx` | Conditional className management | <1KB |
| `date-fns` | Date formatting and manipulation (lightweight alternative to moment) | Tree-shakeable, ~5KB used |
| `@crxjs/vite-plugin` | Vite plugin for Chrome Extension MV3 builds | Dev only |
| `@types/chrome` | TypeScript types for Chrome extension APIs | Dev only |

### Not Using
- **No React Router** — Extension pages don't use URL routing. Tab-based navigation within the dashboard is managed with React state.
- **No Zustand** — Chrome storage is the state store. React hooks read from it. No need for a separate state manager.
- **No TanStack Query** — No server API to query. All data comes from chrome.storage.
- **No Zod** — No user input validation at API boundaries (there's no API). Budget/settings validation is done with simple TypeScript types.

---

## Chrome Extension Specifics

### Permissions Required
```json
{
  "permissions": [
    "storage",
    "tabs",
    "idle",
    "notifications",
    "alarms"
  ],
  "host_permissions": []
}
```

| Permission | Why |
|-----------|-----|
| `storage` | Store browsing data, budgets, and settings in chrome.storage.local |
| `tabs` | Monitor active tab URL to track browsing time per domain |
| `idle` | Detect when user is AFK to pause time tracking |
| `notifications` | Show nudge notifications when budget thresholds are crossed |
| `alarms` | Schedule periodic data cleanup (purge old data), midnight budget resets |

**No `host_permissions`** — we don't need access to page content or network requests. We only read the tab URL from the `chrome.tabs` API.

### Content Script (Minimal)
A content script is injected only when a nudge notification needs to be displayed. It:
- Injects a shadow DOM container at the top of the page
- Renders the nudge banner inside the shadow DOM (style isolation)
- Listens for dismiss click and sends message to background script
- Self-removes after dismissal or timeout

The content script is NOT loaded on every page — only triggered by the background script when a budget threshold is crossed.

### Service Worker Lifecycle
Chrome MV3 service workers are ephemeral — they can be terminated and restarted at any time. The background script must:
- Use `chrome.alarms` for periodic tasks (not `setInterval`)
- Store state in `chrome.storage.local` (not in-memory variables)
- Handle the `onStartup` and `onInstalled` events for initialization
- Keep all tracking state in storage, not in service worker memory

---

## Data Model

### Stored in chrome.storage.local

```typescript
// Daily summary — one per day
interface DailySummary {
  date: string; // "2026-02-16"
  totalMinutes: number;
  categories: Record<ContentCategory, number>; // minutes per category
  topSites: SiteEntry[]; // top sites by time spent
}

interface SiteEntry {
  domain: string;
  category: ContentCategory;
  minutes: number;
}

type ContentCategory =
  | "social"
  | "news"
  | "entertainment"
  | "work"
  | "learning"
  | "shopping"
  | "other";

// Active tracking state
interface TrackingState {
  isActive: boolean;
  currentDomain: string | null;
  currentCategory: ContentCategory | null;
  startTime: number; // timestamp when current domain started
}

// User settings
interface UserSettings {
  budgets: Record<ContentCategory, number | null>; // null = no limit, number = minutes
  nudgeThresholds: number[]; // e.g., [90, 100, 150] (percentages)
  nudgeCooldownMinutes: number; // minutes between nudges
  excludedDomains: string[]; // domains to never track
  isPaused: boolean;
  darkMode: "system" | "light" | "dark";
  dataRetentionDays: number; // 7 (free) or 365 (Pro)
}

// Category overrides (user-customized domain mappings)
interface CategoryOverrides {
  [domain: string]: ContentCategory;
}
```

### Storage Keys
```
scrollguard:daily:2026-02-16  → DailySummary
scrollguard:daily:2026-02-15  → DailySummary
scrollguard:tracking          → TrackingState
scrollguard:settings          → UserSettings
scrollguard:overrides         → CategoryOverrides
scrollguard:nudge-dismissed   → Record<string, number> (category → timestamp of last dismissal)
scrollguard:onboarded         → boolean
```

### Storage Size Estimation
- One DailySummary with 20 top sites: ~1.5 KB
- 365 days of data: ~550 KB
- Settings + overrides: ~2 KB
- **Total for a year of data: ~600 KB** — well within chrome.storage.local limits

---

## Build Configuration

The Vite build produces:
```
dist/
├── manifest.json          # Chrome extension manifest
├── background.js          # Service worker (background script)
├── content.js             # Content script (nudge injector)
├── content.css            # Content script styles (nudge banner)
├── popup/
│   ├── index.html         # Popup HTML
│   └── assets/            # Popup JS/CSS bundles
├── dashboard/
│   ├── index.html         # Dashboard HTML
│   └── assets/            # Dashboard JS/CSS bundles
├── onboarding/
│   ├── index.html         # Welcome/onboarding page
│   └── assets/            # Onboarding JS/CSS bundles
└── icons/
    ├── icon-16.png
    ├── icon-32.png
    ├── icon-48.png
    └── icon-128.png
```

---

## Deployment

### Chrome Web Store
- **Developer account fee:** $5 one-time
- **Review time:** typically 1-3 business days
- **Auto-update:** Chrome auto-updates extensions. New versions go through review.

### No Server Deployment for MVP
- No hosting needed
- No database needed
- No domain needed (optional: scrollguard.app for a simple landing page)

### Post-MVP Server (When Adding Pro Features)
- **Hosting:** Vercel (free tier → $20/mo)
- **Database:** Supabase (free tier → $25/mo)
- **Auth:** Supabase Auth
- **Payments:** Stripe (2.9% + 30¢ per transaction)
