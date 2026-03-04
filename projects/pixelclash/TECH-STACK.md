# Tech Stack: PixelClash

> Technology choices, rationale, and configuration details

**Date:** 2026-02-17
**Phase:** 4 -- Design & Feature Planning

---

## Stack Overview

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | React + Vite | React 19, Vite 6 | SPA game -- no SSR/SEO needed. Vite for fast HMR and build. |
| **Language** | TypeScript | 5.x, strict mode | Type safety is mandatory. `strict: true`, no `any`. |
| **Styling** | TailwindCSS v4 + clsx | Latest | Utility-first CSS. clsx for conditional class composition. |
| **State (client)** | Zustand | 5.x | Lightweight, no boilerplate. Perfect for game state, auth state, shop state. |
| **State (server)** | TanStack Query | 5.x | Caching, invalidation, and sync for Supabase data fetching. |
| **Real-time** | Supabase Realtime | Latest | WebSocket channels for matchmaking, game state sync, and live voting. |
| **Database** | Supabase (PostgreSQL) | Free tier | Users, profiles, art storage, rankings, match history, shop inventory. |
| **Auth** | Supabase Auth | Latest | Email/password + OAuth (Google, Discord, GitHub). Free tier covers MVP. |
| **File Storage** | Supabase Storage | Free tier | Pixel art PNG storage. Images are tiny (~2-5KB each at 16x16). |
| **Canvas** | HTML5 Canvas API | Native | Direct pixel manipulation for the art editor. No external canvas library needed. |
| **Routing** | React Router | v7 | Client-side routing for SPA pages. |
| **Icons** | Lucide React | Latest | Tree-shakeable, consistent outline icons. 1000+ icons available. |
| **Animations** | Framer Motion | 12.x | Page transitions, match reveal, celebrations, staggered lists. |
| **Fonts** | @fontsource packages | Latest | Press Start 2P (headings), Inter Variable (body). No CDN links. |
| **Validation** | Zod | 3.x | Runtime type validation at API boundaries and form inputs. |
| **Payments** | Stripe | Latest | Cosmetic purchases, battle pass, Pro subscription. |
| **Hosting** | Vercel | Free tier | Static SPA deployment. Automatic HTTPS, global CDN. |
| **Version Control** | Git + GitHub | -- | Source code management. |

---

## Detailed Technology Rationale

### Why React + Vite (Not Next.js)

PixelClash is a **single-page application game**. The decision matrix:

| Criteria | React + Vite | Next.js |
|----------|-------------|---------|
| **SSR needed?** | No -- game content is not indexable by search engines | Yes -- would add unnecessary complexity |
| **SEO important?** | No -- the landing page is the only public page, and it's static | Built for SEO-heavy sites |
| **Real-time interactions?** | Yes -- all client-side, SPA is the natural fit | Server components would conflict with real-time game state |
| **Build speed** | Fast -- Vite HMR is near-instant | Slower -- Next.js has more overhead |
| **Deployment** | Simple static files on Vercel or any CDN | Requires serverless functions for SSR |
| **Bundle size** | Smaller -- only client code | Larger -- includes server runtime |

**Verdict:** React + Vite is the correct choice. Next.js would add server-side complexity that a browser game does not need.

### Why Supabase (Not Firebase, Not Custom Backend)

| Criteria | Supabase | Firebase | Custom (Express/Fastify) |
|----------|----------|----------|-------------------------|
| **Database** | PostgreSQL (relational, powerful queries) | Firestore (NoSQL, limited queries) | Any (full control) |
| **Auth** | Built-in, OAuth support, free tier generous | Built-in, excellent | Must implement |
| **Realtime** | WebSocket channels, Postgres changes | Firestore listeners | Must implement (Socket.io) |
| **Storage** | Built-in, S3-compatible | Built-in | Must configure |
| **Pricing** | Generous free tier: 500MB DB, 1GB storage, 50K MAU | Pay-as-you-go, costs scale faster | Server costs from day 1 |
| **Vendor lock-in** | Low -- standard PostgreSQL, open source | High -- proprietary APIs | None |
| **Speed to MVP** | Fast -- auth + DB + storage + realtime in one | Fast | Slow -- build everything |

**Verdict:** Supabase provides auth, database, realtime, and storage in a single service with a generous free tier. PostgreSQL gives us relational data modeling (important for rankings, match history, user relationships). The realtime channels are perfect for matchmaking and game state sync.

### Why Zustand (Not Redux, Not Context)

