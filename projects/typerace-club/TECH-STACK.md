# TypeRace.club — Tech Stack Decision

> Phase 4 Output | Date: 2026-02-17

---

## Platform Choice: React + Vite (SPA)

**Why not Next.js?**
TypeRace.club is a dynamic, real-time web app — not a content site needing SEO. The core pages (race, leaderboard, profile, clubs) all require authentication or real-time data. The only page that benefits from SSR would be the landing page, but this doesn't justify the added complexity of Next.js for an MVP.

Decision: **React + Vite + TypeScript (SPA)**

**Why not Flutter (mobile app)?**
The web is the right MVP target. TypeRacer's entire audience is on web. Keyboard enthusiasts race on desktop. The technical complexity of building a real-time multiplayer race in Flutter is significantly higher than in React. Mobile app is a Phase 2/v2 target.

---

## Full Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend** | React 18 + Vite + TypeScript | SPA, no SSR needed — dashboard/game behind auth |
| **Styling** | TailwindCSS v3 + clsx | Mandatory per CLAUDE.md |
| **UI Icons** | Lucide React | Clean, tree-shakeable, consistent stroke style |
| **Fonts** | @fontsource/space-grotesk + @fontsource/inter + @fontsource/jetbrains-mono | No CDN links, bundled with app |
| **Animations** | Framer Motion | Page transitions, race finish animation, result card reveal |
| **State** | Zustand (global) + TanStack Query (server) + useState (local) | Zustand for auth/race state; TQ for leaderboard/club data |
| **Auth** | Supabase Auth | Google OAuth + email/password; free tier |
| **Database** | Supabase (PostgreSQL) | Free tier; built-in Realtime for WebSocket races |
| **Realtime** | Supabase Realtime | Broadcast channels for live race progress |
| **File Storage** | Supabase Storage | Avatar uploads (v1.1 feature) |
| **Payments** | Stripe | Pro subscription ($4/mo) and Club Pro ($9/mo) |
| **Hosting** | Vercel | Free tier for React SPA |
| **Validation** | Zod | Runtime validation at API boundaries |
| **Routing** | React Router v6 | SPA routing |

---

## Database: Supabase (PostgreSQL)

**Why Supabase over Firebase?**
- PostgreSQL is more flexible for complex leaderboard queries (rank window functions, etc.)
- Supabase Realtime is purpose-built for broadcast-style use cases like race progress
- Row Level Security (RLS) gives database-level auth — no accidental data leaks
- Free tier: 500MB storage, 2 GB bandwidth, 50MB database — more than enough for MVP

**Why Supabase Realtime specifically?**
- TypeRace.club's main real-time need is broadcasting racer progress in a lobby (8 players at a time)
- Supabase Realtime Broadcast is built exactly for this: publish to a channel, all subscribers get the update
- No need for a custom Socket.io server for MVP
- At scale (>10K concurrent races), may need to move to dedicated infrastructure — but that's a post-MVP problem

---

## Real-time Architecture

### Race Progress Broadcasting
Each race lobby gets a Supabase Realtime channel: `race:{raceId}`

**Events:**
- `racer:progress` — `{ userId, progress: 0-100, wpm, accuracy }` — sent every 500ms per racer
- `race:start` — countdown complete, race begins
- `race:finish` — a racer has finished; sends final stats
- `race:end` — all racers finished or time expired

**Client implementation:**
```typescript
const channel = supabase.channel(`race:${raceId}`)
channel
  .on('broadcast', { event: 'racer:progress' }, handleProgress)
  .on('broadcast', { event: 'race:start' }, handleStart)
  .subscribe()
```

**Throttling:** Client sends progress updates every 500ms (not every keystroke) — reduces Realtime traffic while keeping the progress bars smooth.

---

## Key Libraries

### Dependencies
```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "react-router-dom": "^6.22.0",
  "@supabase/supabase-js": "^2.39.0",
  "@tanstack/react-query": "^5.20.0",
  "zustand": "^4.5.0",
  "framer-motion": "^11.0.0",
  "lucide-react": "^0.330.0",
  "clsx": "^2.1.0",
  "zod": "^3.22.0",
  "@fontsource/space-grotesk": "^5.0.0",
  "@fontsource/inter": "^5.0.0",
  "@fontsource/jetbrains-mono": "^5.0.0",
  "stripe": "^14.0.0"
}
```

### Dev Dependencies
```json
{
  "vite": "^5.1.0",
  "@vitejs/plugin-react": "^4.2.0",
  "typescript": "^5.3.0",
  "tailwindcss": "^3.4.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0",
  "eslint": "^8.57.0",
  "@typescript-eslint/eslint-plugin": "^7.0.0"
}
```

---

## TypeScript Configuration

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

**Rules:** `strict: true` always. Never use `any` or `unknown`. Zod for runtime validation at Supabase query boundaries.

---

## Environment Variables

```bash
VITE_SUPABASE_URL=https://[project].supabase.co
VITE_SUPABASE_ANON_KEY=[anon-key]
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

**Server-side (Supabase Edge Functions only — not in client bundle):**
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

## Hosting & Deployment

**Vercel (free tier):**
- Deploy from GitHub on push to `main`
- Environment variables set in Vercel dashboard
- Preview deployments on PRs
- Custom domain: `typerace.club`

**Supabase project:**
- Free tier for MVP (upgrade to Pro at $25/mo when approaching limits)
- Enable Realtime on the database
- Row Level Security (RLS) enabled on all tables

---

## No Docker Required

This project does not need Docker for development:
- Supabase: use the hosted Supabase cloud project (free tier) — no local Supabase needed
- No Redis, no message queues, no separate services
- Local dev: `npm run dev` is sufficient

If local Supabase is preferred for offline dev: use `npx supabase start` (Supabase CLI) — documented in README.

---

## Security Considerations

- **No secrets in client bundle** — Stripe secret key and Supabase service role key are server-side only (Supabase Edge Functions)
- **Row Level Security** on all Supabase tables — users can only read/write their own data
- **Rate limiting** — Supabase has built-in rate limiting; add custom limits via Edge Functions for race creation
- **Input validation** — all user inputs validated with Zod before writing to database
- **CORS** — configured to allow only the production domain
- **HTTPS** — enforced by Vercel (auto-HTTPS with Let's Encrypt)
- **Auth** — Supabase Auth handles session tokens, JWTs, refresh tokens — no custom auth logic

---

## Tech Stack Rationale Summary

| Decision | Alternative Considered | Why We Chose This |
|----------|----------------------|------------------|
| React SPA | Next.js | No SSR/SEO needed; SPA is simpler for a game |
| Supabase Realtime | Socket.io + Node server | Avoids managing a WebSocket server; free tier sufficient |
| Zustand | Redux | Lighter; simpler API for auth + race state |
| TanStack Query | SWR | Better devtools; more powerful cache invalidation |
| Framer Motion | CSS transitions only | Race finish and page transitions benefit from physics-based animation |
| Stripe | Paddle, LemonSqueezy | Best docs; most widely used; required for Club Pro team billing |
