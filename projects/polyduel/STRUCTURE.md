# Project Structure: PolyDuel

## Architecture Overview

PolyDuel uses a **client-server architecture** with a shared game logic package:

```
┌─────────────────┐     WebSocket      ┌─────────────────┐
│   React Client  │◄──────────────────►│  Game Server     │
│   (Vite SPA)    │   Socket.IO        │  (Node.js)       │
│                 │                     │                  │
│  - UI/Menus     │                     │  - Match mgmt   │
│  - Game canvas  │                     │  - Move validate │
│  - Touch input  │                     │  - State sync    │
│  - Local render │                     │  - Matchmaking   │
└────────┬────────┘                     └────────┬────────┘
         │                                       │
         │  REST (auth, profiles)                │  REST (stats, leaderboards)
         │                                       │
         └──────────────┐   ┌────────────────────┘
                        ▼   ▼
                  ┌─────────────────┐
                  │    Supabase     │
                  │  (PostgreSQL)   │
                  │                 │
                  │  - Users/Auth   │
                  │  - Match history│
                  │  - Leaderboards │
                  │  - ELO ratings  │
                  │  - Cosmetics    │
                  └─────────────────┘
```

**Data flow during a match:**
1. Client captures player input (move, rotate, drop)
2. Client sends move to server via WebSocket
3. Server validates move against game rules (shared logic)
4. Server applies move, calculates clears/combos/garbage
5. Server broadcasts updated state to both players
6. Client renders the new state on canvas (with interpolation for smoothness)

---

## Directory Layout

```
app/
├── package.json                  # Workspace root (npm workspaces)
├── tsconfig.base.json            # Shared TypeScript config
│
├── shared/                       # Shared game logic (used by client AND server)
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts              # Public exports
│       ├── types.ts              # All shared types/interfaces
│       ├── constants.ts          # Game constants (grid size, speeds, timings)
│       ├── pieces.ts             # Polyomino definitions and generation
│       ├── board.ts              # Board state, collision detection, clearing
│       ├── scoring.ts            # Score calculation, combo system
│       ├── garbage.ts            # Garbage block generation/distribution
│       └── rng.ts                # Seeded RNG for fair piece sequences
│
├── client/                       # React + Vite frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── main.tsx              # React entry point
│       ├── App.tsx               # Router setup
│       ├── index.css             # Tailwind imports + global styles
│       │
│       ├── components/           # Shared UI components
│       │   ├── ui/
│       │   │   ├── Button.tsx
│       │   │   ├── Card.tsx
│       │   │   ├── Modal.tsx
│       │   │   └── Spinner.tsx
│       │   └── layout/
│       │       ├── Header.tsx
│       │       └── Footer.tsx
│       │
│       ├── features/             # Feature-specific code (co-located)
│       │   ├── game/             # Core game rendering and input
│       │   │   ├── GameCanvas.tsx       # Canvas-based game board renderer
│       │   │   ├── GameHUD.tsx          # Score, combo, timer overlay
│       │   │   ├── OpponentBoard.tsx    # Smaller opponent board view
│       │   │   ├── GameControls.tsx     # Touch/keyboard controls
│       │   │   ├── PiecePreview.tsx     # Next piece preview
│       │   │   ├── useGameLoop.ts       # requestAnimationFrame game loop
│       │   │   ├── useGameInput.ts      # Keyboard + touch input handler
│       │   │   ├── useGameState.ts      # Zustand game state store
│       │   │   └── renderer.ts          # Canvas drawing functions
│       │   │
│       │   ├── multiplayer/      # WebSocket + matchmaking
│       │   │   ├── MatchResults.tsx     # Post-match screen
│       │   │   ├── Matchmaking.tsx      # Finding opponent UI
│       │   │   ├── useSocket.ts         # Socket.IO connection hook
│       │   │   └── useMatch.ts          # Match state management
│       │   │
│       │   ├── daily/            # Daily challenge mode
│       │   │   ├── DailyChallenge.tsx   # Daily puzzle screen
│       │   │   ├── DailyLeaderboard.tsx # Today's leaderboard
│       │   │   └── DailyShareCard.tsx   # Share result component
│       │   │
│       │   ├── auth/             # Authentication
│       │   │   ├── AuthModal.tsx        # Login/signup modal
│       │   │   ├── useAuth.ts          # Auth state hook
│       │   │   └── GuestBanner.tsx     # "Save your progress" prompt
│       │   │
│       │   ├── profile/          # User profile + stats
│       │   │   ├── ProfilePage.tsx
│       │   │   ├── StatsCard.tsx
│       │   │   └── MatchHistory.tsx
│       │   │
│       │   ├── cosmetics/        # Skins and customization
│       │   │   ├── CosmeticsPanel.tsx
│       │   │   ├── SkinPreview.tsx
│       │   │   └── useSkins.ts
│       │   │
│       │   └── tutorial/         # Onboarding tutorial
│       │       ├── Tutorial.tsx
│       │       └── TutorialStep.tsx
│       │
│       ├── pages/                # Top-level route pages
│       │   ├── LandingPage.tsx
│       │   ├── MenuPage.tsx
│       │   ├── GamePage.tsx
│       │   ├── DailyPage.tsx
│       │   ├── ProfilePage.tsx
│       │   ├── PrivacyPage.tsx
│       │   └── NotFoundPage.tsx
│       │
│       ├── hooks/                # Shared hooks
│       │   └── useLocalStorage.ts
│       │
│       ├── lib/                  # Utilities
│       │   ├── supabase.ts       # Supabase client init
│       │   ├── consent.ts        # Cookie consent state
│       │   └── constants.ts      # Client-only constants (URLs, etc.)
│       │
│       ├── types/                # Client-only types
│       │   └── ui.ts
│       │
│       └── components/
│           └── CookieConsent.tsx  # GDPR cookie consent banner
│
├── server/                       # Node.js + Socket.IO game server
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts              # Server entry point
│       ├── socket.ts             # Socket.IO event handlers
│       ├── rooms.ts              # Room/match management
│       ├── matchmaking.ts        # Player queue + ELO pairing
│       ├── match.ts              # Active match game loop
│       ├── daily.ts              # Daily challenge management
│       ├── validation.ts         # Move validation (uses shared logic)
│       └── types.ts              # Server-only types
│
└── .env.example                  # Environment variable template
```

