# Tech Stack: PaletteSnap

## Platform Decision

**Web app (React + Vite)** — NOT Next.js

**Rationale:**
- PaletteSnap's core feature is 100% client-side processing (color extraction via color-thief.js, brand card rendering via Canvas API). No SSR needed for the tool itself.
- The landing/marketing page (SEO-important) will be built as the index route in the same React app, with meta tags set via `react-helmet-async`. For MVP, this is sufficient — not worth the Next.js overhead.
- Faster development: no server components, no RSC complexity, no edge runtime.
- Pure SPA is fine since the main content (brand kit tool) is behind interaction, not public URLs that need indexing.

**Exception for future:** If SEO becomes a priority (organic search for "color palette generator" driving growth), migrating the landing page to Next.js is a straightforward future step. The Supabase integration and component library are fully compatible with both.

---

## Full Stack

| Layer | Technology | Version | Why |
|-------|-----------|---------|-----|
| Framework | Vite + React | Vite 6, React 19 | Fast build, instant HMR, minimal config |
| Language | TypeScript | 5.x, strict mode | Type safety, catches errors at compile time |
| Styling | TailwindCSS | v4 | Utility-first, fast to iterate, mobile-first |
| CSS utilities | clsx | ^2.1 | Clean conditional className logic |
| Database/Auth | Supabase | latest | Free tier, Postgres, built-in auth, local CLI |
| Payments | Stripe | latest | Test mode, Stripe Elements, reliable |
| State: local | Zustand | ^5 | Lightweight global state (current kit, user session) |
| State: server | TanStack Query | ^5 | Saved kits fetching + mutations |
| Routing | React Router | v7 | SPA routing (/, /dashboard, /settings, /pricing, etc.) |
| Forms | React Hook Form + Zod | ^7 + ^3 | Type-safe forms with validation |
| Icons | Lucide React | ^0.475 | Consistent, tree-shakeable, free |
| Animations | Framer Motion | ^12 | Page transitions, brand card reveal |
| Fonts | @fontsource/dm-serif-display, @fontsource/dm-sans, @fontsource/jetbrains-mono | latest | No CDN, tree-shakeable, fast |
| Color extraction | color-thief | ^2.4 | Battle-tested client-side color extraction |
| Brand card render | html2canvas or Canvas API | TBD | PNG export of brand card |
| HTTP client | (none needed for MVP) | — | Supabase client handles DB; Stripe handles payments |
| Meta tags | react-helmet-async | ^2 | SEO meta tags, OG tags |
| Analytics | Plausible (privacy-first) | hosted | Loaded only after cookie consent |

---

## Color Extraction: color-thief.js

**Library:** `color-thief` (v2.4)
- Client-side only — image never leaves the browser
- Returns dominant color + color palette from any image
- Fast: < 100ms for typical logo images
- Works with any image format (PNG, JPG, WebP, SVG via canvas)

**How we use it:**
1. User uploads image → create `<canvas>` element in memory
2. Draw image onto canvas
3. `colorThief.getPalette(img, 7)` — extract 7 dominant colors as RGB arrays
4. Convert RGB → HSL → assign palette roles (primary = most saturated, neutrals = lowest saturation, etc.)
5. Convert to hex codes

**Alternative if color-thief fails:** `vibrant.js` (node-vibrant) — more opinionated but richer metadata (vibrant, muted, dark, light swatches). Could use this as a fallback or primary.

---

## Font Pairing Engine

**Approach:** Curated lookup table (not AI)

A curated JSON dataset of ~50 high-quality Google Font pairings, tagged by aesthetic:
```json
{
  "id": "playfair-lato",
  "heading": "Playfair Display",
  "body": "Lato",
  "aesthetics": ["warm-artisan", "professional-clean", "natural-organic"],
  "personality": "Classic and refined",
  "headingWeight": 700,
  "bodyWeight": 400
}
```

**Selection logic:**
1. User selects aesthetic tag (or we infer from color temperature)
2. Filter pairings by matching aesthetic tag
3. Return top 3 — sorted by aesthetic match score
4. Default to 3 universal pairings if no aesthetic selected (Inter+Merriweather, DM Sans+DM Serif, Plus Jakarta Sans+Lora)

**Why not Google Fonts API?** The API requires a key and has rate limits. A curated JSON file is simpler, faster, and zero-dependency. We load the selected fonts dynamically via URL injection into `<link>` tags only when needed.

---

## Brand Card Rendering

**Approach: Canvas API (hand-rolled)**

`html2canvas` is tempting but has known font rendering issues and adds 150KB. Instead, render the brand card directly using the Canvas 2D API:
1. Create `OffscreenCanvas` (1200×900)
2. Fill background, draw color swatches, render text using loaded fonts
3. `canvas.toBlob()` → trigger download

