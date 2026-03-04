# Project Structure: PlotTwist

## Architecture

Client-side SPA with Supabase Realtime for multiplayer synchronization. The host's browser acts as the game state authority, broadcasting state changes to all connected players via Supabase Realtime channels. No custom backend server required.

```
┌─────────────┐      Supabase Realtime       ┌─────────────┐
│  Host (React)│◄───────Channel Broadcast──────►│Player (React)│
│  Game State  │         room:[code]           │  Read-Only   │
│  Machine     │                               │  Renderer    │
└──────┬───────┘                               └──────────────┘
       │
       ▼
┌──────────────┐
│  Supabase DB │  (prompts library, optional game history)
└──────────────┘
```

## Directory Layout

```
app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .env
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.tsx                    # App entry point
    ├── App.tsx                     # Router + layout shell
    ├── index.css                   # Tailwind base + custom theme
    │
    ├── vite-env.d.ts               # Font module declarations
    │
    ├── types/
    │   └── game.ts                 # Game state types (Player, GamePhase, Submission, RoundData, etc.)
    │
    ├── lib/
    │   ├── supabase.ts             # Supabase client initialization
    │   ├── prompts.ts              # Curated prompt library + helpers
    │   └── utils.ts                # General utilities (generateCode, formatTime, etc.)
    │
    ├── store/
    │   └── gameStore.ts            # Zustand store for game state
    │
    ├── hooks/
    │   ├── useGameChannel.ts       # Supabase Realtime channel management + message handling
    │   └── useCountdown.ts         # Timer hook for submission/voting phases
    │
    ├── components/
    │   ├── Button.tsx              # Shared button component (variants: primary, secondary, ghost)
    │   ├── Input.tsx               # Shared input component (text, room code)
    │   ├── Card.tsx                # Shared card component
    │   ├── Badge.tsx               # Player badge, role badge
    │   ├── CountdownRing.tsx       # Circular timer visualization
    │   ├── Confetti.tsx            # Celebration confetti animation
    │   ├── CookieConsent.tsx       # GDPR cookie banner
    │   ├── NavBar.tsx              # Top navigation (logo, create/join)
    │   ├── Footer.tsx              # Footer with links
    │   ├── DevToolsPanel.tsx       # Dev tools overlay (dev only)
    │   │
    │   └── illustrations/
    │       ├── PlotTwistLogo.tsx   # Logo SVG component
    │       ├── HeroIllustration.tsx # Landing page hero art
    │       ├── EmptyLobby.tsx      # Empty lobby waiting illustration
    │       ├── WinnerTrophy.tsx    # Winner celebration illustration
    │       └── NotFound.tsx        # 404 page illustration
    │
    ├── features/
    │   ├── landing/
    │   │   ├── HeroSection.tsx     # Hero with CTA
    │   │   └── HowItWorks.tsx      # 3-step explanation
    │   │
    │   ├── lobby/
    │   │   ├── CreateRoom.tsx      # Room creation form
    │   │   ├── JoinRoom.tsx        # Room join form (code input)
    │   │   ├── GameLobby.tsx       # Lobby view (players, settings, start)
    │   │   └── PlayerList.tsx      # List of connected players
    │   │
    │   └── game/
    │       ├── GameShell.tsx        # Game orchestrator (state machine → renders correct phase)
    │       ├── PromptSelection.tsx  # Author picks/writes a prompt
    │       ├── PromptReveal.tsx     # Dramatic story setup reveal
    │       ├── SubmissionPhase.tsx  # Players write their twists
    │       ├── TwistReveal.tsx      # One-by-one twist reveal animations
    │       ├── VotingPhase.tsx      # Vote on favorite twist
    │       ├── RoundResults.tsx     # Round scores + who wrote what
    │       └── FinalResults.tsx     # Game-end leaderboard + share button
    │
    └── pages/
        ├── LandingPage.tsx         # / — landing + create/join
        ├── RoomPage.tsx            # /room/:code — lobby + game
        ├── PrivacyPage.tsx         # /privacy — privacy policy
        └── NotFoundPage.tsx        # /404 — custom 404
```

## Key Decisions

- **Host-authoritative game state:** The host's browser manages the game state machine and broadcasts changes. This avoids needing server-side game logic while maintaining consistency. If the host disconnects, the oldest player becomes the new host.

- **Zustand for game state:** Game state is complex (multiple phases, nested data, real-time updates). Zustand provides a clean, lightweight store without Redux boilerplate. The store holds: room info, player list, current phase, current round, submissions, votes, scores.

- **Supabase Realtime channels (not database subscriptions):** Using broadcast channels instead of database subscriptions because game data is ephemeral. No need to write every submission/vote to the database — it only exists in memory during the game session.

- **Feature-based directory structure:** Components are organized by feature (landing, lobby, game) rather than by type. Shared UI components live in `components/`. This keeps related files together and makes the codebase navigable.

- **Prompt library as static data:** The curated prompt library is a TypeScript module (`lib/prompts.ts`), not a database table. This keeps the MVP simple — no admin panel needed. Can be migrated to Supabase later when community prompts are added.