---

## Key Architectural Decisions

### 1. Canvas Rendering for Game Board

**Decision:** Use HTML `<canvas>` for the game board, React for everything else.

**Why:** The game board updates at 60fps with piece movement, animations, particle effects, and visual feedback. DOM manipulation at this frequency causes layout thrashing and dropped frames. Canvas gives us direct pixel control and consistent performance.

**Implementation:**
- `GameCanvas.tsx` — React component that manages a `<canvas>` ref
- `renderer.ts` — Pure functions that draw board state to canvas context
- `useGameLoop.ts` — `requestAnimationFrame` loop that drives rendering
- React handles: menus, HUD overlays, modals, navigation (things that update infrequently)

### 2. Server-Authoritative Game Logic

**Decision:** Server validates all moves and is the source of truth for game state.

**Why:** Prevents cheating. If the client controlled game state, players could modify their board, fabricate combos, or send fake garbage. Server validates every move against the shared game rules.

**How:**
- Client sends: `{ type: "move", direction: "left" }` or `{ type: "drop" }`
- Server receives, validates (is this move legal given current board state?), applies
- Server broadcasts: `{ type: "state", board: [...], score: 1234, combo: 3 }`
- Client renders the server's state (with client-side prediction for responsiveness)

**Trade-off:** Adds ~50-100ms latency to moves (round-trip to server). Mitigated by client-side prediction — client immediately shows the move, then corrects if server disagrees.

### 3. Shared Game Logic Package

**Decision:** Core game rules live in `shared/` and are imported by both client and server.

**What's shared:**
- Piece definitions and generation (`pieces.ts`)
- Board operations: place piece, check collision, clear regions (`board.ts`)
- Scoring: points per clear, combo multipliers (`scoring.ts`)
- Garbage generation: how many garbage rows a combo sends (`garbage.ts`)
- Seeded RNG: deterministic piece sequences for fair play (`rng.ts`)

**Why:** Single source of truth. If clearing rules change, they change in one place and both client and server use the update.

### 4. Zustand for Game State

**Decision:** Use Zustand (not React Context) for the game state store.

**Why:** Game state updates very frequently (every frame for animations, every move for board state). React Context triggers re-renders of the entire subtree on any change. Zustand's selector pattern lets each component subscribe to exactly the slice it needs:

```ts
// Only re-renders when score changes
const score = useGameState((s) => s.score);

// Only re-renders when board changes
const board = useGameState((s) => s.board);
```

### 5. Guest Play with Session Migration

**Decision:** Full gameplay without account, with seamless migration when they sign up.

**How:**
- On first visit, generate a guest session ID (UUID) stored in `sessionStorage`
- Guest can play 1v1, daily challenges, everything except ranked and cosmetics
- Stats (wins, losses, daily scores) are stored in the server's memory/cache keyed by session ID
- When guest creates an account, API call migrates all session stats to the new user record
- If guest closes tab, stats are lost (intentional — encourages account creation)

### 6. Daily Challenge Architecture

**Decision:** Pre-generated daily puzzles with deterministic seeds.

