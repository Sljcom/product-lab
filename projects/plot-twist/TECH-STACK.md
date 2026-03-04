# Tech Stack: PlotTwist

## Platform
- **Type:** Web (no SSR needed — game behind interaction, no SEO concerns for game pages)
- **Skills File:** skills/react.md

## Frontend
- **Framework:** React 18 + Vite 7 + TypeScript (strict mode)
- **Styling:** TailwindCSS v4 + clsx for conditional classes
- **State Management:** useState for component state, Zustand for game state (room, players, round, submissions), Supabase Realtime for multiplayer sync
- **TypeScript:** `strict: true`, no `any`, no `unknown` without immediate narrowing
- **Routing:** React Router v7
- **Animations:** Framer Motion for reveals, transitions, confetti, dramatic pauses

## Backend
- **Database:** Supabase (PostgreSQL) — rooms, game state, community prompts
- **Auth:** None for basic play (guest mode). Supabase Auth for optional account (prompt submission, game history)
- **Realtime:** Supabase Realtime Channels — broadcast for game state synchronization across players
- **Payments:** Stripe (for Plus pack purchase and Host Pro subscription — post-MVP)

## Infrastructure
- **Hosting:** Vercel (static SPA on CDN)
- **CDN:** Vercel Edge Network

## Key Architecture Decisions

### Real-time Game State with Supabase Realtime
- Each room gets a Supabase Realtime channel (`room:[code]`)
- Host sends game state updates via broadcast
- Players send submissions and votes via broadcast
- The host acts as the "source of truth" for game state
- This avoids the need for a custom WebSocket server

### Client-Side Game Logic
- Game state machine runs on the host's client
- State transitions: `lobby → prompt_selection → submission → reveal → voting → results → (next round or final)`
- Other players receive state updates and render accordingly
- This keeps infrastructure costs at zero (no server-side game logic)

### Ephemeral Game Data
- Game data (submissions, votes) is NOT stored in the database by default
- It exists only in the Realtime channel during the game session
- Optional: logged-in users can save game results to the database (post-MVP)
- This ensures privacy and reduces storage costs

## Estimated Cost
- **Startup:** $0 (all free tiers)
- **Monthly (< 10K users):** $0 (Supabase free tier: 500 concurrent Realtime connections, Vercel free tier)
- **Monthly (10K-50K users):** $25-45 (Supabase Pro: $25/mo for increased Realtime limits, Vercel Pro: $20/mo)
- **Max Investment:** $200 total (domain name + first few months of scaled infrastructure if growth is fast)

## Rationale
React + Vite is the right choice because:
1. No SSR needed — game pages don't need SEO; the landing page is a simple SPA
2. Client-side game logic keeps the stack simple (no Node.js server needed)
3. Supabase Realtime provides WebSocket-like functionality without a custom backend
4. Framer Motion enables the dramatic reveal animations that make the game feel polished
5. Zustand manages the complex game state (phases, submissions, votes) cleanly
6. TailwindCSS v4 enables rapid UI development with the custom design tokens from DESIGN.md
7. The entire app can deploy as a static site on Vercel CDN — fast, cheap, globally distributed
