# FocusDrift — Ambient Soundscape Mixer

> Mix your perfect focus soundscape. Layer rain, cafe, binaural beats, lo-fi, and 17 more ambient sounds — free, private, beautiful.

## Status

| Phase | Status |
|-------|--------|
| Phase 1: Ideation | COMPLETE (Score: 8.5/10) |
| Phase 2: Market Research | COMPLETE (Gate: PASSED) |
| Phase 3: Persona Testing | COMPLETE (Gate: PASSED — 5/5 would try, 3/5 would pay) |
| Phase 4: Design & Features | COMPLETE (Gate: PASSED) |
| Phase 5: Development | COMPLETE |
| Phase 6: Review | COMPLETE (Gate: PASSED) |

## Quick Facts

- **Category:** Productivity / Wellness (Web App)
- **Target:** Remote workers, students, developers, ADHD focus seekers
- **Tech Stack:** React + Vite + TypeScript + TailwindCSS
- **Infrastructure Cost:** $0 (Web Audio API, no backend needed)
- **Revenue Model:** Freemium (free core + premium sound packs + one-time lifetime unlock)

## Local Setup

```bash
cd projects/focus-drift/app
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

No external dependencies, no API keys, no database. The app generates all sounds programmatically using the Web Audio API — no MP3 files needed for development.

## Features (MVP)

- [x] Sound Mixer Interface — 21 sounds across 5 categories
- [x] Sound Categories — Nature, Urban, Ambient, Music, Focus
- [x] Binaural Beats — Alpha, Beta, Theta, Delta frequency presets
- [x] Save/Load Mixes — 5 save slots in localStorage with overwrite support
- [x] Pomodoro Timer — Configurable work/break durations with presets
- [x] Master Volume Control — Global volume with mute toggle
- [x] Dark/Light/System Theme — Smooth transitions
- [x] Responsive Design — Mobile, tablet, desktop layouts
- [x] Keyboard Shortcuts — Space (pause/resume), M (mute), / (search), ? (shortcuts)
- [x] Privacy Policy Page — Zero data collection
- [x] Programmatic Audio Engine — All sounds generated via Web Audio API
- [x] Custom SVG Icons — Unique icon for each of 21 sounds
- [x] PWA Support — Installable as standalone app with offline caching (service worker + workbox)
- [x] Scene Presets — 6 curated one-click soundscapes
- [x] Share via URL — Copy a link that encodes your current mix; recipients open it and hear the same soundscape
- [x] Sound Favorites — Star any sound to add it to a personal Favorites tab for quick access
- [x] Ambient Color Mode — Background subtly shifts color based on active sound categories (nature=green, urban=amber, etc.)
- [x] Focus Stats Dashboard — Track daily focus time, sessions completed, top sounds, streaks (all local, no backend)
- [x] Focus Milestones — 9 achievement badges (First Focus, Hour of Power, Week Warrior, Centurion, etc.) with custom SVG icons; computed from stats, no extra storage needed
- [x] Now Playing Bar — Persistent mini-bar on non-mixer pages showing active sounds with play/pause, mute, and quick navigation back to the mixer
- [x] Sleep Timer — Set a countdown (15m to 2h) after which all sounds gracefully fade out over 10 seconds and stop; perfect for falling asleep
- [x] Surprise Me — Randomize button that generates a mix of 2-5 sounds from different categories with random volumes; 30% chance of adding binaural beats
- [x] Header Mini Timer — Compact Pomodoro timer indicator in the header with progress ring, countdown, and play/pause control; visible on all pages when timer is active
- [x] First-Time Onboarding — Welcome overlay for new visitors with 3-step guide (tap sounds, adjust sliders, try scene presets); shown once, then remembered via localStorage
- [x] Session Elapsed Timer — Compact timer in the header that tracks how long sounds have been playing; shows during free-form sessions (hidden when Pomodoro is active to avoid redundancy); auto-records focus time to stats every 5 minutes so free-form listening counts toward your daily totals
- [x] Sound Search — Instant search bar above category tabs to filter sounds by name or category; supports Escape to clear and `/` keyboard shortcut to focus; custom SVG empty state illustration when no results found
- [x] Active Mix Bar — Compact animated bar showing all active sounds as category-colored chips with volume indicators; click to deactivate; auto-hides when empty; shows binaural beats status
- [x] Dynamic Tab Title — Browser tab updates to show active sounds ("Rain, Cafe, Lo-fi | FocusDrift"), Pomodoro timer ("Focus 12:30 | FocusDrift"), or paused state; helps identify the tab when multitasking
- [x] Daily Focus Goal — Set a daily focus target (30m to 8h) with animated progress ring on the Stats page; preset options (30m, 1h, 1.5h, 2h, 3h, 4h) plus custom input; persists in localStorage; included in data export/import
- [x] Breathing Exercise — Guided breathing widget in the mixer sidebar with 4 patterns (Box Breathing, 4-7-8 Relaxing, Coherent, Energizing); animated circle expands/contracts to guide breath; phase-colored progress ring; cycle counter; complements Pomodoro for pre-focus centering
- [x] Sound Preview on Hover — Hover over any inactive sound tile for 500ms to hear a brief 2-second preview at low volume; helps users audition sounds before adding them to their mix; uses a separate lightweight AudioContext to avoid interfering with the main mixer engine; preview stops on mouse leave or when the sound is activated
- [x] Mix Undo — Ctrl+Z (or Cmd+Z on Mac) restores the previous mix after destructive operations (loading scene presets, randomize, loading saves, loading shared mixes, stop all). Up to 10 levels of undo history. Undo button appears in the header when history is available
- [x] Continue Last Mix — Landing page shows a personalized "Welcome back" card for returning users with their last active sounds listed (category-colored dots, binaural indicator); links directly to the mixer to resume where they left off
- [x] Mobile Quick Tools Panel — Floating action button (bottom-right, mobile/tablet only) opens a slide-up panel with scene presets, Surprise Me, playback controls, Pomodoro timer status, and jump-to links for sidebar sections; hidden on desktop where the sidebar is visible; timer badge on FAB when Pomodoro is active
- [x] Sound Equalizer Bars — Active sound tiles show 3 tiny animated equalizer bars (category-colored) that dance with different rhythms; provides visual heartbeat feedback that audio is playing; respects prefers-reduced-motion
- [x] Sound Descriptions — Each sound tile shows a brief, evocative description below the name (e.g., "Steady rainfall on a quiet street", "Deep, rumbling low-frequency wash") to help users discover and choose sounds; hidden when active to save space for the volume slider; included in accessibility labels
- [x] Landing Page Sound Demo — Interactive "Try it now" section on the landing page with 5 representative sounds (Rain, Cafe, Fireplace, Lo-fi Beats, Brown Noise) that visitors can click to preview; uses a lightweight separate AudioContext with smooth fade transitions; shows animated equalizer bars on active tiles; CTA link to full mixer appears when sounds are playing
- [x] Header Streak Badge — Stats link in the header dynamically shows current focus streak (flame icon + count) and today's accumulated focus time; provides ambient motivation without navigating to the Stats page
- [x] Sound Lock — Lock any active sound to protect it from being changed by Surprise Me, scene presets, saved mix loads, shared mix loads, and Stop All. Locked sounds keep their active state and volume untouched. Lock icon appears next to the volume slider when a sound is active; locked sounds show a subtle ring and lock indicator in the Active Mix Bar. Locks persist in localStorage and are included in data export/import.
- [x] Session Complete Celebration — Animated fullscreen overlay when a Pomodoro focus session finishes; radiating sound wave rings, floating particles, trophy icon entrance, session number and duration stats; "Start Break" button auto-starts the break timer; auto-dismisses after 8 seconds or via Escape key / click outside; fires on any page since the timer runs globally
- [x] Sound Solo — Shift+click any active sound tile (or click the solo icon next to the volume slider) to solo it — all other sounds and binaural beats are muted, letting you hear just that one sound in isolation. Click again (or use the "Exit Solo" button in the Active Mix Bar) to restore your full mix exactly as it was. Switching solo to a different sound keeps the original mix saved. Solo state is cleared automatically when loading mixes, scene presets, randomizing, or stopping all sounds.
- [x] Category Breakdown Chart — Animated SVG donut chart on the Stats page showing lifetime listening time broken down by sound category (Nature, Urban, Ambient, Music, Focus) with category-colored arc segments, total time in center, and a legend with percentages; only appears when usage data exists
- [x] Sound Combination Suggestions — Subtle suggestion bar below the Active Mix Bar recommends complementary sounds based on your current mix; shows when 1-4 sounds are active; each suggestion has a category-colored icon, name, and short reason (e.g., "cozy rainy-day cafe feel"); click to instantly add the sound at a curated volume; prioritizes sounds suggested by multiple active sounds; auto-hides when the mix is full or empty
- [x] Volume Quick-Set Pills — Active sound tiles show Low (25%), Mid (50%), High (75%) preset buttons below the volume slider for one-tap precise volume control; category-colored when active; especially useful on mobile where range sliders are harder to adjust precisely

## Architecture

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout shell
│   ├── mixer/           # SoundTile, SoundGrid, MasterVolume, BinauralBar, NowPlayingBar
│   ├── timer/           # PomodoroTimer, TimerRing, SleepTimer, BreathingExercise
│   ├── saves/           # SaveDialog, LoadMenu
│   ├── illustrations/   # Logo, SoundIcons (custom SVGs)
│   └── ui/              # ThemeToggle, PWAPrompt
├── pages/               # Landing, Mixer, Stats, Privacy, NotFound
├── hooks/               # useAudioEngine, useAmbientColor, usePomodoro, useTheme, usePWA, useDocumentTitle
├── stores/              # Zustand mixer store, stats store
├── lib/                 # Audio generators, sound catalog, share URL encoder
└── types/               # TypeScript interfaces
```