| Criteria | Zustand | Redux Toolkit | React Context |
|----------|---------|--------------|---------------|
| **Boilerplate** | Minimal -- ~10 lines per store | Moderate -- slices, actions, reducers | Minimal but messy at scale |
| **Performance** | Automatic selector optimization | Good with selectors | Re-renders entire tree on change |
| **DevTools** | Supported | Excellent | Limited |
| **Learning curve** | Low | Medium | Low |
| **Bundle size** | ~1KB | ~12KB | 0KB (built-in) |
| **Suitable for game state?** | Yes -- fast updates, subscribe to specific fields | Yes but heavy | No -- too many re-renders |

**Verdict:** Zustand is lightweight, fast, and has minimal boilerplate. Perfect for game state (current match, timer, canvas state) that updates frequently. TanStack Query handles all server-state caching for Supabase data.

### Why HTML5 Canvas API (Not Fabric.js, Not Konva)

| Criteria | Native Canvas API | Fabric.js / Konva |
|----------|------------------|-------------------|
| **Pixel-level control** | Full -- `putImageData`, `fillRect` | Object-based -- pixels are not natural |
| **Performance** | Best -- direct GPU access | Additional abstraction layer |
| **Bundle size** | 0KB (browser native) | 50-200KB |
| **Pixel grid rendering** | Natural -- `fillRect` per cell | Requires workarounds |
| **Learning curve** | Moderate | Lower for complex shapes |
| **Our use case** | 16x16 grid = 256 rectangles | Overkill for simple grid |

**Verdict:** The pixel art editor is a 16x16 grid of colored squares. The native Canvas API is the most performant and direct way to render and interact with a pixel grid. No library abstraction is needed.

### Why Stripe (Not Paddle, Not LemonSqueezy)

| Criteria | Stripe | Paddle | LemonSqueezy |
|----------|--------|--------|-------------|
| **Pricing** | 2.9% + $0.30 | 5% + $0.50 | 5% + $0.50 |
| **Small transactions** | Good (our items are $0.49-3.99) | High minimum fee is painful | High minimum fee is painful |
| **React SDK** | Excellent (@stripe/react-stripe-js) | Limited | Limited |
| **Subscription support** | Excellent | Good | Good |
| **Tax handling** | Stripe Tax available | Built-in (MoR) | Built-in (MoR) |
| **Developer experience** | Best-in-class | Good | Good |

**Verdict:** Stripe has the lowest per-transaction fees for small purchases (critical when items are $0.49-2.99). The React SDK is mature. Stripe Tax handles sales tax compliance. Paddle/LemonSqueezy are Merchant of Record (simpler tax handling) but their 5% + $0.50 fee structure is prohibitive for $0.49 purchases.

---

## Configuration Details

### TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Key rules:
- `strict: true` -- enables all strict type checking
- `noUncheckedIndexedAccess: true` -- array/object index access returns `T | undefined`
- **Never use `any`** -- define proper interfaces and types for everything
- **Never use `unknown`** unless doing immediate type narrowing

### Vite Configuration

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  build: {
    target: "es2022",
    sourcemap: true,
  },
});
```

### TailwindCSS Configuration

TailwindCSS v4 uses CSS-based configuration via `@theme` in `src/index.css`. All custom colors, fonts, and design tokens are defined there (see DESIGN.md for the full theme block).

### Environment Variables

```env
# .env.example (committed to repo with placeholder values)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-key-here

# Server-side only (never exposed to client)
# These would be set in Supabase Edge Functions or a separate backend if needed:
# SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
# STRIPE_SECRET_KEY=sk_test_your-key-here
# STRIPE_WEBHOOK_SECRET=whsec_your-secret-here
```

**Rules:**
- All client-exposed env vars use the `VITE_` prefix
- Secret keys (service role, Stripe secret) are NEVER in client code
- `.env` and `.env.local` are in `.gitignore`
- `.env.example` with placeholder values is committed

---

## Package Dependencies

### Core Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "@supabase/supabase-js": "^2.45.0",
    "zustand": "^5.0.0",
    "@tanstack/react-query": "^5.60.0",
    "zod": "^3.23.0",
    "clsx": "^2.1.0",
    "lucide-react": "^0.460.0",
    "framer-motion": "^12.0.0",
    "@fontsource/press-start-2p": "^5.1.0",
    "@fontsource-variable/inter": "^5.1.0",
    "@stripe/react-stripe-js": "^3.1.0",
    "@stripe/stripe-js": "^5.4.0"
  }
}
```

### Dev Dependencies

```json
{
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.7.0",
    "vite": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "eslint": "^9.0.0",
    "@eslint/js": "^9.0.0",
    "typescript-eslint": "^8.0.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "globals": "^15.0.0"
  }
}
```

### Dependency Count

- **Production:** 14 packages (lean and intentional)
- **Dev:** 10 packages (standard React + Vite tooling)
- Total: 24 direct dependencies

