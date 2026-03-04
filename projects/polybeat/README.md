# PolyBeat

> A browser-based rhythm game where you tap to procedurally generated beats -- play instantly with zero install, climb daily leaderboards, and share your high scores like Wordle.

**Status:** Phase 6 COMPLETE -- Reviewed and ready for launch

## Quick Start

```bash
cd projects/polybeat/app
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. That's it -- the game works immediately with zero configuration.

## How to Play

1. Click **Play Now** or choose the **Daily Challenge**
2. Press **Start** when you're ready
3. Hit falling notes as they reach the glowing line:
   - **Easy mode:** Keys `D` and `F` (2 lanes)
   - **Medium/Hard mode:** Keys `D`, `F`, `J`, `K` (4 lanes)
   - **Mobile:** Tap the lane columns directly
4. Timing grades: Perfect (30ms), Great (60ms), Good (100ms), Miss
5. Build combos for score multipliers (up to 4x at 40+ combo)
6. Share your score card after each round

## Features (MVP)

- Procedural beat generation from seed codes (same seed = same level)
- 4-lane falling note gameplay on HTML5 Canvas at 60fps
- Web Audio API synthesized sounds (kick, snare, hi-hat, synth bass)
- 3 difficulty modes: Easy, Medium, Hard
- Daily Challenge with shared global seed
- Shareable score cards with seed codes
- Hit detection with Perfect/Great/Good/Miss grading
- Combo multiplier system
- Score grading: S/A/B/C/D
- Responsive design (mobile touch + desktop keyboard)
- Cookie consent banner (GDPR compliant)
- Privacy policy page
- Mock leaderboard (connect Supabase for live data)
- Dark-mode-only visual design with neon accents

## Tech Stack

- **Framework:** React 19 + Vite 7 + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 with custom theme
- **State:** Zustand for game settings
- **Animation:** Framer Motion for UI, Canvas 2D for gameplay
- **Audio:** Web Audio API (oscillator-based, no samples)
- **Fonts:** Orbitron, Space Grotesk, Inter, JetBrains Mono (via @fontsource)
- **Icons:** Lucide React

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `VITE_APP_URL` | `http://localhost:5173` | No | App base URL |
| `VITE_SUPABASE_URL` | `http://127.0.0.1:54321` | No | Supabase URL for leaderboards |
| `VITE_SUPABASE_ANON_KEY` | (empty) | No | Supabase anon key |
| `VITE_DEMO_MODE` | `true` | No | Use mock leaderboard data |

The game runs 100% client-side. Supabase is optional (only needed for live leaderboards). With `VITE_DEMO_MODE=true`, mock leaderboard data is shown.

## Build

```bash
npm run build      # Production build to dist/
npm run preview    # Preview production build
npx tsc --noEmit   # Type check only
```

## Project Structure

```
app/
  src/
    components/         # Shared UI (Button, Card, Badge, NavBar, Footer, etc.)
      icons/            # SVG logo and score pattern components
    pages/              # Route pages (Landing, Play, Leaderboard, Privacy, NotFound)
    game/               # Game engine (zero React deps in core)
      engine/           # GameEngine, BeatGenerator, AudioEngine, Renderer, ScoreManager
      GameCanvas.tsx     # React bridge to canvas game engine
    stores/             # Zustand state (gameStore)
    lib/                # Utils, constants, seedrandom
    types/              # TypeScript types (game.ts)
    hooks/              # Shared hooks (useLocalStorage, useConsent)
```

## Architecture

The game engine is pure TypeScript with no React dependencies:
- `GameEngine.ts` -- main game loop, coordinates all subsystems
- `BeatGenerator.ts` -- seed-based deterministic level generation
- `AudioEngine.ts` -- Web Audio API synthesis (kick, snare, hi-hat, synth)
- `Renderer.ts` -- Canvas 2D rendering (lanes, notes, particles, HUD)
- `ScoreManager.ts` -- hit detection, scoring, combo tracking

React handles routing, UI pages, and the `GameCanvas.tsx` bridge component that mounts/unmounts the engine.

## Idea Overview
- **Problem:** Rhythm games are beloved but all require downloads/installs. Browser casual games are surging (+399% YoY) but no polished browser rhythm game exists.
- **Solution:** Zero-install browser rhythm game with procedural beats, daily challenges, and Wordle-style score sharing.
- **Target Audience:** Casual gamers 16-35 who play Wordle/browser games daily.
- **Startup Cost:** $0 (client-side game engine, Supabase free tier, Vercel hosting)
- **Score:** 9/10

## Status Checklist
- [x] Phase 1: Ideation
- [x] Phase 2: Market Research & Validation
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Feature Planning
- [x] Phase 5: Development
- [x] Phase 6: Review