## Audio Engine

FocusDrift uses the Web Audio API for low-latency audio mixing:

- **Sound sources:** Programmatically generated using `AudioBuffer` with custom algorithms for each sound type (rain, wind, cafe chatter, piano, noise colors, etc.)
- **Binaural beats:** Dual `OscillatorNode` with `StereoPannerNode` for left/right ear separation
- **Mixing:** Individual `GainNode` per sound → master `GainNode` → `AudioContext.destination`
- **Fallback:** If MP3 files exist in `public/sounds/`, they're loaded; otherwise generated sounds are used

## Deployment

FocusDrift is a static site with no backend. Deploy to any static hosting:

### Vercel (recommended)
```bash
cd projects/focus-drift/app
npx vercel --prod
```

### Manual
```bash
cd projects/focus-drift/app
npm run build
# Upload the `dist/` folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, etc.)
```

### Production Build Size
- JS Main: 330 KB (96 KB gzipped) — core app code
- JS Vendor: 170 KB (57 KB gzipped) — React, Framer Motion, Zustand (cached separately)
- JS Lazy Pages: 52 KB (16 KB gzipped) — Stats, Data, Privacy, Landing, 404 (loaded on demand)
- CSS: 94 KB (26 KB gzipped)
- Fonts: ~250 KB total (DM Sans, Inter, JetBrains Mono)
- Service Worker precache: ~1087 KB (all assets cached for offline use)

No environment variables required. No server needed. No database. Just static files.

### Share via URL

Click the "Share" button in the mixer header to copy a link encoding your current mix. The URL format is compact: `/mix?s=rain:60,cafe:20&mv=70&b=alpha`. When someone opens the link, the mix loads automatically with a notification banner. No backend needed — all state is in the URL.

### PWA / Offline Support

FocusDrift is a Progressive Web App. After the first visit, the service worker caches all assets for offline playback. Users can install it from the browser's address bar or via the in-app install prompt. The app launches directly to the mixer in standalone mode.
