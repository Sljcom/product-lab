# DreamLog

> AI-powered sleep journal that discovers patterns between your daily habits and sleep quality — no wearable required, all data stays on your device.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features (all gates PASS — FEATURES, USER-FLOW, DESIGN, TECH-STACK, STRUCTURE complete)
- [x] Phase 5: Development (COMPLETE — all features built, TypeScript 0 errors, production build passes)
- [x] Phase 6: Review (COMPLETE — 9/10 score, all persona walkthroughs pass, security/GDPR/accessibility audited, 4 issues fixed)

## Problem
70M+ Americans have sleep issues, but understanding *why* you sleep badly requires expensive wearables ($200-500) or clinical studies. Existing sleep apps measure *duration* but not the *cause* — they don't connect your daily habits (caffeine, exercise, stress, screen time, meals) to your sleep quality. Most people know they sleep badly but can't identify what triggers good vs bad nights.

## Solution
DreamLog is a privacy-first sleep journal where you log how you slept and what you did yesterday. Over time, AI pattern analysis finds correlations: "You sleep 40 min longer when you exercise before 5pm" or "Caffeine after 2pm correlates with 2+ wake-ups." All data stays on-device (local-first PWA). No wearable needed — just your phone and 60 seconds each morning.

## Target Audience
- Adults with sleep issues who can't afford wearables (70M+ Americans)
- Health-conscious millennials/Gen Z who track habits
- People with anxiety/insomnia seeking to understand triggers
- Anyone curious about sleep patterns without buying hardware

## Key Differentiator
1. **No wearable required** — phone-only, expanding TAM beyond hardware owners
2. **Privacy-first** — all data stored locally, never leaves device
3. **Habit-sleep correlation** — the unique value: connects daily behaviors to sleep outcomes
4. **AI insights** — not just charts, but personalized actionable advice
5. **Anti-subscription** — one-time lifetime purchase option alongside subscription

## Quick Start

```bash
cd projects/dreamlog/app
npm install
npm run dev
```

Open http://localhost:5173 in your browser. The app works fully offline as a PWA.

### Production Build

```bash
npm run build
npm run preview
```

### Tech Stack
- **Framework:** React 18 + Vite + TypeScript (strict)
- **Styling:** TailwindCSS + clsx
- **State:** Zustand (app state), React state (local)
- **Data:** IndexedDB via `idb` library (local-first, no server)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Font:** Nunito Variable (@fontsource)
- **Animations:** Framer Motion
- **PWA:** vite-plugin-pwa (offline support, installable)

### Features Built
- Morning sleep log (quality slider, bedtime/wake time, wake-ups, restedness, habit tracking)
- Dashboard with sleep quality area chart, sleep score, weekly summary, recent entries
- AI pattern analysis (Pearson correlation between habits and sleep quality)
- Insights page with correlation bars, actionable recommendations, trend analysis
- History page with search/filter
- Onboarding flow (3 slides + habit selection)
- Settings (theme, reminders, data export JSON/CSV, delete all data)
- Privacy policy page (GDPR compliant)
- Upgrade page (Pro plan tiers)
- Cookie consent banner
- PWA with offline support and installable manifest
- Custom SVG illustrations (Logo, NightSky, MoonPhases, Sparkles, Sunrise)
- Dark mode default, light mode available