Every dependency has a clear purpose. No "just in case" libraries.

---

## Supabase Schema Design (High Level)

### Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `profiles` | User profiles (extends Supabase auth.users) | `id` (UUID, FK to auth.users), `display_name`, `avatar_url`, `rank_tier`, `rank_points`, `xp`, `level`, `created_at` |
| `matches` | Match records | `id`, `player1_id`, `player2_id`, `prompt_id`, `player1_art_url`, `player2_art_url`, `winner_id`, `player1_votes`, `player2_votes`, `created_at` |
| `prompts` | Drawing prompt library | `id`, `text`, `category`, `difficulty` |
| `daily_challenges` | Daily challenge definitions | `id`, `prompt_id`, `constraint_text`, `date`, `active` |
| `challenge_submissions` | Daily challenge entries | `id`, `challenge_id`, `user_id`, `art_url`, `votes`, `created_at` |
| `gallery_art` | Public gallery entries | `id`, `user_id`, `match_id`, `art_url`, `prompt_text`, `votes`, `created_at` |
| `votes` | Vote records (prevents double voting) | `id`, `voter_id`, `target_type` (match/gallery/challenge), `target_id`, `choice`, `created_at` |
| `purchases` | Shop purchase records | `id`, `user_id`, `item_type`, `item_id`, `stripe_payment_id`, `amount`, `created_at` |
| `user_inventory` | Owned cosmetic items | `id`, `user_id`, `item_type`, `item_id`, `equipped` |
| `shop_items` | Available shop items | `id`, `type` (palette/frame/title/effect), `name`, `description`, `price_cents`, `stripe_price_id`, `metadata` |

### Row Level Security (RLS)

All tables have RLS enabled. Key policies:

- `profiles`: users can read any profile, can only update their own
- `matches`: users can read matches they participated in, and matches in voting/results phase (public)
- `gallery_art`: public read, users can only insert their own
- `votes`: users can insert their own vote (one per target), can read vote counts (aggregated)
- `purchases`, `user_inventory`: users can only read/write their own
- `shop_items`: public read, no user writes (admin only)

### Realtime Channels

| Channel | Purpose | Events |
|---------|---------|--------|
| `matchmaking` | Finding opponents | Presence (who's looking for a match), broadcast (match found) |
| `match:[id]` | In-match state sync | Broadcast (prompt reveal, timer sync, game phase transitions) |
| `votes:[match_id]` | Live vote updates | Broadcast (new vote cast, running tally) |
| `challenge:[date]` | Daily challenge activity | Postgres changes (new submissions) |

---

## Hosting & Deployment

### Vercel Configuration

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20.x
- **Environment variables:** Set in Vercel dashboard (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_STRIPE_PUBLISHABLE_KEY)

### Custom Domain

- Primary: `pixelclash.io` (or `.gg`, `.art` -- whichever is available and affordable)
- Vercel provides automatic SSL/HTTPS

### Security Headers (via vercel.json)

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```

### SPA Routing (via vercel.json)

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This ensures client-side routing works -- all paths resolve to `index.html` and React Router handles them.

---

## Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (Vite HMR)
npm run dev

# Type check (no emit)
npx tsc --noEmit

# Lint
npx eslint . --max-warnings 0

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Supabase Local Development

```bash
# Install Supabase CLI
npx supabase init

# Start local Supabase (Docker required)
npx supabase start

# Apply migrations
npx supabase db push

# Generate TypeScript types from schema
npx supabase gen types typescript --local > src/types/database.ts
```

### Git Workflow

- `main` branch -- production, deployed automatically via Vercel
- Feature branches -- `feature/canvas-editor`, `feature/matchmaking`, etc.
- Commit after each major feature
- Descriptive commit messages

---

## Cost Analysis (Tech Stack)

| Service | Free Tier Limit | When We Pay | Estimated Cost at 50K MAU |
|---------|----------------|-------------|--------------------------|
| **Vercel** | 100GB bandwidth | ~100K visits/month | $20/month |
| **Supabase** | 500MB DB, 1GB storage, 50K MAU auth | 50K+ MAU or 500MB+ DB | $25/month |
| **Stripe** | No monthly fee | Per-transaction: 2.9% + $0.30 | ~$200/month (on $7K cosmetic revenue) |
| **Domain** | N/A | Day 1 | $12/year ($1/month) |
| **Total** | $0 at launch | ~$50K MAU threshold | ~$246/month |

**At launch (< 1K MAU):** $1/month (domain only). Everything else is free tier.
**At scale (50K MAU):** ~$246/month against ~$10,750/month revenue = 2.3% of revenue. Excellent margin.
