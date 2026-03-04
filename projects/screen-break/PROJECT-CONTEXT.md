# ScreenBreak — Project Context

## Overview

ScreenBreak is a Chrome browser extension (Manifest V3) that tracks screen time by domain category, sends break reminders with micro-exercises, blocks distracting sites during focus sessions, and shows weekly wellness reports. All data stays 100% local in `chrome.storage.local` — zero network calls, zero data collection.

## Tech Stack

- **Platform:** Chrome Extension (Manifest V3)
- **UI Framework:** React 19 + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 with custom theme (sage/coral palette)
- **Build:** Vite + CRXJS plugin (handles MV3 multi-entry builds + HMR)
- **Fonts:** @fontsource (Plus Jakarta Sans, Inter, JetBrains Mono) — bundled, no CDN
- **Icons:** Lucide React (outline style, 1.5px stroke)
- **State:** chrome.storage.local as single source of truth — no Redux/Zustand needed
- **Database:** None — all data in chrome.storage.local
- **Hosting:** Chrome Web Store (not yet submitted)

## Architecture

4 entry points, all in `app/src/`:

1. **Popup** (`popup/`) — 400x500px React app with 4 tabs: Today, Focus, Break, Settings
2. **Options** (`options/`) — Full-tab React app with Dashboard, Settings, Privacy pages
3. **Background** (`background/`) — MV3 service worker handling tab tracking, alarms, focus mode
4. **Focus Blocked** (`content/focus-blocked.tsx`) — Full-page interstitial when user navigates to blocked site

Communication: Popup/Options send messages to Background via `chrome.runtime.sendMessage`. All state flows through `chrome.storage.local` with `onChanged` listeners for reactivity.

## Key Files

| File | Purpose |
|------|---------|
| `src/background/index.ts` | Service worker entry — starts tracker, handles alarms + messages |
| `src/background/tracker.ts` | Tab time tracking — listens to tab events, 30s flush to storage |
| `src/background/focus.ts` | Focus session lifecycle — start, stop, URL blocking via webNavigation |
| `src/shared/storage-api.ts` | Typed wrapper around chrome.storage.local — all reads/writes go here |
| `src/shared/types.ts` | All TypeScript interfaces (DailyData, UserSettings, FocusMode, etc.) |
| `src/shared/categories.ts` | 150+ domain-to-category mappings + `classifyDomain()` function |
| `src/shared/constants.ts` | Default settings, exercises, category colors/labels |
| `src/hooks/useDailyStats.ts` | Hook: today's DailyData with auto-refresh on storage changes |
| `src/hooks/useFocusMode.ts` | Hook: focus state + countdown via message passing to background |
| `src/popup/Popup.tsx` | Root popup: first-run detection, tab switching, header |
| `src/popup/views/FocusView.tsx` | Focus mode setup (duration presets + custom, blocked sites) + active timer |
| `manifest.json` | Chrome MV3 manifest with permissions |

## Data Model

All data lives in `chrome.storage.local` under these keys:

- `dailyData:{YYYY-MM-DD}` — `DailyData` object: totalSeconds, categories breakdown, top sites, breaks taken/suggested, focus sessions
- `settings` — `UserSettings`: breakInterval, focusDuration, blockedSites, categoryOverrides, theme, notificationsEnabled, dataRetentionDays
- `focusMode` — `FocusMode`: active flag, startedAt timestamp, duration, blockedSites
- `isFirstRun` — boolean, cleared after welcome screen

## Current State

**All 6 phases complete. Production-ready (9/10 score).**

All Must Have features implemented. All critical + medium bugs fixed. Custom focus duration and ARIA accessibility labels added.

Working features:
- Automatic screen time tracking by domain (30s flush interval)
- Category auto-detection (150+ domains: work, social, entertainment, news, shopping)
- Daily summary popup with donut chart and top sites
- Break reminders via Chrome notifications with snooze
- 3 micro-exercises (20-20-20 eye rest, neck roll, shoulder stretch)
- Focus mode: 25/50/120 min presets + custom duration (5-480 min), block up to 5 sites
- Focus interstitial with timer ring, override ("break focus"), auto-redirect on end
- Dark/Light/System theme support
- Weekly dashboard with bar charts and category breakdowns
- Full settings page (break interval, data retention, notifications toggle)
- Privacy policy page
- Data export (JSON) and delete all data
- Welcome/onboarding screen on first install

## Known Issues

- Category override UI not yet built (type + storage support exists, no UI)
- No runtime storage validation (Zod) — relies on type assertions
- Theme flash on initial load (useEffect-based, not blocking script)
- No unit tests (classifyDomain, storage API, formatTime are testable)
- Chrome Web Store listing assets not yet created

## Recent Changes

1. **2026-02-23:** Added ARIA labels to icon-only buttons (remove-site X, add-site Plus in FocusView) and `role="switch"` + `aria-checked` + `aria-labelledby` to notification toggle switches in SettingsView and SettingsPage
2. **2026-02-23:** Added custom focus duration input — "Custom" button in FocusView reveals number input (5-480 minutes) with Start button validation
3. **2026-02-22:** Fixed all 7 critical + medium bugs from Phase 6 review (focus ring duration, duplicate alarms, timezone dates, message return, flush await, lastTickAt reset, domain validation)
4. **2026-02-21:** Completed Phase 6 review — 9/10 production readiness score
5. **2026-02-21:** Completed full Phase 5 development — all Must Have features built
