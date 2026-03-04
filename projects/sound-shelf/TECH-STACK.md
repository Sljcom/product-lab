# SoundShelf — Tech Stack

## Platform Decision: React + Vite (SPA)

**Decision:** React + Vite + TypeScript (not Next.js)

**Rationale:**
- SoundShelf is primarily an **interactive web app** — the mixer, dashboard, and community feed are all dynamic, authenticated content
- The only pages that benefit from SSR are shelf detail pages (`/shelf/[slug]`) for social sharing previews (Open Graph) — but these can be handled with a meta tag injection approach via Vite or a lightweight edge worker, not a full Next.js migration
- Community feed doesn't need SEO — users discover shelves via shared URLs, not Google search
- **PWA requirements** are easier to implement cleanly in Vite with `vite-plugin-pwa` than in Next.js
- Web Audio API is client-only — no server-side advantage
- We want sub-50ms hot reload during development of the mixer UI

**If we needed Next.js:** Individual shelf pages at `/shelf/[slug]` would benefit from SSR for Open Graph metadata. Mitigation: Use client-side dynamic title/meta tags via `react-helmet-async`, which is sufficient for Discord/Twitter unfurling.

---

## Core Framework

| Layer | Choice | Version | Reason |
|-------|--------|---------|--------|
| Framework | React | 19 | Industry standard, PWA-friendly |
| Build tool | Vite | 6 | Fast HMR, native ESM, PWA plugin |
| Language | TypeScript | 5.7+ | Strict mode, required |
| Styling | TailwindCSS | 4 | Utility-first, dark mode |
| Class utility | clsx | latest | Conditional class management |

---

## Audio Engine

| Feature | Choice | Reason |
|---------|--------|--------|
| Audio API | Web Audio API (native) | No library needed — `AudioContext`, `GainNode`, `AudioBufferSourceNode` |
| Sound files | CC0 royalty-free WAV/MP3 | Hosted on Supabase Storage; loaded on demand |
| Offline cache | Service Worker + Cache API | Cache audio buffer responses for Pro offline mode |
| PWA | `vite-plugin-pwa` | Workbox-based service worker generation |

**Audio Architecture:**
```
AudioContext (singleton)
  └─ GainNode (master volume)
       ├─ GainNode (sound 1) → AudioBufferSourceNode (looping)
       ├─ GainNode (sound 2) → AudioBufferSourceNode (looping)
       ├─ GainNode (sound 3) → AudioBufferSourceNode (looping)
       └─ GainNode (sound n) → AudioBufferSourceNode (looping)
```

Each sound layer has its own GainNode for independent volume control. All GainNodes connect to a master GainNode → AudioContext.destination. Crossfade on play: GainNode.gain.linearRampToValueAtTime().

---

## Backend & Database

| Layer | Choice | Reason |
|-------|--------|--------|
| Database | Supabase (PostgreSQL) | Free tier, auth included, RLS, real-time |
| Auth | Supabase Auth (email/password) | Built-in, no extra library |
| File storage | Supabase Storage | Audio files + optional user avatars |
| Real-time | Supabase Realtime | Community feed play count updates (optional) |

**Local dev:** `supabase start` (Docker-based local stack). All connection details in `.env`.

---

## Payments

| Layer | Choice |
|-------|--------|
| Payments | Stripe |
| Subscriptions | Stripe Subscriptions API |
| Webhooks | Stripe webhook → Supabase Edge Function (updates user's `is_pro` field) |
| Test mode | Stripe test keys; `stripe listen` for local webhooks |

---

## State Management

| State Type | Choice | Reason |
|-----------|--------|--------|
| Global app state | Zustand | Mixer state, active shelf, user session |
| Server data | TanStack Query | Community feed, user shelves (caching + refetching) |
| Auth state | Supabase Auth listener | Built-in session management |
| UI state | useState | Local component state (modals, hover, etc.) |

**Zustand stores:**
- `useMixerStore` — active sounds, volumes, master play state
- `useAuthStore` — current user, Pro status
- `usePreferencesStore` — theme preferences, volume memory (persisted to localStorage)

---

## Routing

| Layer | Choice |
|-------|--------|
| Router | React Router v7 |
| Auth guard | `<ProtectedRoute>` wrapper component |
| Lazy loading | `React.lazy()` + `Suspense` for non-critical routes |

---

## Key Libraries

| Library | Purpose |
|---------|---------|
| `lucide-react` | Icons (outline style) |
| `framer-motion` | Animations and transitions |
| `@fontsource/space-grotesk` | Display font |
| `@fontsource/inter` | Body font |
| `@fontsource/jetbrains-mono` | Monospace (timers, counts) |
| `@supabase/supabase-js` | Database, auth, storage client |
| `@stripe/stripe-js` | Stripe Elements (Pro upgrade modal) |
| `react-hook-form` | Sign-up / log-in forms |
| `zod` | Schema validation |
| `zustand` | Global state |
| `@tanstack/react-query` | Server state + caching |
| `react-router-dom` | Client-side routing |
| `react-helmet-async` | Dynamic `<meta>` tags for shelf share pages |
| `vite-plugin-pwa` | Service Worker + PWA manifest |
| `clsx` | Conditional class names |

---

## Infrastructure

| Layer | Choice | Cost |
|-------|--------|------|
| Hosting | Vercel | Free tier (Hobby) |
| CDN | Vercel Edge Network | Included |
| Database | Supabase Free tier | Free (500MB, 50K MAU) |
| Audio storage | Supabase Storage | Free (1GB) |
| Payments | Stripe | 2.9% + $0.30 per transaction |
| Domain | Namecheap or Cloudflare Registrar | ~$10/yr |

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

No `any`. No `unknown` without immediate narrowing. Props interfaces on every component.

---

## Security Approach

- **Supabase Row Level Security (RLS)** — all database tables have RLS policies
  - Shelves: owners can CRUD their own; public shelves readable by all
  - Users: can only read/update own profile
- **Supabase Auth JWT** — all API calls authenticated via Bearer token
- **Stripe webhook signature verification** — `stripe.webhooks.constructEvent()` on every webhook
- **Rate limiting** — Supabase Edge Functions have built-in rate limiting; add Upstash Redis if needed
- **Input validation** — Zod schemas on all form inputs
- **Audio files** — served from Supabase Storage with signed URLs for premium content; CC0 sounds are public
- **No secrets in client** — all sensitive keys in Edge Functions only
- **CORS** — Supabase API CORS restricted to production domain + localhost

---

## Demo Mode

For local development without Supabase configured:

```bash
VITE_DEMO_MODE=true
```

When `DEMO_MODE=true`:
- Auth is mocked (auto-logged-in as "Demo User")
- Community shelves load from `/src/demo/shelves.json` (static JSON)
- Save shelf writes to localStorage only
- No Stripe integration (upgrade modal shows but checkout is a no-op with a success message)
- Audio files are still fetched from Supabase Storage (these are public CC0 files)

---

## Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Start Supabase locally
supabase start

# 3. Copy env and fill in values (supabase status for keys)
cp .env.example .env

# 4. Run migrations
supabase db reset

# 5. Start dev server
npm run dev
```

For offline/no-Supabase testing: `VITE_DEMO_MODE=true npm run dev`
