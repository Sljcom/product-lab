# PolyBeat — Project Architecture

## Directory Layout (Actual Implementation)

```
projects/polybeat/
├── README.md                    # Project overview, status, setup instructions
├── MARKET-ANALYSIS.md           # Competitors, market size, trends
├── MONETIZATION.md              # Revenue plan, costs, projections
├── PERSONAS.md                  # User personas and simulated journeys
├── FEATURES.md                  # MoSCoW feature list
├── USER-FLOW.md                 # Step-by-step user journey
├── DESIGN.md                    # Visual design direction
├── TECH-STACK.md                # Technology choices
├── STRUCTURE.md                 # This file
│
└── app/                         # Application source code
    ├── index.html               # Entry HTML with OG meta tags
    ├── package.json             # Dependencies
    ├── tsconfig.json            # TypeScript config (strict: true)
    ├── tsconfig.app.json        # App-specific TS config with path aliases
    ├── tsconfig.node.json       # Node TS config for Vite
    ├── vite.config.ts           # Vite configuration with TailwindCSS v4
    ├── eslint.config.js         # ESLint configuration
    ├── .env.example             # Environment variables template
    ├── .env                     # Local env (not committed)
    ├── .gitignore
    │
    ├── public/
    │   └── favicon.svg          # PolyBeat favicon (hexagon + gradient)
    │
    └── src/
        ├── main.tsx             # App entry point (BrowserRouter + StrictMode)
        ├── App.tsx              # Router + layout wrapper
        ├── index.css            # TailwindCSS v4 + @theme (colors, fonts)
        │
        ├── components/          # Shared UI components
        │   ├── Button.tsx       # Button (primary/secondary/ghost, sm/md/lg)
        │   ├── Card.tsx         # Dark elevated card (glow variants)
        │   ├── Badge.tsx        # Status/grade badges (6 colors)
        │   ├── NavBar.tsx       # Top nav (hidden during gameplay)
        │   ├── Footer.tsx       # Footer (hidden during gameplay)
        │   ├── CookieConsent.tsx # GDPR cookie banner
        │   ├── DevToolsPanel.tsx # Dev-only toolbar (null in prod)
        │   └── icons/
        │       └── Logo.tsx     # SVG logo/wordmark
        │
        ├── pages/               # Route pages
        │   ├── Landing.tsx      # Hero + how-it-works + seed section
        │   ├── Play.tsx         # Mode select + gameplay + results
        │   ├── Leaderboard.tsx  # Daily leaderboard (mock data)
        │   ├── Privacy.tsx      # Privacy policy
        │   └── NotFound.tsx     # 404 (broken rhythm SVG)
        │
        ├── game/                # Game engine (pure TS, no React)
        │   ├── GameCanvas.tsx   # React bridge component
        │   └── engine/
        │       ├── GameEngine.ts      # Main loop + input handling
        │       ├── BeatGenerator.ts   # Seed-based level generation
        │       ├── AudioEngine.ts     # Web Audio synthesis
        │       ├── Renderer.ts        # Canvas 2D + particles + HUD
        │       └── ScoreManager.ts    # Hit detection + scoring
        │
        ├── stores/
        │   └── gameStore.ts     # Zustand: difficulty, volume, results
        │
        ├── lib/
        │   ├── constants.ts     # Routes, configs, scoring, colors
        │   ├── seedrandom.ts    # PRNG + daily seed helpers
        │   └── utils.ts         # Formatters + randomSeed + clamp
        │
        └── types/
            └── game.ts          # Note, HitGrade, LevelConfig, GameScore, etc.
```

## Architecture

Game engine is pure TypeScript (zero React deps). React wraps it via GameCanvas.tsx bridge.

### Data Flow

```
Input (keyboard D/F/J/K or touch) → GameEngine.handleInput()
  → ScoreManager.judgeHit() → AudioEngine.playLaneSound() + Renderer.addHitEffect()
  → gameLoop (requestAnimationFrame) → Renderer.render()
  → Level complete → ScoreManager.getFinalScore() → callback → Play.tsx results
```

### State

| State | Location | Reason |
|-------|----------|--------|
| Game state (notes, score, combo) | GameEngine class | 60fps performance |
| Settings (difficulty, volume) | Zustand gameStore | Shared across pages |
| Play mode (menu/playing/results) | useState in Play.tsx | Page-local |
| Cookie consent | localStorage | GDPR persistence |
