# FocusDrift — Project Structure

## Directory Layout

```
projects/focus-drift/
├── README.md                      # Project overview, setup, status
├── MARKET-ANALYSIS.md             # Competitors, market size, differentiation
├── MONETIZATION.md                # Revenue plan, costs, projections
├── PERSONAS.md                    # User personas and simulated journeys
├── FEATURES.md                    # MoSCoW feature list
├── USER-FLOW.md                   # User journey and screen descriptions
├── DESIGN.md                      # Visual design: colors, fonts, icons, layout
├── TECH-STACK.md                  # Technology choices and architecture
├── STRUCTURE.md                   # This file
└── app/                           # Application source code
    ├── public/
    │   ├── sounds/                # Audio files (optional — app generates sounds programmatically)
    │   │   ├── nature/
    │   │   ├── urban/
    │   │   ├── ambient/
    │   │   ├── music/
    │   │   └── focus/
    │   ├── favicon.svg            # Ripple/wave icon
    │   ├── pwa-192x192.svg       # PWA icon (192px, dark bg)
    │   ├── pwa-512x512.svg       # PWA icon (512px, dark bg)
    │   └── apple-touch-icon.svg  # Apple touch icon (180px)
    ├── src/
    │   ├── main.tsx               # React entry point with font imports
    │   ├── App.tsx                # Router: /, /mix, /privacy, /404
    │   ├── index.css              # Tailwind directives + custom slider styles + theme tokens
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Header.tsx     # Logo, Save/Load/Share/Stop buttons, theme toggle
    │   │   │   ├── Footer.tsx     # Privacy link, zero-data message
    │   │   │   └── Layout.tsx     # Shell with Header + Footer + DevToolsPanel
    │   │   ├── mixer/
    │   │   │   ├── SoundTile.tsx  # Individual sound control with volume slider
    │   │   │   ├── SoundGrid.tsx  # Grid of tiles with category filter tabs
    │   │   │   ├── MasterVolume.tsx  # Global volume slider with mute
    │   │   │   ├── ActiveMixBar.tsx      # Animated bar showing active sounds as category-colored chips
    │   │   │   ├── BinauralBar.tsx       # Binaural beats controls (Alpha/Beta/Theta/Delta)
    │   │   │   ├── BinauralWaveform.tsx # Animated canvas waveform for binaural visualization
    │   │   │   ├── AudioVisualizer.tsx  # 32-bar frequency spectrum (AnalyserNode + canvas)
    │   │   │   ├── OnboardingOverlay.tsx # First-time welcome dialog (3-step guide, localStorage flag)
    │   │   │   ├── MobileToolsPanel.tsx # Mobile FAB + slide-up panel for quick scenes, controls, jump-to
    │   │   │   ├── SoundSuggestions.tsx # Complementary sound suggestions based on active mix
    │   │   │   └── ScenePresets.tsx     # 6 curated one-click soundscapes
    │   │   ├── timer/
    │   │   │   ├── PomodoroTimer.tsx # Timer widget with progress ring and presets
    │   │   │   ├── SleepTimer.tsx    # Sleep timer with preset durations (15m-2h) and fade-out
    │   │   │   ├── TimerRing.tsx     # SVG circular progress indicator
    │   │   │   └── SessionCompleteCelebration.tsx # Animated fullscreen celebration on session complete
    │   │   ├── saves/
    │   │   │   ├── SaveDialog.tsx    # Save mix modal (5 slots)
    │   │   │   └── LoadMenu.tsx      # Dropdown to load/delete saved mixes
    │   │   ├── illustrations/
    │   │   │   ├── Logo.tsx          # FocusDrift logo with ripple motif (SVG)
    │   │   │   └── SoundIcons.tsx    # 21 custom SVG icons for each sound
    │   │   ├── stats/
    │   │   │   ├── Achievements.tsx      # Milestone badges: 9 achievements computed from stats
    │   │   │   ├── CategoryBreakdown.tsx # SVG donut chart: listening time by category
    │   │   │   └── DailyGoalCard.tsx     # Daily focus goal progress ring with configurable target
    │   │   ├── ui/
    │   │   │   ├── ThemeToggle.tsx   # Sun/Moon/Monitor theme switcher
    │   │   │   └── PWAPrompt.tsx     # Install and update toast notifications
    │   │   └── DevToolsPanel.tsx     # Dev-only floating toolbar (hidden in production)
    │   ├── pages/
    │   │   ├── LandingPage.tsx      # Hero illustration, features grid, CTA
    │   │   ├── MixerPage.tsx        # Core mixer (sound grid + timer + scenes + keyboard shortcuts + shared mix loading)
    │   │   ├── PrivacyPage.tsx      # Privacy policy (zero data collection)
    │   │   └── NotFoundPage.tsx     # 404 with custom headphones illustration
    │   ├── hooks/
    │   │   ├── useAudioEngine.ts    # Web Audio API: context, buffers, mixing, binaural
    │   │   ├── usePomodoro.ts       # Timer: start, pause, reset, tick, chime
    │   │   ├── useSleepTimer.ts    # Sleep timer: countdown + 10s fade-out + auto-stop
    │   │   ├── useTheme.ts          # Dark/light/system mode with system preference
    │   │   └── usePWA.ts            # PWA install prompt, update detection, offline state
    │   ├── stores/
    │   │   ├── mixerStore.ts        # Zustand: sounds, volumes, binaural, saves, localStorage
    │   │   ├── statsStore.ts        # Zustand: focus stats, streaks, sound usage, persistence
    │   │   ├── pomodoroStore.ts     # Zustand: Pomodoro timer state, durations, progress
    │   │   ├── toastStore.ts        # Zustand: toast notification queue
    │   │   └── goalStore.ts         # Zustand: daily focus goal (minutes, persisted to localStorage)
    │   ├── lib/
    │   │   ├── audio.ts             # Programmatic sound generators (21 sounds via Web Audio API)
    │   │   ├── sounds.ts            # Sound catalog: id, name, category, file path
    │   │   ├── shareUrl.ts          # URL encoding/decoding for shareable mix links
    │   │   └── categoryColors.ts    # Shared category color maps (text, bg, border, dot, slider, chip)
    │   └── types/
    │       └── index.ts             # Sound, Mix, Timer, Binaural, Theme interfaces
    ├── tsconfig.json                # Strict TypeScript
    ├── tsconfig.app.json            # App-specific TS config with path aliases
    ├── vite.config.ts               # Vite + TailwindCSS + PWA + path aliases
    ├── package.json
    ├── .env.example
    ├── .env                         # Generated (not committed)
    └── .gitignore
```

