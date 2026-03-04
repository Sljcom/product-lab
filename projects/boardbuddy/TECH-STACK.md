# Tech Stack: BoardBuddy

## Platform
- **Type:** Web App (no SSR needed) — game rooms are private, not indexable
- **Skills File:** `skills/react.md`
- **Why not Next.js:** Game rooms are ephemeral, not SEO-indexable. The landing page is the only public page. React + Vite is simpler, faster to build, and doesn't need a server component architecture. SSR adds complexity we don't need.

## Frontend
- **Framework:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** TailwindCSS + clsx for conditional class management
- **State Management:**
  - `useState` for component-local state (form inputs, modals)
  - `Zustand` for shared app state (current room, user session, game state)
  - Supabase Realtime subscriptions for cross-device sync (the primary state mechanism)
- **Routing:** React Router v7 (client-side routing)
- **Forms:** React Hook Form + Zod for validation
- **Animations:** Framer Motion for celebrations, transitions, and score change animations
- **QR Code Generation:** `qrcode.react` library
- **TypeScript:** `strict: true`, no `any`, no `unknown`

## Backend
- **Database:** Supabase (PostgreSQL)
  - Tables: rooms, players, scores, games (history), users (optional auth)
  - Realtime subscriptions on `scores` and `players` tables for live sync
  - Row Level Security (RLS) policies for room-scoped access
- **Auth:** Supabase Auth (email + Google OAuth)
  - Optional — rooms work without auth
  - Auth enables: game history, player stats, custom templates
- **Realtime:** Supabase Realtime (Postgres Changes)
  - Subscribe to score updates, player joins/leaves, turn changes
  - Room-scoped channels (each room subscribes to its own data)

## Infrastructure
- **Hosting:** Vercel (free tier — static site + serverless functions if needed)
- **CDN:** Vercel Edge (automatic with Vercel deployment)
- **Domain:** Custom domain via Vercel (e.g., boardbuddy.app — ~$12/yr)
- **Analytics:** None at MVP launch (add privacy-respecting analytics like Plausible post-launch, after consent)

## Estimated Cost
- **Startup:** $0-12 (domain registration only)
- **Monthly (0-10K users):** $0 (all free tiers)
- **Monthly (10K-50K users):** $25 (Supabase Pro)
- **Monthly (50K+ users):** $45 (Supabase Pro + Vercel Pro)
- **Max Investment:** Under $100 for first year

## Key Technical Decisions

### 1. Supabase Realtime over WebSockets
- Supabase Realtime provides real-time database subscriptions out of the box
- No need to build and maintain a separate WebSocket server
- Postgres Changes channel syncs database updates to all connected clients
- Free tier: 200 concurrent connections (plenty for MVP — each room has max 12 players)
- Trade-off: Slightly higher latency than raw WebSockets (~50-200ms) but acceptable for score tracking (not a twitch game)

### 2. Room-Based Architecture
- Each game room has a unique code (e.g., "CATAN-7821")
- Players connect to a Supabase Realtime channel scoped to their room
- Room data (scores, turns, players) lives in PostgreSQL
- Rooms expire after 4 hours of inactivity (cron job or Supabase Edge Function)
- This architecture scales naturally — rooms are independent

### 3. Anonymous-First with Optional Auth
- Core flow works without any authentication
- Room host and guests are identified by a session ID (stored in sessionStorage)
- Reconnection: if a player refreshes, their sessionStorage ID reconnects them to the room
- Optional signup: when a user creates an account, their anonymous session history can be claimed
- This removes all friction from the guest experience

### 4. PWA for Offline + Install
- Service worker caches the app shell for offline launch
- Once a room is loaded, it works if connectivity drops temporarily (optimistic local state)
- PWA manifest allows "Add to Home Screen" for quick access
- Not a critical feature for MVP but costs almost nothing to implement with Vite PWA plugin

### 5. Optimistic Updates for Instant Feel
- When a player taps +1, the score updates locally BEFORE the database confirms
- Supabase Realtime then confirms and syncs to all other clients
- If the update fails (network issue), roll back the local state
- This makes scoring feel instant (< 50ms) even on slow connections

## Rationale

BoardBuddy is a perfect fit for React + Vite because:
1. **No SSR needed** — game rooms are private and ephemeral
2. **Supabase Realtime** handles the hardest part (multi-device sync) without building a custom WebSocket server
3. **Low complexity** — no AI, no payments, no file uploads. Just UI + database + realtime
4. **Framer Motion** provides the celebration animations that make scoring fun
5. **PWA capabilities** let users install the app for quick access at weekly game nights
6. **Free tier infrastructure** keeps costs at $0 for the first 10K+ users

This is the **simplest build** in our project pipeline. Estimated development: 3-5 sessions.
