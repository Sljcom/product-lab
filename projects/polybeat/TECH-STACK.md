# PolyBeat — Technology Choices

## Platform: React + Vite (SPA)

**Why not Next.js?** PolyBeat is a game — it doesn't need server-side rendering or SEO for interior pages. The landing page could benefit from SSR but a well-configured SPA with meta tags handles this fine. The game itself is entirely client-side (Canvas + Web Audio API), so Vite's faster DX and simpler deployment wins.

**Why not plain Canvas/vanilla JS?** The non-game pages (landing, leaderboard, settings, privacy) benefit from React's component model. The game engine itself is pure Canvas + Web Audio API (no React in the hot path), but the surrounding UI wraps it cleanly.

---

## Core Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| **Framework** | React 18 + Vite 7 | Fast builds, HMR, proven SPA platform |
| **Language** | TypeScript (strict) | Type safety, IDE support, catch bugs at compile time |
| **Styling** | TailwindCSS v4 | Utility-first, dark mode built-in, fast prototyping |
| **Class Management** | `clsx` | Conditional className merging for complex states |
| **State (UI)** | Zustand | Lightweight, minimal boilerplate for game settings, user prefs |
| **State (Game)** | Custom engine (no React) | Game state managed in Canvas loop, not React re-renders |
| **Routing** | React Router v7 | Simple client-side routing (5-6 routes total) |
| **Icons** | Lucide React | Consistent outline icons, tree-shakeable |
| **Fonts** | `@fontsource/*` | Orbitron, Space Grotesk, Inter, JetBrains Mono — self-hosted |
| **Animation (UI)** | Framer Motion | Page transitions, result reveals, micro-interactions |
| **Animation (Game)** | Canvas + requestAnimationFrame | 60fps game rendering, zero React overhead |

---

## Game Engine

| Component | Technology | Details |
|-----------|-----------|---------|
| **Audio** | Web Audio API (native) | Oscillator-based synthesis, precise scheduling via AudioContext.currentTime |
| **Rendering** | Canvas 2D API | Falling notes, lane rendering, hit effects, particles |
| **Timing** | `performance.now()` + AudioContext timing | Sub-millisecond precision for hit detection |
| **Beat Generation** | Custom PRNG (seedrandom) | Deterministic pseudo-random number generator seeded by level code |
| **Input** | KeyboardEvent + TouchEvent | Desktop: DFJK keys. Mobile: touch zones mapped to lanes |

**Why Canvas 2D, not WebGL?** Canvas 2D is simpler, has universal browser support, and is more than sufficient for a 4-lane rhythm game at 60fps. WebGL adds complexity (shaders, buffers) without meaningful benefit for this game's visual scope. If particle effects need more power later, we can add a WebGL layer specifically for effects.

**Why Web Audio API oscillators, not audio samples?** Procedural synthesis means zero asset downloads, zero loading time, and infinite variation. Oscillators (sine, square, triangle, sawtooth) combined with filters and envelopes create rich drum and synth sounds. This keeps the entire game under 500KB.

---

## Backend / Infrastructure

| Service | Technology | Purpose |
|---------|-----------|---------|
| **Database** | Supabase (PostgreSQL) | Leaderboard scores, daily challenge seeds, user accounts |
| **Auth** | Supabase Auth | Email/password + social OAuth (Google, GitHub) |
| **Hosting** | Vercel | Static SPA hosting, edge CDN |
| **DNS/CDN** | Cloudflare | Free DNS, DDoS protection, caching |
| **Domain** | polybeat.app or similar | ~$12/year |

### Supabase Schema (Minimal for MVP)

```sql
-- Daily challenge seeds (auto-generated from date)
daily_challenges (
  id uuid PRIMARY KEY,
  date date UNIQUE NOT NULL,
  seed bigint NOT NULL,
  difficulty text DEFAULT 'medium',
  created_at timestamptz DEFAULT now()
)

-- Leaderboard scores
scores (
  id uuid PRIMARY KEY,
  player_id uuid REFERENCES auth.users,
  player_name text,  -- for anonymous players
  seed bigint NOT NULL,
  difficulty text NOT NULL,
  score integer NOT NULL,
  accuracy decimal NOT NULL,
  max_combo integer NOT NULL,
  is_daily boolean DEFAULT false,
  daily_date date,
  created_at timestamptz DEFAULT now()
)

-- User profiles (optional, for registered users)
profiles (
  id uuid PRIMARY KEY REFERENCES auth.users,
  display_name text,
  games_played integer DEFAULT 0,
  best_accuracy decimal DEFAULT 0,
  daily_streak integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
)
```

### Local Development

- **Supabase CLI** (`supabase start`) for local Postgres + Auth stack
- Migrations in `supabase/migrations/`
- `.env` with local Supabase keys auto-filled from `supabase status`
- Falls back gracefully if Supabase is unreachable (game plays without leaderboard)

---

## Development Tools

| Tool | Purpose |
|------|---------|
| **TypeScript** (`strict: true`) | Type checking, zero `any` |
| **ESLint** | Code quality linting |
| **Prettier** | Consistent formatting |
| **Vite** | Dev server with HMR, build bundler |

---

## Build & Deploy

| Step | Command | Output |
|------|---------|--------|
| Dev | `npm run dev` | localhost:5173 |
| Type check | `npx tsc --noEmit` | Zero errors required |
| Lint | `npx eslint .` | Zero warnings required |
| Build | `npm run build` | `dist/` directory |
| Preview | `npm run preview` | Production build locally |
| Deploy | `vercel --prod` | Edge CDN deployment |

---

## Performance Targets

| Metric | Target | How |
|--------|--------|-----|
| **First Contentful Paint** | < 1.0s | Vite's fast bundling, minimal JS |
| **Time to Interactive** | < 2.0s | Code-split game engine, defer non-critical |
| **Game FPS** | 60fps sustained | Canvas 2D, no React in game loop |
| **Audio Latency** | < 10ms | Web Audio API scheduling, not setTimeout |
| **Bundle Size** | < 500KB gzipped | Tree-shaking, no heavy dependencies |
| **Lighthouse Score** | 90+ | Semantic HTML, optimized assets, accessible |

---

## Security Considerations

| Concern | Mitigation |
|---------|-----------|
| **Score manipulation** | Server-side validation of score plausibility (max score per seed/difficulty is computable). Rate limiting on score submissions. |
| **XSS** | React's built-in escaping. No dangerouslySetInnerHTML. CSP headers. |
| **CSRF** | Supabase handles via JWT tokens. No cookie-based auth for API calls. |
| **DDoS** | Cloudflare free-tier DDoS protection. Vercel edge CDN. |
| **Data privacy** | Minimal data collection. Anonymous play by default. GDPR-compliant consent. |
| **Secrets** | All keys in `.env`, never committed. Supabase Row Level Security for data access control. |
