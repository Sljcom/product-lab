# PolyDuel

> A fast-paced competitive browser puzzle game where players race to clear geometric patterns in real-time 1v1 and battle royale modes, with daily challenges and global leaderboards.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development (MVP built — solo play + multiplayer server)
- [x] Phase 6: Review (completed 2026-02-15)

## Development Status

### Completed
- [x] Shared game logic (pieces, board, collision, clearing, scoring, seeded RNG, 7-bag)
- [x] Canvas renderer (60fps, ghost piece, grid lines, cell highlights)
- [x] Game loop (auto-drop, lock delay, DAS auto-repeat)
- [x] Keyboard input (arrows/WASD, space, Z/X, C/Shift)
- [x] Touch input (swipe to move, tap to rotate, swipe down to drop)
- [x] Game state management (Zustand with selective subscriptions)
- [x] Piece preview (next 3 pieces + hold)
- [x] Game HUD (score, level, lines, time, combo)
- [x] Landing page with hero + how-it-works
- [x] Menu page with play modes
- [x] Game page with game over overlay
- [x] Daily challenge page
- [x] Privacy policy page (GDPR)
- [x] Cookie consent banner (GDPR)
- [x] Socket.IO game server with matchmaking
- [x] Match management (create, input processing, garbage, forfeit)
- [x] ELO-based ranked matchmaking

### Remaining (Phase 6 + post-launch)
- [ ] Connect client to WebSocket server for real-time 1v1
- [ ] Daily challenge leaderboard (Supabase integration)
- [ ] User accounts (Supabase Auth)
- [ ] Cosmetics system
- [ ] Battle pass
- [ ] Battle royale mode

## Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Setup
```bash
cd projects/polyduel/app

# Install all dependencies (workspaces)
npm install

# Copy environment template
cp .env.example client/.env.local

# Start the game server
npm run dev:server

# In another terminal, start the client
npm run dev:client
```

### Environment Variables
```
VITE_WS_URL=http://localhost:3001          # WebSocket server URL
VITE_SUPABASE_URL=https://xxx.supabase.co  # Supabase project URL
VITE_SUPABASE_ANON_KEY=eyJ...              # Supabase anon key
PORT=3001                                   # Game server port
CLIENT_URL=http://localhost:3000            # Allowed CORS origin
```

### Type Checking
```bash
# Check all packages
npx tsc --noEmit --project shared/tsconfig.json
npx tsc --noEmit --project client/tsconfig.json
npx tsc --noEmit --project server/tsconfig.json
```

## Architecture

```
app/
├── shared/    # Game logic (types, board, pieces, scoring, RNG)
├── client/    # React + Vite + TailwindCSS + Canvas
└── server/    # Node.js + Socket.IO (matchmaking, matches)
```

- **Client:** React SPA with Canvas game rendering, Zustand state, touch + keyboard input
- **Server:** Socket.IO for real-time matchmaking and game state sync
- **Shared:** Identical game logic on both sides for fair play and anti-cheat

## Origin
Brainstormed during Phase 1 ideation cycle on 2026-02-15. Score: 8/10.
Won Selection Gate vs Gaming Together (8.00 vs 6.80) — lower complexity, daily engagement loop, solo play value.

## Budget
- **Startup cost:** $10-15 (domain)
- **Monthly:** $0 (free tier: Vercel + Fly.io + Supabase)
