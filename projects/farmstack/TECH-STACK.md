# FarmStack — Technology Stack

> Phase 4 completed: 2026-02-17

---

## Platform Decision

**React (Vite) + TypeScript** — selected because:
- FarmStack is a browser game (SPA), not a content site — no SSR/SEO needed for game itself
- Game logic is entirely client-side (crop timers, inventory, farm state)
- Vite provides instant HMR for fast game development iteration
- React SPA deploys to Vercel as a static site — $0 infrastructure

## Core Stack

| Technology | Package | Purpose |
|-----------|---------|---------|
| Framework | React 18 + Vite | SPA game shell |
| Language | TypeScript (strict) | Type safety |
| Styling | TailwindCSS | UI components |
| State Management | Zustand | Game state (inventory, crops, zones, gold) |
| Animations | Framer Motion | UI animations (modals, floats, confetti) |
| Database | Supabase (optional) | Account sync, leaderboard |
| Payments | Stripe Checkout | Cosmetic IAP, FarmStack+ subscription |
| Icons | Lucide React | UI icons |
| Fonts | @fontsource/fredoka, @fontsource/dm-sans | Typography (no CDN) |
| Validation | Zod | Farm code validation, API inputs |

## Game Architecture

### Crop Timer System
- Timers use real clock time: `plantedAt` timestamp + `duration` ms
- Progress: `(Date.now() - plantedAt) / duration`
- `useInterval` hook polls every 5 seconds for crop updates
- On tab focus, recalculate all states for elapsed time

### Save System (localStorage)
```ts
interface FarmSave {
  version: number;
  farmName: string;
  level: number;
  xp: number;
  gold: number;
  unlockedZones: number;
  plots: PlotState[];
  inventory: Record<CropType, number>;
  questProgress: QuestProgress;
  lastVisit: number;
}
```
Zustand persist middleware handles localStorage sync automatically. Farm code = compressed base64 subset.

## Infrastructure

| Component | Service | Cost |
|-----------|---------|------|
| Hosting | Vercel static SPA | Free |
| Database | Supabase free tier | Free |
| Payments | Stripe | 2.9% + $0.30 |
| Domain | Cloudflare | $1/mo |

**Total: ~$1/mo at any scale up to 100K MAU**

## TypeScript Config
- `strict: true` — always
- No `any` types — all crop state, game logic, and API interactions fully typed
