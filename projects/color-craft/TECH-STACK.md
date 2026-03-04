# Tech Stack: ColorCraft

## Platform Decision: React (Vite + TypeScript)

ColorCraft is a **single-page application (SPA)** — the palette generator, community feed, and export tools are all interactive client-side features. SSR/SEO is beneficial for the community feed and landing page, but the primary value (generation, export, accessibility checking) is entirely client-side.

**Decision: React + Vite** (not Next.js)

**Rationale:**
- The core product (palette generator) is a rich interactive tool — classic SPA territory
- No server-side rendering needed for the generator, export, or accessibility checker
- Community feed SEO can be addressed later with meta tags and pre-rendering if needed
- Vite's faster build times and simpler deployment vs Next.js
- No server functions needed at MVP — Supabase handles auth, database, and storage directly from the client
- Simpler deployment (static site on Vercel/Cloudflare)

---

## Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | React | 19.x | Industry standard, massive ecosystem |
| **Build Tool** | Vite | 6.x | Fast HMR, simple config, great DX |
| **Language** | TypeScript | 5.x | `strict: true`, no `any` |
| **Styling** | Tailwind CSS | 4.x | Utility-first, design system via config |
| **Class Management** | clsx | 2.x | Conditional className composition |
| **Routing** | React Router | 7.x | Client-side routing with code splitting |

## Backend & Data

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Database** | Supabase (PostgreSQL) | Free tier: 500MB DB, 50K auth users, real-time. Handles palettes, users, collections, likes. |
| **Authentication** | Supabase Auth | Email + GitHub OAuth. Built-in, no extra service. |
| **Storage** | Supabase Storage | Photo uploads for palette extraction (optional — can also process client-side only). |
| **Local Dev** | Supabase CLI | `supabase start` runs full local stack via Docker. |

## State Management

| Concern | Solution | Rationale |
|---------|----------|-----------|
| **Local UI state** | `useState` / `useReducer` | Color picker, modal open/close, form inputs |
| **Complex shared state** | Zustand | Generator state (current palette, locks, history, mode). Lightweight, no boilerplate. |
| **Server state** | TanStack Query (React Query) | Community feed, user collections, palette details. Caching, infinite scroll, optimistic updates. |

## UI Libraries

| Category | Library | Package | Rationale |
|----------|---------|---------|-----------|
| **Icons** | Lucide React | `lucide-react` | Tree-shakeable, consistent stroke icons |
| **Animations** | Framer Motion | `framer-motion` | Page transitions, card stagger, modal animations |
| **Fonts** | Inter (variable) | `@fontsource-variable/inter` | Primary UI font, variable weight |
| **Fonts** | JetBrains Mono | `@fontsource/jetbrains-mono` | Monospace for color values and code export |
| **Toasts** | Sonner | `sonner` | Minimal toast notifications (copy confirmation, save success) |
| **Color Picker** | Custom (Canvas + HSL) | — | No library — custom component gives us full control over UX and styling |

## Color Processing (Client-Side)

| Feature | Implementation | Notes |
|---------|---------------|-------|
| **Color theory harmonies** | Custom utility functions | Complementary, analogous, triadic, etc. — well-documented algorithms using HSL math |
| **Photo color extraction** | Canvas API + k-means clustering | Client-side only — no server upload needed. `<canvas>` reads pixel data, k-means groups dominant colors. |
| **Mood/keyword mapping** | Static mood→hue mapping + HSL generation | Pre-built mood dictionaries with seed-based randomization for consistency |
| **WCAG contrast ratio** | Custom utility (WCAG 2.1 formula) | Relative luminance calculation → contrast ratio → AA/AAA classification |
| **Color format conversion** | Custom utility | HEX ↔ RGB ↔ HSL ↔ OKLCH. No library needed — straightforward math. |
| **Color naming** | Static CSS named colors map | Map hex values to nearest CSS named color (148 named colors) |

## Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint** | Linting with recommended + TypeScript rules |
| **Prettier** | Code formatting |
| **TypeScript** | `strict: true` in tsconfig |
| **Zod** | Runtime validation for API inputs (Supabase RPC, form data) |

## Deployment

| Layer | Service | Notes |
|-------|---------|-------|
| **Hosting** | Vercel | Free tier, automatic deploys from GitHub, global CDN |
| **Domain** | Custom (TBD) | ~$12/year via Cloudflare Registrar |
| **CDN** | Vercel Edge Network | Included with Vercel hosting |
| **Monitoring** | Vercel Analytics | Built-in, free tier |

## Security Measures

| Measure | Implementation |
|---------|---------------|
| **Auth** | Supabase Auth with RLS (Row Level Security) on all tables |
| **Input validation** | Zod schemas on all form inputs and API boundaries |
| **XSS prevention** | React's built-in escaping + CSP headers |
| **CSRF** | Supabase handles with auth tokens |
| **Rate limiting** | Supabase edge functions (if needed), Vercel WAF |
| **Secrets** | `.env` files, never in client code. Supabase anon key is public-safe by design (RLS enforces access). |
| **Cookie consent** | Custom consent component — defer analytics until consent given |
| **Data export** | User can export all data as JSON from profile settings |
| **Account deletion** | Full data deletion via Supabase — removes user, palettes, collections, likes |

## Why NOT These Alternatives

| Alternative | Why Not |
|-------------|---------|
| **Next.js** | Over-engineered for this SPA. No server-side logic needed at MVP. Adds complexity without benefit. Can migrate later if SEO becomes critical. |
| **Vue/Svelte** | React has the largest ecosystem and team familiarity. No technical advantage for this use case. |
| **Firebase** | Supabase is PostgreSQL (relational) which is better for palette relationships, collections, and community queries. Firebase's NoSQL would require denormalization. |
| **CSS Modules / styled-components** | Tailwind is mandated and superior for rapid prototyping with design system constraints. |
| **Redux** | Overkill. Zustand is lighter, simpler, and sufficient for palette generator state. |
| **react-colorful / react-color** | Building a custom color picker gives full control over the UX. Palette tools need precise color control — third-party pickers are too generic. |

## Local Development Requirements

| Requirement | How |
|-------------|-----|
| **Node.js** | 20.x LTS |
| **Package manager** | npm |
| **Docker** | Required for Supabase CLI local stack |
| **Supabase CLI** | `npx supabase start` — runs Postgres + Auth + Storage locally |
| **Environment** | `.env` file generated from `.env.example` with local Supabase keys |
