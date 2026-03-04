# FarmStack

> A free, no-install browser farming game — plant, harvest, unlock new zones, complete daily quests, and share your farm with friends. Cozy, honest fun without the aggressive monetization.

## Status
- [x] Phase 1: Ideation (Score: 7.5/10)
- [x] Phase 2: Market Research — ALL GATES PASS (2026-02-17)
- [x] Phase 3: Persona Testing — ALL GATES PASS (5/5 try, 4/5 regular, 3/5 pay) (2026-02-17)
- [x] Phase 4: Design & Features — ALL GATES PASS (2026-02-17)
- [x] Phase 5: Development — COMPLETE (2026-02-17) — TypeScript 0 errors, prod build ✓
- [x] Phase 6: Review — COMPLETE (2026-02-17) — Score: 8.0/10

## Problem
Mobile farming games (Hay Day, Township, FarmVille 3) have ruined the genre with energy timers, pay-to-skip, and constant upsell prompts. Players who just want to tend a virtual farm for 5-10 minutes get manipulated at every turn. Browser alternatives are dated Flash-era remnants. There's no modern, clean, no-install farming game that respects the player.

## Solution
FarmStack is a cozy incremental farming browser game where players plant seeds, harvest crops, craft goods, unlock new farm zones, and complete daily quests. All core gameplay is free — monetization is cosmetic-only (premium seed packs, decorations, unique crop varieties). No energy timers. No time gates. Just satisfying farming.

## Target Audience
- Casual gamers aged 20-40 who enjoyed early FarmVille but were pushed away by monetization
- Stardew Valley fans who want a lighter browser alternative
- Office workers seeking a relaxing 5-minute distraction

## Key Differentiators
- **No install:** Play directly in browser, no app store required
- **No energy timers / time gates:** Plant and harvest at your own pace
- **Cosmetic-only monetization:** Never pay to progress faster — only for aesthetics
- **Daily quests:** Fresh goals every day to keep returning
- **Farm codes:** Share your farm layout with friends

## Quick Start

```bash
cd projects/farmstack/app
npm install
npm run dev
```

Open http://localhost:5173 (or next available port).

**No backend required** — all game state is stored in localStorage.

## Tech Stack

- React 18 + Vite + TypeScript (strict)
- TailwindCSS with custom FarmStack theme (meadow-green, harvest-gold, soil-brown)
- Zustand for game state with localStorage persistence
- Framer Motion for animations
- Lucide React for icons
- @fontsource/nunito + @fontsource/inter + @fontsource/dm-mono (no CDN)

## Features Built (Phase 5)

- **Farm grid** — 4×4 plots per zone, 3 unlockable zones (Starter, River, Meadow)
- **5 starter crops** — Carrot (2min), Tomato (4min), Wheat (5min), Strawberry (6min), Corn (8min)
- **8 crafting recipes** — Tomato Sauce, Berry Jam, Flour, Bread, Cornmeal, Popcorn, Carrot Soup, Strawberry Shortcake
- **Daily quests** — 3 quests/day, deterministic (seeded random), refresh at midnight
- **Market panel** — Fluctuating daily sell prices, buy seeds
- **Inventory/Barn panel** — See + sell all crops and goods
- **Zone unlock system** — Unlock River Zone (30 harvests), Meadow (80 harvests)
- **GDPR cookie consent** — Accept/Reject equally visible, localStorage consent tracking
- **Privacy policy** at /privacy
- **About page** at /about
- **404 page** with scarecrow illustration
- **Custom SVG illustrations** — Logo, all 5 crop icons, empty basket, lost scarecrow
- **Mobile-responsive** — Tab bar on mobile, 3-column grid on desktop

## Environment Variables

None required for MVP. The game runs entirely client-side with no API keys.
