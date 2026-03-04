# Project Structure: BoardBuddy

## Architecture

BoardBuddy is a React SPA (Single Page Application) with Supabase as the backend-as-a-service.

```
Browser (React PWA)  <->  Supabase (PostgreSQL + Realtime + Auth)
```

- **Frontend:** React 19 + Vite, deployed as a static site on Vercel
- **Backend:** Supabase handles database, authentication, and real-time subscriptions
- **No custom server:** All logic runs client-side or via Supabase features
- **Real-time sync:** Supabase Realtime (Postgres Changes) pushes score updates to all connected clients

## Directory Layout (Actual)

```
app/
├── public/
│   ├── manifest.json              # PWA manifest
│   └── icons/                     # PWA icons
├── src/
│   ├── main.tsx                   # Entry point
│   ├── App.tsx                    # Router + all 14 routes
│   ├── index.css                  # Tailwind + global styles
│   ├── lib/                       # supabase, constants, utils, consent
│   ├── types/                     # room, player, game, database types
│   ├── schemas/                   # Zod schemas (room, player, auth)
│   ├── stores/                    # Zustand (room, player, game)
│   ├── hooks/                     # useRoom, useScoring, useRealtime*, useGameHistory
│   ├── components/
│   │   ├── ui/                    # Button, Input, Modal, Select, Badge, LoadingSpinner
│   │   ├── layout/                # Header, Footer, PageContainer
│   │   ├── CookieConsent.tsx
│   │   ├── PlayerAvatar.tsx
│   │   ├── QRCodeDisplay.tsx
│   │   └── ConfettiOverlay.tsx
│   └── features/
│       ├── landing/               # LandingPage, HeroSection, HowItWorks
│       ├── room/                  # CreateRoomPage, RoomSetupForm, RoomLobby, JoinRoomPage
│       ├── game/                  # GameRoomPage, Scoreboard, PlayerCard, TurnIndicator, etc.
│       ├── history/               # GameHistoryPage, GameHistoryList, GameDetailPage
│       ├── stats/                 # StatsPage, PlayerStatsCard
│       ├── auth/                  # AuthContext, AuthProvider, SignInPage, SignUpPage
│       └── settings/              # SettingsPage, PrivacyPolicyPage
├── supabase/migrations/
│   └── 001_initial_schema.sql     # Full schema with RLS + Realtime
├── index.html
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json
├── .env.example
└── package.json
```

**Total: ~45 source files, 0 TypeScript errors.**

## Database Schema

4 tables: `rooms`, `players`, `scores`, `games` — all with RLS policies and Realtime enabled. See `001_initial_schema.sql` for full details.

## Key Decisions

1. Feature-based folder structure — code co-located by feature
2. Zustand for local state + Supabase Realtime for shared state
3. Session-based anonymous identity (sessionStorage UUID)
4. JSONB for archived game results
5. No server-side code — everything client-side + Supabase
