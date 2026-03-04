# ScrollGuard

> A browser extension + web dashboard that tracks your browsing habits and shows a beautiful content diet dashboard. Set content budgets, get gentle nudges when over-budget, and see weekly reports on how your digital diet is changing. A fitness tracker for your attention.

## Status
- [x] Phase 2: Market Research — CONDITIONAL PASS (2026-02-16)
- [x] Phase 3: Persona Testing — PASS (2026-02-16)
- [x] Phase 4: Design & Features — PASS (2026-02-16)
- [x] Phase 5: Development — COMPLETE (2026-02-16)
- [x] Phase 6: Review — COMPLETE (2026-02-16)

## Setup Instructions

```bash
cd projects/scrollguard/app
npm install
npm run dev        # Start Vite dev server (with HMR for popup/dashboard)
npm run build      # Build for production (outputs to dist/)
npm run typecheck  # TypeScript type checking
```

To load in Chrome:
1. Run `npm run build`
2. Open `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the `dist/` folder

## Development Features Completed
- [x] M1: Passive Browsing Tracker (background service worker)
- [x] M2: Content Categorization Engine (200+ domains mapped)
- [x] M3: Extension Popup — Quick Stats View
- [x] M4: Dashboard — Daily View (pie chart, top sites, category bars)
- [x] M5: Dashboard — Weekly Summary (stacked bars, averages, totals)
- [x] M6: Content Budgets (slider-based budget editor)
- [x] M7: Gentle Nudge Notifications (shadow DOM banner, 3 urgency levels)
- [x] M8: Data Persistence & Storage Management (chrome.storage.local, auto-purge)
- [x] M9: Privacy & Data Controls (clear data, export JSON, pause tracking)
- [x] M10: Onboarding Flow (4-step: welcome, privacy, budgets, ready)

## Review Findings (Phase 6)

Phase 6 review identified **4 high, 6 medium, 5 low** priority bugs. Key items to fix before Chrome Web Store launch:
- Export/Clear data functions should filter to `scrollguard:` keys only (not all storage)
- Budget checker threshold loop logic needs fix (`break` → `continue`)
- Idle state should persist across service worker restarts
- Time formatting edge case at 59.5 minutes

See `REVIEW.md` for complete findings, persona walkthroughs, accessibility audit, and deployment checklist.

**Phase 6 verdict: PASS** — MVP ready for pre-launch bug fixes, then Chrome Web Store submission.

## Deployment

### Build for Chrome Web Store
```bash
cd projects/scrollguard/app
npm install
npm run build      # Creates dist/ folder
```

### Local Testing
1. Open `chrome://extensions/` → Enable Developer mode
2. Click "Load unpacked" → Select the `dist/` folder
3. Test onboarding, popup, dashboard, nudges, settings, export/clear

### Chrome Web Store Submission
1. ZIP the `dist/` folder contents
2. Upload to [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. Category: Productivity
4. No server infrastructure required

## Environment Variables
None required — all data stored locally in chrome.storage.local.

## Problem
Screen time trackers exist (iOS Screen Time, Android Digital Wellbeing) but they're device-level, not content-level. They tell you "you spent 3 hours on Chrome" but not "1.5 hours on Reddit, 45 min on YouTube shorts, 30 min on Twitter." People want to understand and reshape their content consumption, not just limit hours. Existing tools like Freedom, Opal, and RescueTime are blockers or work trackers — they're punitive. People want awareness and gradual change, not punishment.

## Solution
ScrollGuard is a Chrome browser extension that silently categorizes your browsing by content type (social media, news, entertainment, work, learning, shopping) and displays a beautiful dashboard showing your "content diet." Set budgets per category, get gentle nudges when over-budget, and see weekly trend reports. Not a blocker — a coach.

## Target Audience
Knowledge workers, students, and anyone concerned about their screen time — especially the 70K+ Reddit users who upvote posts about social media addiction and digital wellness. Target: adults 20-45 who feel their browsing is out of control but don't want to cold-turkey block sites.

## Key Differentiator
1. **Tracker, not blocker** — Awareness over restriction (opposite of Freedom/Cold Turkey)
2. **Content-level categorization** — Knows the difference between "productive YouTube" and "YouTube shorts doom-scrolling"
3. **Beautiful data visualization** — Weekly content diet pie charts, trend lines, category breakdowns
4. **Content budgets** — Set how much time you WANT to spend on each category, get gentle nudges (not hard blocks)
5. **Privacy-first** — All tracking local by default. Optional sync is encrypted and opt-in.

## Origin
Brainstormed during Phase 1 Ideation Cycle 3 on 2026-02-15. Score: 8/10.

## Budget
- **Startup cost:** $0-10 (Chrome Web Store free to publish, Supabase free tier for sync)
- **Monthly:** $0 (extension runs locally, minimal backend)
