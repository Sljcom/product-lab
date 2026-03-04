# FocusDrift — Tech Stack

## Platform Decision

**React + Vite + TypeScript** (SPA, no SSR needed)

**Rationale:** FocusDrift is a single-page application with no SEO requirements beyond the landing page. All user interaction happens in the mixer. The app doesn't need server-side rendering — it's a tool you use once you're there, not a content site you discover through Google. Vite provides fast HMR for development and optimized builds.

## Stack Overview

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 18+ | Component model, hooks, ecosystem |
| **Build Tool** | Vite 6+ | Fast dev server, optimized builds, tree-shaking |
| **Language** | TypeScript (strict) | Type safety, no `any` |
| **Styling** | TailwindCSS 4+ | Utility-first, design system tokens, dark mode |
| **Class Management** | clsx | Clean conditional classnames |
| **Icons** | Lucide React | Consistent outline icons, tree-shakeable |
| **Fonts** | @fontsource/dm-sans, @fontsource/inter, @fontsource/jetbrains-mono | Self-hosted, no CDN |
| **Animations** | Framer Motion | Page transitions, modal animations, staggered fades |
| **Audio** | Web Audio API (native) | Low-latency mixing, gain nodes, binaural oscillators |
| **State** | Zustand | Global state for mixer, timer, settings |
| **Storage** | localStorage | Persist mixes, settings, theme preference |
| **PWA** | vite-plugin-pwa | Service worker, offline caching, installability |
| **Routing** | React Router 7 | Landing, Mixer, Privacy pages |
| **Hosting** | Vercel | Free tier, global CDN, automatic HTTPS |

## Audio Architecture

### Web Audio API Graph

```
AudioContext
├── GainNode (Master Volume)
│   ├── GainNode (Sound 1: Rain) ← AudioBufferSource (rain.mp3, loop)
│   ├── GainNode (Sound 2: Café) ← AudioBufferSource (cafe.mp3, loop)
│   ├── GainNode (Sound 3: Fire) ← AudioBufferSource (fire.mp3, loop)
│   └── ... (up to 20 simultaneous sounds)
│
├── GainNode (Binaural Master)
│   ├── OscillatorNode (Left ear: base frequency, e.g. 200Hz) → StereoPanner (-1)
│   └── OscillatorNode (Right ear: base + beat frequency, e.g. 210Hz) → StereoPanner (+1)
│
└── Destination (speakers/headphones)
```

### Audio File Strategy
- Format: MP3 (wide support, good compression)
- Quality: 128kbps for free tier, 320kbps files available for premium
- Duration: 60-120 second loops, seamlessly loopable (crossfade at boundaries)
- Size: ~1-2MB per sound (20 sounds = ~30MB total, loaded on demand)
- Source: Freesound.org (royalty-free) or original recordings
- Caching: Service worker caches loaded sounds for offline use

## Database (Future — Community Features)

When community recipes are added (Should Have):
- **Supabase** (PostgreSQL) for recipe storage, user auth, upvotes
- **Schema:** users, recipes (sound_config JSON, name, description, plays, upvotes), user_favorites
- Not needed for MVP — all storage is localStorage

## Project Structure

```
projects/focus-drift/app/
├── public/
│   ├── sounds/                    # Audio files (.mp3)
│   │   ├── nature/
│   │   ├── urban/
│   │   ├── ambient/
│   │   ├── music/
│   │   └── focus/
│   ├── favicon.svg
│   └── manifest.json              # PWA manifest
├── src/
│   ├── main.tsx                   # App entry
│   ├── App.tsx                    # Router setup
│   ├── index.css                  # Tailwind directives, custom CSS
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── mixer/
│   │   │   ├── SoundTile.tsx      # Individual sound control
│   │   │   ├── SoundGrid.tsx      # Grid of tiles with category filter
│   │   │   ├── MasterVolume.tsx   # Global volume slider
│   │   │   └── BinauralBar.tsx    # Binaural beats controls
│   │   ├── timer/
│   │   │   ├── PomodoroTimer.tsx  # Timer widget
│   │   │   └── TimerRing.tsx      # Circular progress SVG
│   │   ├── saves/
│   │   │   ├── SaveDialog.tsx     # Save mix modal
│   │   │   └── LoadMenu.tsx       # Dropdown to load saved mixes
│   │   ├── illustrations/
│   │   │   ├── Logo.tsx           # FocusDrift logo SVG
│   │   │   ├── HeroIllustration.tsx
│   │   │   ├── EmptySaves.tsx
│   │   │   └── SoundIcons.tsx     # Custom SVG icons for each sound
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Slider.tsx         # Custom volume slider
│   │   │   ├── Modal.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── CookieConsent.tsx
│   │   └── DevToolsPanel.tsx
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── MixerPage.tsx
│   │   ├── PrivacyPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── hooks/
│   │   ├── useAudioEngine.ts      # Web Audio API management
│   │   ├── usePomodoro.ts         # Timer logic
│   │   ├── useSoundMixes.ts       # Save/load from localStorage
│   │   └── useTheme.ts            # Dark/light mode
│   ├── stores/
│   │   └── mixerStore.ts          # Zustand store for mixer state
│   ├── lib/
│   │   ├── audio.ts               # Audio engine utilities
│   │   ├── sounds.ts              # Sound catalog definition
│   │   └── binaural.ts            # Binaural beat generation
│   └── types/
│       └── index.ts               # Shared TypeScript interfaces
├── tailwind.config.ts             # Custom theme: colors, fonts, spacing
├── tsconfig.json                  # strict: true
├── vite.config.ts
├── package.json
└── .env.example
```

## Security & Privacy

- **Zero data collection** — no analytics, no tracking, no cookies (except consent banner)
- **No API calls** — everything runs client-side
- **No user accounts** for free tier — localStorage only
- **HTTPS enforced** via Vercel
- **CSP headers** configured to prevent XSS
- **No third-party scripts** — all assets self-hosted
- **GDPR compliance:** Cookie consent banner (only needed if analytics added later), privacy policy page
