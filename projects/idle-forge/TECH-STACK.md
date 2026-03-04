# Tech Stack: IdleForge

## Platform Decision
**React (Vite + TypeScript)** — This is a single-page application game with no SEO needs. Users play the game, not read content. No server-side rendering needed.

## Core Stack

| Technology | Purpose | Why |
|-----------|---------|-----|
| **React 18** | UI framework | Component model for HUD/menus, Vite for fast dev, industry standard |
| **Vite** | Build tool | Fast HMR, excellent TS support, small bundle size |
| **TypeScript (strict)** | Language | Type safety for game logic, crafting recipes, resource systems |
| **Canvas 2D** | Game rendering | Direct pixel control for forge visualization, particles, animations. HTML would be too slow for particle effects and real-time rendering. |
| **TailwindCSS** | Styling (UI) | Rapid styling for landing page, HUD overlays, menus. Not used inside Canvas. |
| **clsx** | Class management | Dynamic classes for button states, active tabs, responsive layouts |

## Game Engine (Custom, No Framework)

| Module | Purpose |
|--------|---------|
| `GameEngine.ts` | Main game loop (requestAnimationFrame), tick-based progression, idle calculation |
| `ResourceManager.ts` | Ore/ingot/component/equipment inventories, production rates, storage caps |
| `CraftingSystem.ts` | Recipe definitions, crafting queue, multi-step chain logic, completion callbacks |
| `OrderSystem.ts` | Adventurer generation, order difficulty scaling, deadline tracking, rewards |
| `UpgradeSystem.ts` | Upgrade definitions, cost curves, effect application, unlock conditions |
| `PrestigeSystem.ts` | Reset logic, prestige currency (Forge Stars), skill tree, permanent multipliers |
| `DailyChallenge.ts` | Seed-based deterministic scenario generation, timer, scoring, share card |
| `Renderer.ts` | Canvas 2D rendering — mines, furnaces, workbenches, particles, HUD elements |
| `AudioEngine.ts` | Web Audio API — synthesized forge sounds, ambient, SFX, volume control |
| `SaveManager.ts` | localStorage saves, cloud sync (Supabase), export/import JSON, offline progress calc |

**Why custom engine, not Phaser/PixiJS?** Idle games are rendering-light (no physics, no complex sprites, no tilemap). A custom Canvas renderer is simpler, smaller (~5KB vs 500KB+ for Phaser), and gives full control over the idle-specific rendering needs (resource counters, progress bars, particles).

## Backend & Services

| Service | Purpose | Tier |
|---------|---------|------|
| **Supabase** | Auth, database (leaderboards, cloud saves, profiles) | Free tier (50K auth users, 500MB DB) |
| **Vercel** | Hosting & CDN | Free tier (100GB bandwidth) |
| **Cloudflare** | DNS & additional CDN | Free tier |

### Supabase Schema (Planned)
- `profiles` — user_id, display_name, prestige_level, total_gold, created_at
- `daily_scores` — user_id, challenge_date, score, orders_completed, time_taken, created_at
- `cloud_saves` — user_id, save_data (JSONB), updated_at
- `blueprints` — id, user_id, name, config (JSONB), likes, created_at (post-MVP)

## State Management

| Scope | Solution |
|-------|----------|
| Game state (resources, upgrades, crafting) | Custom game engine with tick-based updates. Game state lives in the engine, not React. |
| UI state (menus, modals, settings) | Zustand — lightweight, no boilerplate, persists settings to localStorage |
| Server state (leaderboards, cloud saves) | TanStack Query — caching, background refetch, optimistic updates |
| Save persistence | localStorage (primary) + Supabase (cloud sync for logged-in users) |

## Libraries

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | UI framework |
| `react-router-dom` | Client-side routing (landing, game, leaderboard, settings, privacy) |
| `zustand` | UI state management + settings persistence |
| `@tanstack/react-query` | Server state (leaderboards, cloud saves) |
| `@supabase/supabase-js` | Supabase client (auth, database) |
| `lucide-react` | Icon library |
| `clsx` | Dynamic class names |
| `framer-motion` | Page transitions, UI animations |
| `@fontsource/cinzel` | Heading font |
| `@fontsource/inter` | Body font |
| `@fontsource/jetbrains-mono` | Monospace number font |

## TypeScript Configuration
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "forceConsistentCasingInFileNames": true
  }
}
```
- **No `any`** — game state, recipes, and resources are fully typed
- **Zod** for runtime validation at system boundaries (save file import, API responses)

## Performance Considerations
- **Canvas rendering** at 30fps (idle games don't need 60fps)
- **Idle calculation** runs on page focus (calculate offline progress from saved timestamp)
- **Lazy load** leaderboard and settings routes
- **Tree-shake** lucide-react icons (only import used icons)
- **Service Worker** for offline support (PWA-ready)
- **Target bundle size:** < 200KB gzipped (game engine + UI)

## Local Development
```bash
# Clone and install
git clone <repo>
cd idle-forge/app
npm install

# Start Supabase (for leaderboards/auth — optional for solo play)
supabase start

# Generate .env from .env.example with local Supabase keys
# Start dev server
npm run dev
# Open http://localhost:5173
```

The game is **fully playable without Supabase** — solo play uses localStorage only. Supabase is only needed for leaderboards and cloud saves.
