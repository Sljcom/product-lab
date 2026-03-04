# FocusDrift — Project Context

## Overview

FocusDrift is a free, privacy-first ambient soundscape mixer web app. Users layer 21 programmatically generated sounds across 5 categories (Nature, Urban, Ambient, Music, Focus), add binaural beats, and use a built-in Pomodoro timer — all running locally in the browser with zero data collection.

## Tech Stack

- **Framework:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 with custom design tokens in `index.css` `@theme` block
- **State:** Zustand (4 stores: mixer, pomodoro, stats, toast, goal)
- **Animations:** Framer Motion + CSS animations
- **Audio:** Web Audio API (AudioContext, AudioBuffer, OscillatorNode for binaural)
- **Icons:** Lucide React + 21 custom inline SVGs for sound icons
- **Fonts:** DM Sans (headings), Inter (body), JetBrains Mono (timer) via @fontsource
- **PWA:** vite-plugin-pwa with Workbox service worker

## Architecture

```
src/
├── App.tsx              — Router + Suspense + theme
├── main.tsx             — Entry point + font imports
├── index.css            — Tailwind directives + custom CSS animations + theme tokens
├── components/
│   ├── layout/          — Header, Footer, Layout shell
│   ├── mixer/           — SoundTile, SoundGrid, MasterVolume, BinauralBar, ActiveMixBar, ScenePresets, etc.
│   ├── timer/           — PomodoroTimer, SleepTimer, BreathingExercise, SessionCompleteCelebration
│   ├── saves/           — SaveDialog, LoadMenu
│   ├── stats/           — Achievements, CategoryBreakdown, DailyGoalCard
│   ├── illustrations/   — Logo SVG, 21 SoundIcon SVGs
│   └── ui/              — ThemeToggle, PWAPrompt, ToastContainer, PageSkeleton
├── pages/               — LandingPage, MixerPage, StatsPage, DataPage, PrivacyPage, NotFoundPage
├── hooks/               — useAudioEngine, usePomodoro, useSleepTimer, useTheme, usePWA, etc.
├── stores/              — mixerStore, statsStore, pomodoroStore, toastStore, goalStore
├── lib/                 — audio.ts (generators), sounds.ts (catalog), shareUrl.ts, categoryColors.ts
└── types/               — TypeScript interfaces
```

## Key Files

- `src/stores/mixerStore.ts` — Central state: 21 sounds, volumes, binaural, saves, favorites, locks, solo, undo history
- `src/lib/audio.ts` — Programmatic audio generators for all 21 sounds (Web Audio API)
- `src/hooks/useAudioEngine.ts` — Manages AudioContext, creates/destroys audio nodes based on mixer state
- `src/pages/MixerPage.tsx` — Core UX: sound grid, binaural bar, timer, scenes, keyboard shortcuts
- `src/components/mixer/SoundTile.tsx` — Individual sound card: toggle, volume, favorite, lock, solo
- `src/index.css` — All design tokens, custom slider styles, animations (shimmer, equalizer, hero, etc.)

## Current State

All 6 phases complete. App is deployment-ready. 30+ features implemented including:
- 21 sounds across 5 categories with custom SVG icons
- Binaural beats (Alpha/Beta/Theta/Delta)
- Pomodoro timer + Sleep timer + Breathing exercises
- Save/Load mixes (5 slots), Share via URL, Sound favorites & locks
- Focus stats dashboard with achievements, streaks, daily goals
- PWA with offline support, Dark/Light/System themes
- Keyboard shortcuts, Sound search, Scene presets, Surprise Me randomizer
- Ambient color mode, Sound suggestions, Equalizer bars, Sound solo
- Session celebration animation, Mobile quick tools panel

## Known Issues

None critical. Minor: 5 save slots may feel limiting (intentional — premium upsell trigger).

## Recent Changes

1. **2026-02-27**: Added `React.memo` to `SoundTile` component — prevents 21 unnecessary re-renders on search/category filter changes
2. **2026-02-27**: Replaced spinner `PageFallback` with shimmer-based `PageSkeleton` component (design standards compliance)
3. **2026-02-20**: Phase 6 Review completed — all persona walkthroughs pass, security/accessibility audits pass
4. **2026-02-20**: Added Sound Solo, Category Breakdown Chart, Sound Combination Suggestions, Volume Quick-Set Pills
5. **2026-02-19**: Added Session Complete Celebration, Sound Lock, Header Streak Badge, Continue Last Mix
