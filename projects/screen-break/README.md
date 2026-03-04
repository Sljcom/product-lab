# ScreenBreak — Digital Wellness Timer & Focus Coach

> A beautiful, non-judgmental browser extension that tracks screen time by category, reminds you to take breaks, blocks distracting sites during focus mode, suggests micro-exercises, and shows weekly wellness reports — all 100% local, zero data collection.

## Status

| Phase | Status |
|-------|--------|
| Phase 1: Ideation | COMPLETE (Score: 8/10) |
| Phase 2: Market Research | COMPLETE |
| Phase 3: Persona Testing | COMPLETE (Gate: PASSED — 5/5 would try, 3/5 would pay) |
| Phase 4: Design & Features | COMPLETE (Gate: PASSED) |
| Phase 5: Development | COMPLETE |
| Phase 6: Review | COMPLETE (9/10 production readiness) |

## Quick Facts

- **Category:** Health/Wellness (Browser Extension)
- **Target:** Knowledge workers, developers, students, screen-heavy professionals
- **Tech Stack:** Chrome Extension (Manifest V3) + React 19 + TypeScript + TailwindCSS
- **Infrastructure Cost:** $0 (all local, no server needed)
- **Revenue Model:** Free core + one-time Premium unlock ($9.99)

## Features (MVP)

- [x] Automatic screen time tracking by domain
- [x] Category auto-detection (work, social, entertainment, news, shopping) for 150+ domains
- [x] Daily summary popup with donut chart and top sites
- [x] Break reminders with configurable intervals (15/20/30/45/60 min)
- [x] 3 micro-exercises (20-20-20 eye rest, neck roll, shoulder stretch)
- [x] Focus mode — block up to 5 sites for 25/50/120 minutes or custom duration (5–480 min)
- [x] Focus interstitial page with countdown timer and override
- [x] Dark/Light/System theme support
- [x] Weekly dashboard with bar charts and category breakdowns
- [x] Full settings page (break interval, data retention, notifications)
- [x] Privacy policy page
- [x] Data export (JSON)
- [x] Delete all data (with confirmation)
- [x] Welcome/onboarding screen on first install
- [x] 100% local — zero network calls for tracking

## Local Development

### Prerequisites

- Node.js 18+
- Chrome, Edge, or Brave browser

### Setup

```bash
cd projects/screen-break/app
npm install
```

### Development (with HMR)

```bash
npm run dev
```

This starts a Vite dev server. To test in Chrome:

1. Open `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select the `dist/` folder (created by the dev server)
5. The ScreenBreak icon appears in your toolbar

### Production Build

```bash
npm run build
```

The built extension is in `dist/`. Load it in Chrome the same way as above.

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_DEMO_MODE` | No | Set to `true` to unlock all premium features (default: `true`) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | No | Stripe test mode publishable key (for premium purchases) |
| `VITE_LICENSE_API_URL` | No | License validation endpoint URL |

**For local development, no environment variables need to be changed.** The defaults work out of the box.

### Testing

```bash
npx tsc --noEmit     # TypeScript type checking
npm run lint         # ESLint
```

## Architecture

```
src/
├── background/          # Service worker (tab tracking, break alarms, focus mode)
├── popup/               # Extension popup (400x500px React app)
│   ├── views/           # DailyView, FocusView, ExerciseView, SettingsView, WelcomeView
│   └── components/      # StatCard, CategoryChart, SiteList, NavTabs
├── options/             # Options page (full tab, React app)
│   └── pages/           # DashboardPage, SettingsPage, PrivacyPage
├── content/             # Focus mode blocked page
├── shared/              # Types, constants, storage API, categories
├── components/          # Shared UI (Logo, EmptyState illustrations)
└── hooks/               # useStorage, useDailyStats, useTheme, useFocusMode
```

### Data Flow

```
User browses → chrome.tabs events → background/tracker.ts → chrome.storage.local
                                                                    ↓
Popup opens → hooks/useDailyStats → reads storage → renders daily stats
                                                                    ↓
Options page → hooks/useDailyStats → reads storage → renders weekly dashboard
```

## Privacy

ScreenBreak stores **all data locally** in `chrome.storage.local`. Nothing is ever sent to a server. No cookies, no analytics, no telemetry. See the built-in Privacy Policy page for full details.

## Deployment (Chrome Web Store)

### Pre-Submission Fixes — ALL APPLIED (2026-02-22)

All 3 critical fixes and 4 medium-priority fixes from `REVIEW.md` have been applied:

1. ~~Focus-blocked progress ring~~ FIXED — reads actual session duration from storage
2. ~~Duplicate alarm listeners~~ FIXED — merged into single unified listener
3. ~~Timezone in date keys~~ FIXED — uses `toLocaleDateString("en-CA")` for local dates
4. ~~Unhandled message return~~ FIXED — returns `false` for unknown message types
5. ~~flush() not awaited~~ FIXED — tracker interval now awaits flush
6. ~~lastTickAt not reset~~ FIXED — reset on window focus loss
7. ~~Domain validation~~ FIXED — regex validates focus mode site input

### Chrome Web Store Submission Steps

1. Apply the 3 critical fixes above
2. Run production build: `npm run build`
3. Create a ZIP of the `dist/` folder
4. Create a Chrome Web Store developer account at [chrome.google.com/webstore/devconsole](https://chrome.google.com/webstore/devconsole) ($5 one-time fee)
5. Upload the ZIP
6. Fill in listing details:
   - **Category:** Productivity
   - **Description:** Focus on the privacy-first angle, break reminders, and zero data collection
   - **Screenshots:** Popup (daily view), focus mode active, blocked page, dashboard, settings
   - **Permissions justification:** `tabs` for tracking, `notifications` for break reminders, `alarms` for scheduling, `webNavigation` for focus mode blocking, `<all_urls>` for tracking all browsing
7. Submit for review (1-3 business days typically)

### Post-Launch

- Set up Stripe for premium purchases ($9.99 one-time)
- Create a simple landing page for SEO and organic discovery
- Post to Hacker News, Product Hunt, r/productivity, r/getdisciplined

## Core Value Proposition

"Digital Wellbeing for your browser" — the only free extension that combines:
- Screen time tracking by category (work, social, entertainment, shopping)
- Smart break reminders (20-20-20 rule, custom intervals)
- Focus mode with distraction blocking
- Micro-exercise suggestions during breaks
- Weekly wellness reports with trends
- 100% local — zero data leaves your browser