## Component Dependency Graph

```
App.tsx
├── Layout (Header + Footer + PWAPrompt + DevToolsPanel + Celebration)
│   ├── Logo (custom SVG)
│   ├── ThemeToggle (Sun/Moon/Monitor icons)
│   ├── SaveDialog (modal)
│   ├── LoadMenu (dropdown)
│   ├── SessionCompleteCelebration (animated overlay on focus session finish)
│   ├── PWAPrompt (install + update toasts)
│   └── DevToolsPanel (dev only)
├── LandingPage
│   ├── HeroIllustration (inline SVG)
│   └── Feature cards (Lucide icons)
├── MixerPage
│   ├── BinauralBar (frequency presets + toggle)
│   │   └── BinauralWaveform (animated canvas visualization)
│   ├── ActiveMixBar (category-colored chips for active sounds)
│   ├── SoundSuggestions (complementary sound recommendations)
│   ├── AudioVisualizer (32-bar frequency spectrum, canvas)
│   ├── SoundGrid
│   │   ├── Category filter tabs
│   │   └── SoundTile (x21)
│   │       ├── SoundIcon (custom SVG per sound)
│   │       └── Volume slider (custom CSS)
│   ├── MasterVolume (global slider + mute)
│   ├── ScenePresets (6 curated scenes)
│   ├── SleepTimer (countdown → fade-out → auto-stop)
│   └── PomodoroTimer
│       └── TimerRing (SVG progress circle)
├── StatsPage
│   ├── DailyGoalCard (animated progress ring + goal settings)
│   ├── AchievementsSection (9 milestone badges with custom SVGs)
│   ├── Weekly chart (bar chart)
│   └── Top sounds leaderboard
├── DataPage (export/import/clear localStorage)
├── PrivacyPage (static content)
└── NotFoundPage (custom 404 illustration)
```

## State Architecture

```
Zustand Store (mixerStore)
├── sounds: Record<string, { active: boolean, volume: number }>  (21 sounds)
├── masterVolume: number (0-1)
├── binaural: { active: boolean, preset: alpha|beta|theta|delta, baseFrequency, beatFrequency }
├── savedMixes: SavedMix[] (up to 5, persisted to localStorage)
└── actions: toggleSound, setSoundVolume, setMasterVolume, setBinaural, toggleBinaural,
             saveMix, loadMix, deleteMix, muteAll, stopAll
```

## Audio Architecture

```
AudioContext
├── GainNode (Master Volume — controlled by masterVolume state)
│   ├── GainNode (Sound 1) ← AudioBufferSourceNode (generated or loaded .mp3, looped)
│   ├── GainNode (Sound 2) ← AudioBufferSourceNode
│   └── ... (up to 21 simultaneous sounds)
│
├── GainNode (Binaural Master, volume 0.15)
│   ├── OscillatorNode (Left ear: base freq) → StereoPanner (-1)
│   └── OscillatorNode (Right ear: base + beat freq) → StereoPanner (+1)
│
├── AnalyserNode (fftSize: 256, smoothing: 0.8 — feeds AudioVisualizer canvas)
│
└── Destination (speakers/headphones)

Route: MasterGain → AnalyserNode → Destination
```

## Key Technical Decisions

1. **Programmatic audio over MP3 files:** All 21 sounds are generated using Web Audio API algorithms. Rain uses filtered noise with random "drop" impulses, wind uses amplitude-modulated pink noise, piano uses additive synthesis, etc. MP3 files are loaded if available but not required.
2. **Zustand over Context:** Mixer state is complex (21 sounds, timer, binaural) and needs fine-grained subscriptions to avoid re-renders.
3. **localStorage for persistence:** Saves mixes, last session state, and theme preference. Simple and sufficient for the MVP.
4. **Inline SVGs over icon fonts:** All 21 sound icons are custom SVGs as React components — better control, animatable, accessible.
5. **No backend needed:** Everything runs client-side. Zero data collection, zero cookies, zero tracking.
6. **PWA with Workbox:** `vite-plugin-pwa` generates a service worker that precaches all assets (JS, CSS, HTML, fonts, SVGs). The app works fully offline after first visit. Auto-update with user notification when new version is deployed.
