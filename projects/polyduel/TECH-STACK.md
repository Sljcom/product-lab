# Tech Stack: PolyDuel

## Platform
- **Type:** Web (no SSR) — SPA game, no SEO needed for gameplay
- **Skills File:** `skills/react.md`
- **Rationale:** PolyDuel is a real-time interactive game. SEO only matters for the landing page (which can be a static page within the SPA). The game itself runs entirely client-side with WebSocket communication. React + Vite gives us the fastest build times, smallest bundle, and simplest deployment for a game SPA.

## Frontend
- **Framework:** React 19 + Vite + TypeScript
- **Styling:** TailwindCSS + clsx
- **State Management:**
  - `useState` for component-local state
  - Zustand for game state (board, score, combo, match status) — needs to be fast and granular
  - No TanStack Query needed — game state comes via WebSocket, not REST APIs
- **Routing:** React Router (landing, menu, game, profile, privacy — 5-6 routes)
- **TypeScript:** `strict: true`, `noUncheckedIndexedAccess: true`, no `any`, no `unknown`
- **Game Rendering:** HTML Canvas (via `<canvas>` element) for the game board — DOM rendering would be too slow for 60fps game updates. React manages UI chrome (menus, HUD, overlays); Canvas handles the actual puzzle grid.

## Real-Time Multiplayer
- **Protocol:** WebSocket (Socket.IO)
- **Server:** Node.js + Socket.IO server (separate from frontend)
- **Architecture:**
  - **Client sends:** player moves (piece placement, rotation, drop)
  - **Server processes:** validates moves, calculates clears/combos, generates garbage for opponent, broadcasts state
  - **Server is authoritative:** prevents cheating by validating all moves server-side
  - Typical message frequency: 5-15 messages/second per player
- **Matchmaking:** Server-side queue with ELO-based pairing (post-MVP: separate casual/ranked queues)
- **Reconnection:** Session ID stored in sessionStorage. On disconnect, client auto-reconnects and resumes match state from server within 15-second window.

## Backend / Database
- **Database:** Supabase (PostgreSQL)
  - User accounts & profiles
  - Match history & stats
  - Daily challenge leaderboards
  - ELO ratings
  - Cosmetic inventory
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Payments:** None at launch. Stripe integration planned for month 2-3 (battle pass, cosmetics).

## Infrastructure
- **Frontend Hosting:** Vercel (free tier) — static SPA deployment
- **Game Server Hosting:** Fly.io or Railway (free tier) — WebSocket server needs persistent connections
- **CDN:** Vercel Edge (automatic with Vercel deployment)
- **Domain:** polyduel.io or polyduel.gg ($10-15)

## Key Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| `react` | UI framework | 19.x |
| `react-dom` | React DOM renderer | 19.x |
| `react-router-dom` | Client-side routing | 7.x |
| `socket.io-client` | WebSocket client | 4.x |
| `zustand` | Game state management | 5.x |
| `clsx` | Conditional CSS classes | 2.x |
| `tailwindcss` | Utility-first CSS | 4.x |
| `@tailwindcss/vite` | Tailwind Vite plugin | 4.x |
| `zod` | Runtime type validation | 3.x |
| `@supabase/supabase-js` | Supabase client | 2.x |

### Game Server Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| `socket.io` | WebSocket server | 4.x |
| `express` | HTTP server (health checks, static) | 4.x |
| `zod` | Message validation | 3.x |
| `@supabase/supabase-js` | Database access | 2.x |

## Monorepo Structure

The project uses a simple workspace structure (no Turborepo needed at this scale):

```
app/
├── client/          # React + Vite SPA (frontend)
├── server/          # Node.js + Socket.IO (game server)
├── shared/          # Shared types and game logic
└── package.json     # Workspace root
```

**Why monorepo:** Game logic (piece generation, collision detection, clearing rules, combo calculation, garbage generation) must be identical on client and server. Shared package avoids duplication and drift.

## Estimated Cost

| Item | Startup | Monthly |
|------|---------|---------|
| Domain (.io or .gg) | $10-15 | — |
| Vercel (frontend) | $0 | $0 (free tier) |
| Fly.io (game server) | $0 | $0 (free tier: 3 shared VMs, 256MB each) |
| Supabase (database) | $0 | $0 (free tier: 50K MAU, 500MB, 2 Edge Functions) |
| **Total** | **$10-15** | **$0** |
| **At scale (10K MAU)** | — | **$5-25** (may need Fly.io paid for more memory) |
| **Max Investment** | — | **< $1,000 total** |

## Rationale

1. **React + Vite over Next.js:** No SSR needed — this is a game SPA. Vite gives faster builds and HMR. Simpler deployment (static files). No server-side rendering overhead.

2. **Canvas over DOM for game board:** 60fps puzzle animations with particle effects, smooth piece movement, and visual feedback require Canvas performance. DOM rendering with CSS transitions would jank at this speed. React handles all non-game UI (menus, modals, HUD).

3. **Socket.IO over raw WebSocket:** Automatic reconnection, room management, event namespacing, and fallback to long-polling. Well-documented, battle-tested for real-time games. The abstraction overhead is negligible for our message frequency.

4. **Zustand over Context for game state:** Game state updates at 60fps (piece position, board state, score). Context would cause unnecessary re-renders across the component tree. Zustand's selector-based subscriptions only re-render what changed.

5. **Supabase over Firebase:** Free tier is generous (50K MAU), PostgreSQL is more powerful than Firestore for leaderboard queries (sorting, ranking, aggregation), and auth is built-in. Matches our existing stack from other projects.

6. **Monorepo with shared game logic:** Server-authoritative architecture requires identical game rules on both sides. Shared package ensures a single source of truth for: collision detection, clearing rules, combo calculations, piece generation (seeded RNG for fairness), and garbage generation formulas.