**Font loading for canvas:** Use the CSS Font Loading API (`document.fonts.load('48px "DM Serif Display"')`) to ensure fonts are loaded before drawing to canvas.

**Alternative:** If Canvas rendering is too complex, use a `<div>` brand card component + `domtoimage-modern` (better than html2canvas). Decide during Phase 5 based on quality.

---

## Database: Supabase (Local CLI)

**Local dev:** `supabase start` (Docker-based) — full Postgres + Auth + Storage + Realtime
**Tables:**
- `users` (managed by Supabase Auth)
- `brand_kits` (id, user_id, name, palette_json, fonts_json, aesthetic_tag, created_at, updated_at)
- `one_time_purchases` (id, email, stripe_payment_intent_id, kit_snapshot_json, created_at)

**RLS:** Enabled on all tables. Users can only read/write their own brand_kits.

**Migrations:** `supabase/migrations/` — versioned SQL files.

---

## Authentication: Supabase Auth

- Email + password (primary)
- Google OAuth (secondary — optional at launch)
- Session management: Supabase client handles tokens, refresh automatically
- Anonymous usage: no session required to use the tool; session required to save kits

---

## Payments: Stripe

- **One-time purchase ($4.99):** Stripe Payment Element, no subscription created
- **Pro subscription ($3.99/mo or $29/yr):** Stripe Subscription with Checkout or Payment Element
- **Test mode only** for development — `VITE_STRIPE_PUBLISHABLE_KEY` is the only client-exposed Stripe key
- **Webhook:** single Supabase Edge Function at `/api/stripe-webhook` — handles `checkout.session.completed` and `customer.subscription.*` events
- **Local webhook testing:** `stripe listen --forward-to localhost:5173/api/stripe-webhook`

---

## Hosting: Vercel

- SPA deployment: zero configuration
- Environment variables: set in Vercel dashboard
- Edge network: fast globally
- Free tier: 100GB bandwidth/month — more than sufficient for MVP

---

## Mandatory Standards

### TypeScript
- `strict: true` in `tsconfig.json`
- No `any`, no `unknown` without immediate narrowing
- Zod schemas for: API responses, form inputs, Stripe webhook payloads, Supabase query results
- Props interfaces directly above each component

### Security (per skills/security.md)
- Supabase RLS on all tables — server-enforced, not just client-side
- Stripe webhook signature verification (Supabase Edge Function)
- Input sanitization: image uploads validated (type + size), brand name sanitized before rendering to canvas
- No secrets in client bundle: only Supabase anon key (safe with RLS) + Stripe publishable key (safe by design)
- HTTPS: enforced by Vercel

### GDPR
- Cookie consent banner (Accept/Reject equally visible) before any analytics load
- Plausible analytics: loaded only after consent
- Image processing: client-side only — images never uploaded to any server
- Account users: delete account + export data features required
- Privacy policy: `/privacy` page

---

## Dev Tooling

| Tool | Purpose |
|------|---------|
| ESLint | Code quality (react + typescript rules) |
| Prettier | Formatting |
| Husky + lint-staged | Pre-commit hooks |
| Vite | Development server + build |
| `npx tsc --noEmit` | TypeScript type checking |
| Supabase CLI | Local database |
| Stripe CLI | Local webhook forwarding |

---

## Dependency List (npm install)

```bash
# Core
npm install react react-dom react-router-dom
npm install @supabase/supabase-js
npm install zustand @tanstack/react-query
npm install react-hook-form @hookform/resolvers zod

# UI & Styling
npm install clsx tailwindcss
npm install lucide-react
npm install framer-motion

# Fonts
npm install @fontsource/dm-serif-display @fontsource/dm-sans @fontsource/jetbrains-mono

# Color & Brand Card
npm install color-thief-ts  # TypeScript-native fork of color-thief
npm install vibrant.js      # fallback/alternative

# Payments
npm install @stripe/stripe-js @stripe/react-stripe-js

# Meta tags
npm install react-helmet-async

# Dev
npm install -D typescript @types/react @types/react-dom
npm install -D vite @vitejs/plugin-react
npm install -D eslint @typescript-eslint/eslint-plugin
npm install -D tailwindcss @tailwindcss/vite
```

---

## Environment Variables

```env
# .env.example
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=your-local-anon-key

VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

VITE_APP_URL=http://localhost:5173
VITE_DEMO_MODE=false

# Server-side only (Supabase Edge Functions / not in client bundle)
SUPABASE_SERVICE_ROLE_KEY=your-local-service-role-key
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```