**How:**
- Each day has a seed derived from the date: `seed = hash("polyduel-daily-" + "2026-02-15")`
- The seed determines the piece sequence (via seeded RNG) so all players get the exact same puzzle
- Server generates the seed and stores the daily leaderboard in Supabase
- Players can attempt the daily puzzle once (or unlimited with lower leaderboard weighting)
- Leaderboard is ordered by score, tiebroken by time

---

## WebSocket Events

### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `queue:join` | `{ mode: "casual" \| "ranked" }` | Join matchmaking queue |
| `queue:leave` | `{}` | Leave matchmaking queue |
| `room:create` | `{}` | Create private friend challenge room |
| `room:join` | `{ roomId: string }` | Join a friend challenge room |
| `game:move` | `{ direction: "left" \| "right" }` | Move current piece |
| `game:rotate` | `{ direction: "cw" \| "ccw" }` | Rotate current piece |
| `game:softDrop` | `{}` | Soft drop (move down faster) |
| `game:hardDrop` | `{}` | Instant drop to bottom |
| `game:hold` | `{}` | Hold current piece (swap with held piece) |

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `match:found` | `{ matchId, opponent: { name, rating } }` | Match found, starting countdown |
| `match:start` | `{ seed, config }` | Match begins, includes piece seed |
| `match:state` | `{ board, score, combo, garbage, nextPiece }` | Your updated game state |
| `match:opponentState` | `{ board, score }` | Opponent's board (for display) |
| `match:garbage` | `{ lines: number }` | Incoming garbage from opponent |
| `match:end` | `{ winner, stats }` | Match ended, includes final stats |
| `room:created` | `{ roomId, shareUrl }` | Room created, share this URL |
| `room:opponent_joined` | `{ opponent: { name } }` | Opponent joined your room |
| `error` | `{ code, message }` | Error (invalid move, disconnection, etc.) |

---

## Database Schema (Supabase / PostgreSQL)

```sql
-- Users (extends Supabase Auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  elo_rating INTEGER DEFAULT 1000,
  games_played INTEGER DEFAULT 0,
  games_won INTEGER DEFAULT 0,
  best_combo INTEGER DEFAULT 0,
  daily_streak INTEGER DEFAULT 0,
  last_daily_date DATE,
  equipped_skin TEXT DEFAULT 'default',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Match History
CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mode TEXT NOT NULL CHECK (mode IN ('casual', 'ranked', 'friend', 'daily')),
  player1_id UUID REFERENCES profiles(id),
  player2_id UUID REFERENCES profiles(id),
  winner_id UUID REFERENCES profiles(id),
  player1_score INTEGER NOT NULL,
  player2_score INTEGER NOT NULL,
  player1_combos INTEGER DEFAULT 0,
  player2_combos INTEGER DEFAULT 0,
  duration_seconds INTEGER NOT NULL,
  played_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily Challenge Leaderboard
CREATE TABLE daily_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  challenge_date DATE NOT NULL,
  score INTEGER NOT NULL,
  time_seconds INTEGER NOT NULL,
  max_combo INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, challenge_date)
);

-- Cosmetics Inventory
CREATE TABLE user_cosmetics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  cosmetic_id TEXT NOT NULL,
  acquired_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, cosmetic_id)
);

-- Indexes
CREATE INDEX idx_matches_player1 ON matches(player1_id);
CREATE INDEX idx_matches_player2 ON matches(player2_id);
CREATE INDEX idx_daily_scores_date ON daily_scores(challenge_date, score DESC);
CREATE INDEX idx_profiles_elo ON profiles(elo_rating DESC);
```

---

## Security & GDPR Checklist (Design Phase)

- [x] No unnecessary data collection — only username, email (for auth), game stats
- [x] Clear privacy policy page planned (`/privacy`)
- [x] Cookie consent banner planned (consent.ts + CookieConsent.tsx)
- [x] No analytics at launch — add privacy-friendly analytics (Plausible) post-launch, only after consent
- [x] localStorage usage: only consent state and UI preferences (no tracking)
- [x] sessionStorage usage: guest session ID (functional, essential)
- [x] Account deletion feature planned (DELETE /api/account cascades through all tables)
- [x] Data export feature planned (GET /api/account/export — JSON of profile + match history + cosmetics)
- [x] Input validation via Zod on all WebSocket messages (server-side)
- [x] Server-authoritative game logic prevents cheating
- [x] Supabase Auth handles authentication properly (no custom auth)
- [x] Rate limiting on matchmaking queue (prevent queue spam)
- [x] HTTPS enforced (Vercel + Fly.io both default to HTTPS)
- [x] No secrets in client code (Supabase anon key only, all sensitive ops server-side)
- [x] CORS configured (game server only accepts connections from frontend domain)
- [x] WebSocket authentication (validate auth token on connection handshake)
