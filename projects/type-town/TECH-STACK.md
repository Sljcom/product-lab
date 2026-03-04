# Tech Stack: TypeTown

## Platform Decision

**Web app (React + Vite)** — Not Next.js.

**Rationale:**
- TypeTown is a **game/app behind interaction**, not a content/SEO site
- The race interface is a highly interactive real-time component — client-side React is the right model
- No SSR needed: landing page is simple, race rooms are app-state-driven, leaderboard data can be client-fetched
- Vite hot reload is significantly faster for game UI development than Next.js
- Speed card sharing doesn't require SSR metadata (Twitter cards work with a static meta.json endpoint)

If SEO becomes critical post-launch, a Next.js marketing site can be added later while keeping the game as a Vite SPA.

---

## Frontend

| Technology | Version | Rationale |
|-----------|---------|-----------|
| **React** | 18+ | Component model for race UI, real-time updates |
| **Vite** | 6+ | Fast dev server, optimal for interactive apps |
| **TypeScript** | 5+ (strict mode) | Type safety for game state, race logic |
| **TailwindCSS** | 3+ | Utility-first styling; extended with TypeTown design tokens |
| **clsx** | latest | Conditional class management for race state UI |
| **React Router** | 6+ | Client-side routing (SPA) |
| **Framer Motion** | 11+ | Race progress bar animations, countdown, results reveal |
| **@fontsource/inter** | latest | Inter font — local, no CDN |
| **@fontsource/space-grotesk** | latest | Space Grotesk heading font — local |
| **@fontsource/jetbrains-mono** | latest | JetBrains Mono for race text — local |
| **lucide-react** | latest | Icon library (Zap, Trophy, Users, etc.) |

---

## Backend & Real-time

| Technology | Usage |
|-----------|-------|
| **Supabase** | Auth (email + Google OAuth), PostgreSQL database, Realtime for race state |
| **Supabase Realtime** | Race room state synchronization — player progress, race start/end events |
| **Supabase Auth** | Email/password + Google OAuth; guest sessions tracked in localStorage |
| **Supabase Row Level Security** | All user data protected by RLS policies |

### Why Supabase Realtime for Race State?
- Race state needs to sync across 8 players simultaneously with <100ms latency
- Supabase Realtime channels (Broadcast mode) handle this well at our scale
- Alternative (WebSockets server) would require a persistent server — adding cost and ops complexity
- At 100K MAU with 3 races/day: ~300K race sessions/day → well within Supabase Pro limits

---

## Payments

| Technology | Usage |
|-----------|-------|
| **Stripe** | Pro subscription billing ($4.99/mo, $39/yr) |
| **Supabase Edge Functions** | Stripe webhook handler to update Pro status |

---

## Infrastructure

| Service | Usage | Cost |
|---------|-------|------|
| **Vercel** | Static hosting + CDN (free tier sufficient for launch) | Free |
| **Supabase** | Database, Auth, Realtime, Edge Functions (free tier → $25/mo Pro) | Free → $25/mo |
| **Stripe** | Payment processing (2.9% + 30¢ per transaction) | Per-transaction |

**Total infrastructure cost at MVP launch: $0/month**

---

## Local Development

```
supabase start         # Start local Supabase (DB + Auth + Realtime)
npm run dev            # Start Vite dev server (localhost:5173)
stripe listen          # Forward Stripe webhooks to local (for Pro upgrade testing)
```

No Docker required — Supabase CLI handles the local stack.

---

## TypeScript Config

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

No `any`. No `unknown` without immediate type narrowing. Zod for runtime validation of API responses and form inputs.

---

## Key Libraries Summary

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^6",
    "@supabase/supabase-js": "^2",
    "framer-motion": "^11",
    "lucide-react": "latest",
    "clsx": "latest",
    "zod": "latest",
    "zustand": "latest",
    "@fontsource/inter": "latest",
    "@fontsource/space-grotesk": "latest",
    "@fontsource/jetbrains-mono": "latest"
  },
  "devDependencies": {
    "vite": "^6",
    "@vitejs/plugin-react": "latest",
    "typescript": "^5",
    "tailwindcss": "^3",
    "autoprefixer": "latest",
    "postcss": "latest"
  }
}
```
