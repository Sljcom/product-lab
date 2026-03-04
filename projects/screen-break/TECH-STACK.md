# ScreenBreak — Tech Stack

## Platform Decision

**Chrome Extension (Manifest V3) + React + TypeScript**

**Rationale:** ScreenBreak is a browser extension — it needs to run as a background service worker, inject content scripts (focus interstitial), and provide a popup UI. Chrome extensions are the only way to get deep browser integration (tab tracking, site blocking). React + TypeScript give us a modern, type-safe UI for the popup and options page. No server required — everything runs locally.

## Stack Overview

| Layer | Technology | Why |
|-------|-----------|-----|
| **Platform** | Chrome Extension (Manifest V3) | Required for tab tracking, notifications, content scripts |
| **Language** | TypeScript (strict) | Type safety, no `any` |
| **UI Framework** | React 18+ | Popup and options page rendering |
| **Build Tool** | Vite 6+ with CRXJS or vite-plugin-web-extension | Fast HMR, handles MV3 build quirks |
| **Styling** | TailwindCSS 4+ | Utility-first, dark mode, small bundle |
| **Class Management** | clsx | Conditional classnames |
| **Icons** | Lucide React | Consistent outline icons, tree-shakeable |
| **Fonts** | Plus Jakarta Sans (heading), Inter (body), JetBrains Mono (data) | Self-hosted via @fontsource |
| **Charts** | Recharts or lightweight-charts | Category breakdowns, time trends |
| **Animations** | CSS transitions + Framer Motion (popup) | Smooth state changes, chart animations |
| **Storage** | chrome.storage.local | All user data stored locally |
| **Notifications** | chrome.notifications API | Break reminders |
| **Alarms** | chrome.alarms API | Scheduled break intervals, focus session timers |
| **Tabs** | chrome.tabs + chrome.webNavigation | Track active tab time |
| **Content Script** | Injected on blocked sites | Focus mode interstitial page |
| **Payment** | Stripe Checkout (opens in new tab) | One-time premium unlock |
| **License Validation** | Vercel Edge Function (free tier) | Simple key validation endpoint |
| **Landing Page** | Astro or plain HTML on Vercel | Marketing page + Chrome Web Store link |

## Extension Architecture

### Manifest V3 Structure

```
manifest.json
├── service_worker: background.ts     # Core tracking + alarm engine
├── action:
│   └── default_popup: popup.html     # React popup app
├── options_page: options.html        # React options/dashboard app
├── content_scripts:
│   └── focus-interstitial.ts         # Injected on blocked sites during focus mode
├── permissions:
│   ├── tabs                          # Track active tab info
│   ├── notifications                 # Break reminders
│   ├── alarms                        # Scheduled timers
│   ├── storage                       # Local data storage
│   └── activeTab                     # Current tab URL
└── host_permissions: <all_urls>      # Content script injection for focus mode
```

### Background Service Worker (background.ts)

The core engine running as a Manifest V3 service worker:

1. **Tab Tracking:** Listens to `chrome.tabs.onActivated` and `chrome.tabs.onUpdated` to detect active tab changes. Records time spent per domain. Uses `chrome.windows.onFocusChanged` to detect when browser loses focus (stops counting).

2. **Time Aggregation:** Every 30 seconds, flushes accumulated time to `chrome.storage.local`. Data structure:
   ```typescript
   interface DailyData {
     date: string; // YYYY-MM-DD
     sites: Record<string, number>; // domain → seconds
     categories: Record<Category, number>; // category → seconds
     breaks: { taken: number; suggested: number };
     focusSessions: FocusSession[];
   }
   ```

3. **Break Alarm:** Uses `chrome.alarms.create` to schedule break reminders at the configured interval. On alarm fire, sends a `chrome.notifications.create` with exercise suggestion.

4. **Focus Mode Engine:** When activated, stores blocklist in storage. Content script checks each page load against the blocklist and replaces content with the interstitial if matched.

### Data Flow

```
User browses
    ↓
chrome.tabs.onActivated / onUpdated
    ↓
background.ts: extract domain, classify category, accumulate time
    ↓
Every 30s: flush to chrome.storage.local
    ↓
Popup opens: reads chrome.storage.local, renders stats
```

### Storage Schema

```typescript
// chrome.storage.local structure
interface StorageSchema {
  // Daily tracking data (keyed by date)
  daily: Record<string, DailyData>;

  // User settings
  settings: {
    breakInterval: number; // minutes (default: 20)
    focusDuration: number; // minutes (default: 25)
    blockedSites: string[]; // domains
    categoryOverrides: Record<string, Category>;
    theme: 'light' | 'dark' | 'system';
    notificationsEnabled: boolean;
    dataRetentionDays: number; // default: 90
  };

  // Focus mode state
  focusMode: {
    active: boolean;
    startedAt: number | null;
    duration: number; // minutes
    blockedSites: string[];
  };

  // Premium state
  premium: {
    isActive: boolean;
    licenseKey: string | null;
    activatedAt: number | null;
  };

  // Break tracking
  lastBreakAt: number; // timestamp of last break taken
}
```

## Security & Privacy

- **Zero network calls** for tracking — all data stays in `chrome.storage.local`
- **No analytics or telemetry** — no Google Analytics, no Mixpanel, nothing
- **No external scripts** — all assets bundled in the extension
- **Content Security Policy** enforced by Manifest V3 (no `eval`, no remote code)
- **Minimal permissions** — only what's needed (tabs, notifications, alarms, storage)
- **Data deletion** — one-click "Delete All Data" clears `chrome.storage.local`
- **Data export** — JSON/CSV export for GDPR portability
- **No cookies** — extension doesn't use cookies at all
- **License validation** — only network call: one-time POST to verify premium key (sends key only, no user data)

## Local Development

### Prerequisites
- Node.js 18+
- Chrome/Chromium browser

### Setup
```bash
cd projects/screen-break/app
npm install
npm run dev          # Start Vite dev server with HMR
```

### Testing the Extension
1. `npm run build` → produces `dist/` folder
2. Open `chrome://extensions/` → Enable "Developer mode"
3. Click "Load unpacked" → select `dist/` folder
4. Extension icon appears in toolbar

### Payment Testing
- Stripe test mode keys in `.env`
- Use Stripe test card: 4242 4242 4242 4242
- License validation endpoint runs on Vercel (free tier)
- For fully local testing: `DEMO_MODE=true` bypasses license validation and enables all premium features

## Build & Bundle

- **Vite** handles the build with MV3-aware plugin
- **Code splitting:** Popup and Options page are separate entry points
- **Tree-shaking:** Lucide icons and unused code eliminated
- **Bundle target:** ~200KB total (popup + background + options + content script)
- **No chunking issues:** MV3 service workers must be single-file — Vite config handles this
