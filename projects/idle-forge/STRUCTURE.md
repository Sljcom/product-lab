# Project Structure: IdleForge

```
projects/idle-forge/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
└── app/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.ts
    ├── postcss.config.js
    ├── .env.example
    ├── .env                          # Generated from .env.example (gitignored)
    ├── .gitignore
    │
    ├── public/
    │   └── favicon.svg
    │
    ├── supabase/
    │   ├── config.toml
    │   └── migrations/
    │       └── 001_initial_schema.sql  # profiles, daily_scores, cloud_saves tables
    │
    └── src/
        ├── main.tsx                    # App entry point
        ├── App.tsx                     # Router, layout wrapper
        ├── index.css                   # Tailwind imports, global styles, CSS vars
        │
        ├── engine/                     # Pure TypeScript game engine (no React deps)
        │   ├── GameEngine.ts           # Main loop, tick system, idle calculation
        │   ├── ResourceManager.ts      # Resource inventories, production rates, caps
        │   ├── CraftingSystem.ts       # Recipes, crafting queue, chain logic
        │   ├── OrderSystem.ts          # Adventurer generation, orders, rewards
        │   ├── UpgradeSystem.ts        # Upgrade defs, cost curves, effects
        │   ├── PrestigeSystem.ts       # Reset, Forge Stars, skill tree
        │   ├── DailyChallenge.ts       # Seed generation, scenarios, scoring, share card
        │   ├── AudioEngine.ts          # Web Audio API synth sounds
        │   ├── Renderer.ts             # Canvas 2D rendering (mines, furnaces, particles)
        │   ├── SaveManager.ts          # localStorage, cloud sync, import/export
        │   └── types.ts                # Shared engine types (Resource, Recipe, Order, etc.)
        │
        ├── game/                       # React ↔ Engine bridge
        │   ├── GameCanvas.tsx          # Canvas element + engine mounting
        │   ├── useGameEngine.ts        # React hook exposing engine state
        │   └── GameContext.tsx         # Context provider for engine instance
        │
        ├── pages/                      # Route-level page components
        │   ├── Landing.tsx             # Landing page (hero, how it works, CTA)
        │   ├── Play.tsx                # Main game page (canvas + HUD)
        │   ├── DailyChallenge.tsx      # Daily challenge mode wrapper
        │   ├── Leaderboard.tsx         # Daily/all-time/weekly leaderboards
        │   ├── Settings.tsx            # Account, game settings, data export
        │   ├── Privacy.tsx             # Privacy policy page
        │   └── NotFound.tsx            # 404 page
        │
        ├── components/                 # Shared UI components
        │   ├── ui/                     # Generic reusable UI
        │   │   ├── Button.tsx
        │   │   ├── Card.tsx
        │   │   ├── Badge.tsx
        │   │   ├── ProgressBar.tsx
        │   │   ├── Tooltip.tsx
        │   │   ├── Modal.tsx
        │   │   └── Toast.tsx
        │   │
        │   ├── NavBar.tsx              # Top navigation (hidden during gameplay)
        │   ├── Footer.tsx              # Site footer (hidden during gameplay)
        │   ├── Logo.tsx                # Anvil + ember logo SVG
        │   ├── CookieConsent.tsx       # GDPR cookie banner
        │   └── DevToolsPanel.tsx       # Dev-only tools (test seeds, resource injection)
        │
        ├── hud/                        # Game HUD overlay components
        │   ├── TopBar.tsx              # Gold, level, prestige stars, menu
        │   ├── ResourcePanel.tsx       # Left panel: resource inventory
        │   ├── OrderBoard.tsx          # Right panel: adventurer orders
        │   ├── UpgradeBar.tsx          # Bottom: upgrade buttons
        │   ├── CraftingQueue.tsx       # Active crafting progress
        │   └── PrestigeOverlay.tsx     # Full-screen prestige/reforge UI
        │
        ├── features/                   # Feature-specific components
        │   ├── daily/
        │   │   ├── DailyResults.tsx    # Score card, share button, leaderboard
        │   │   └── ShareCard.tsx       # Emoji score card generator
        │   │
        │   ├── leaderboard/
        │   │   ├── LeaderboardTable.tsx # Score table with tabs
        │   │   └── PlayerRow.tsx       # Individual player row
        │   │
        │   └── auth/
        │       ├── LoginModal.tsx      # Login/signup modal
        │       └── useAuth.ts          # Auth state hook (Supabase)
        │
        ├── stores/                     # Zustand stores (UI state only)
        │   ├── useSettings.ts          # Sound, dark mode, preferences
        │   └── useUI.ts               # Modal states, active panel, etc.
        │
        ├── lib/                        # Utilities
        │   ├── supabase.ts             # Supabase client singleton
        │   ├── sounds.ts              # Sound trigger helpers (delegates to AudioEngine)
        │   ├── format.ts              # Number formatting (1000 → 1K, large numbers)
        │   └── constants.ts           # Game balance constants, URLs, config
        │
        └── assets/                     # Static SVG illustrations
            ├── hero-forge.svg          # Landing page hero illustration
            ├── empty-orders.svg        # No orders empty state
            ├── cold-forge.svg          # First-time / unlit forge
            ├── broken-anvil.svg        # 404 illustration
            └── daily-calendar.svg      # Daily challenge not attempted
```

## Architecture Notes

### Separation of Concerns
- **Engine layer** (`engine/`) is pure TypeScript — no React imports, no DOM access (except Canvas). This allows the game to be tested independently and potentially ported to other platforms.
- **Game bridge** (`game/`) connects the engine to React via hooks and context. The engine runs its own loop; React subscribes to state changes.
- **UI layer** (`pages/`, `components/`, `hud/`) is standard React components styled with Tailwind.

### Data Flow
```
User Input → React Event → GameEngine.handleInput()
GameEngine.tick() → State Update → useGameEngine hook → React re-render
GameEngine.save() → SaveManager → localStorage / Supabase
```

### Canvas vs HTML
- **Canvas (engine/Renderer.ts):** Game visualization (mines, furnaces, workbenches, particles, animations). Updated via requestAnimationFrame at 30fps.
- **HTML/React (hud/):** HUD overlay elements (gold counter, resource panel, upgrade buttons, order board). These are React components positioned absolutely over the canvas. Using HTML for these allows standard accessibility (screen readers, keyboard nav) and Tailwind styling.

### Bundle Strategy
- **Landing page:** Lazy-loaded separately — fast initial load for the landing page
- **Game page:** Loaded on "Start Forging" click — includes engine + canvas + HUD
- **Leaderboard/Settings:** Lazy-loaded routes
- Target: < 50KB initial load (landing), < 200KB total (game)
