# IdleForge

> A browser-based idle/clicker game where you build and automate a fantasy forge — mine ores, smelt metals, craft weapons, and fulfill orders from adventurers — with prestige resets, daily leaderboards, and sharable factory blueprints.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

## Problem
Idle games are massive (Cookie Clicker 10M+ players, Block Blast 300M downloads, idle market $2.5B) but most browser idle games are simplistic "click-number-go-up" experiences with no depth. Games like Factorio scratch the automation itch but require hours of active play and cost $30+. No browser-based idle game combines crafting chains + automation logic + social leaderboards + daily challenges in a polished, zero-install package.

## Solution
IdleForge is a browser-based idle/incremental game with a fantasy blacksmith theme. Players mine ores, smelt them into metals, craft weapons and armor using multi-step crafting chains, and fulfill orders from adventurers for gold. Key mechanics:
- **Crafting Chains:** Multi-step production pipelines (ore → ingot → blade → sword → enchanted sword)
- **Automation:** Unlock workers and machines to automate each step
- **Prestige System:** Reset for permanent multipliers, unlocking new tiers and recipes
- **Daily Challenges:** Unique daily seeds with leaderboards (Wordle-style sharing)
- **Blueprint Sharing:** Export/import factory configurations

## Target Audience
- Casual gamers (16-40) who enjoy idle/incremental games
- Office workers playing browser games during downtime
- Fans of crafting/automation mechanics (Factorio, Satisfactory, Stardew Valley)
- People who enjoy optimization puzzles

## Key Differentiator
Unlike Cookie Clicker (pure clicking) or mobile idle games (pay-to-win), IdleForge combines meaningful crafting chains with automation puzzles and social competition — all in a polished browser experience with zero install, zero pay-to-win, and daily challenges that drive viral sharing.

## Quick Start

```bash
# Clone and install
cd projects/idle-forge/app
npm install

# Start the dev server
npm run dev

# Open http://localhost:5173 (or the port Vite assigns)
```

**No external services required.** The game runs 100% in-browser using localStorage for saves. Supabase is optional (only needed for cloud saves and leaderboards).

### Environment Variables

Copy `.env.example` to `.env` — the defaults work for local development:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_APP_URL` | No | App URL (default: http://localhost:5173) |
| `VITE_SUPABASE_URL` | No | Supabase project URL (for cloud saves) |
| `VITE_SUPABASE_ANON_KEY` | No | Supabase anonymous key |
| `VITE_DEMO_MODE` | No | Set to `true` (default) to run without external services |

## Features Built (MVP)

- [x] Core idle game loop with tick-based progression
- [x] 5 ore types (iron, copper, tin, gold, mithril)
- [x] Multi-step crafting chains: ore → ingot → component → equipment
- [x] Order system with adventurer NPCs, deadlines, and rewards
- [x] 9 upgrades across mines, furnaces, workbenches, and workers
- [x] Prestige ("Reforge") system with 5 prestige skills
- [x] Canvas 2D rendering with animated forge, embers, and particles
- [x] Responsive HUD: resource panel, order board, crafting panel, upgrade bar
- [x] localStorage save/load with export/import JSON
- [x] Offline progress calculation
- [x] Polished landing page with animated SVG hero
- [x] Settings page (save management, data export/delete)
- [x] Privacy policy page (GDPR compliant)
- [x] Cookie consent banner
- [x] Custom 404 page with broken anvil illustration
- [x] Leaderboard page (coming soon placeholder)
- [x] Custom logo SVG with animated ember
- [x] Cinzel + Inter + JetBrains Mono typography
- [x] Full dark mode "Warm Industrial Fantasy" aesthetic

## Tech Stack

- React 18 + TypeScript (strict) + Vite
- Custom Canvas 2D game engine (no framework dependency)
- TailwindCSS + clsx for styling
- Framer Motion for page transitions
- Lucide React for icons
- React Router for navigation
- Zustand-ready architecture (stores prepared)
