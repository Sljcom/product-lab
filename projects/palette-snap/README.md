# PaletteSnap

> Upload your logo or a photo — get a complete brand kit (colors, fonts, style guide) in 30 seconds. For solopreneurs who can't afford a designer.

## Status
- [x] Phase 2: Market Research (PASS — all gates met)
- [x] Phase 3: Persona Testing (PASS — 5/5 try, 4/5 pay)
- [x] Phase 4: Design & Features (PASS — all gate criteria met)
- [x] Phase 5: Development (COMPLETE — 56 files, 9,417 insertions, TypeScript 0 errors, HTTP 200 verified)
- [x] Phase 6: Review (COMPLETE — 8.5/10, SHIP IT)

**Current Phase:** COMPLETE — All phases done
**Phase 6 Completed:** 2026-02-17
**Score:** 7.5/10 (Cycle 20 ideation)
**Date Started:** 2026-02-17
**Phase 5 Completed:** 2026-02-17

## Problem

41.8 million solopreneurs in the US need to look professional, but hiring a designer costs $500–$5,000. Existing tools like Canva require design knowledge, Looka and Brandmark charge $65–$300 upfront for a logo but not a full brand system, and Adobe Color gives you palettes but no font pairings or style guide. There's no single tool that takes a photo/logo and outputs a complete, usable brand kit instantly for free.

## Solution

PaletteSnap extracts the dominant colors from an uploaded image (logo, product photo, mood image), generates a harmonious color palette with primary/secondary/accent/neutral assignments, suggests Google Font pairings that complement the aesthetic, and produces a downloadable brand style guide card. 100% client-side at MVP — no server needed, no account required to try.

## Target Audience

- **Primary:** Solopreneurs, freelancers, Etsy/Shopify sellers launching a new brand
- **Secondary:** Early-stage startups, small restaurants/cafés, local service businesses
- **Adjacent:** Design students, hobbyists exploring color theory

## Key Differentiator

1. **Input-to-kit pipeline** — one upload, complete brand system (not just a palette)
2. **Zero friction** — works without signup, instantly in the browser
3. **Font pairings included** — fills the gap competitors miss
4. **Downloadable style guide** — shareable PNG card with hex codes, fonts, examples
5. **Solopreneur-first UI** — language and design for non-designers, not designers

## Phase 4 Decisions Summary

### Visual Identity
- **Color palette:** Ink Plum (#2D1B69) primary, Coral Bloom (#F06449) secondary, Golden Hour (#F5C842) accent, Canvas (#FAF8F5) background
- **Typography:** DM Serif Display (headings) + DM Sans (body) + JetBrains Mono (code/hex)
- **Aesthetic:** Warm-confident; reference Stripe + Loom; generous whitespace on warm off-white background
- **Icons:** Lucide React — never emojis
- **Animations:** Framer Motion for page transitions; CSS transitions for micro-interactions

### Tech Stack
- **Platform:** React + Vite (not Next.js — no SSR needed, pure SPA)
- **Color extraction:** Client-side Canvas API (custom implementation, no color-thief-ts dependency needed)
- **Font pairing:** Curated JSON dataset + dynamic Google Fonts injection
- **Brand card export:** Canvas 2D API → PNG download
- **Database/Auth:** Supabase (local CLI for dev)
- **Payments:** Stripe (one-time $4.99 + Pro $3.99/mo)
- **Hosting:** Vercel

### Monetization
- Free: upload, extract, download PNG brand card (no signup)
- One-time $4.99: full kit export (CSS vars, PDF, font pack)
- Pro $3.99/mo: saved kits, multiple exports, CSS/Figma exports

## Quick Start

```bash
# 1. Clone and install
cd projects/palette-snap/app
npm install

# 2. Set up environment (optional — core feature works without any credentials)
cp .env.example .env
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY for auth/saved kits
# Fill in VITE_STRIPE_PUBLISHABLE_KEY for payments

# 3. Start local Supabase (requires Docker — only needed for auth/saved kits)
cd ../  # go to projects/palette-snap/
supabase start
supabase db push  # apply migrations

# 4. Start the app
cd app/
npm run dev
# → http://localhost:5173
```

**Core feature works without any credentials** — upload an image, extract colors, download PNG brand card. No signup, no env vars needed for the core flow.

### Env vars required for full functionality:
| Variable | Purpose | Required for |
|----------|---------|-------------|
| `VITE_SUPABASE_URL` | Local/remote Supabase | Auth, saved kits |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key | Auth, saved kits |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe test key | Payments (Pro/one-time) |

## Documents

| File | Status | Description |
|------|--------|-------------|
| [MARKET-ANALYSIS.md](MARKET-ANALYSIS.md) | COMPLETE | Competitors, market size, trends, differentiation |
| [MONETIZATION.md](MONETIZATION.md) | COMPLETE | Revenue plan, costs, projections |
| [PERSONAS.md](PERSONAS.md) | COMPLETE | 5 user personas — 5/5 try, 4/5 pay |
| [FEATURES.md](FEATURES.md) | COMPLETE | MoSCoW feature list, GDPR checklist |
| [USER-FLOW.md](USER-FLOW.md) | COMPLETE | User journey maps by persona |
| [DESIGN.md](DESIGN.md) | COMPLETE | Visual design direction, colors, fonts, components |
| [TECH-STACK.md](TECH-STACK.md) | COMPLETE | Full technology decisions with rationale |
| [STRUCTURE.md](STRUCTURE.md) | COMPLETE | Project architecture and build order |
| [REVIEW.md](REVIEW.md) | IN PROGRESS | Phase 6 self-review |

## Development Feature Checklist (Phase 5) — COMPLETE

- [x] Project setup (Vite + React + TypeScript + TailwindCSS 4)
- [x] Visual identity (TailwindCSS @theme config, fonts via @fontsource, Logo.tsx SVG, globals.css)
- [x] App shell (React Router, CookieConsent, DevToolsPanel)
- [x] Color extraction (client-side Canvas API — images never leave browser)
- [x] Color role assigner (primary/secondary/accent/neutral-light/neutral-dark)
- [x] Font pairing engine (20+ curated pairings + dynamic Google Fonts injection)
- [x] Aesthetic tag selector (minimal, bold, playful, luxury, organic, etc.)
- [x] Zustand brand kit store (colors, pairing, aesthetic, brand name, image URL)
- [x] Landing page (hero + upload zone + how it works + pricing preview + footer)
- [x] Results page (split panel: controls left, brand card preview right, sticky)
- [x] PNG export (Canvas 2D API, 1200×900px brand card)
- [x] Shareable URL (kit state encoded in URL query params)
- [x] Authentication (Supabase Auth — email/password + Google OAuth ready)
- [x] Saved kits (Dashboard — Pro feature, with skeleton loading + empty state)
- [x] Settings page (data export JSON, account deletion with confirm modal)
- [x] Payments (Stripe — one-time $4.99 + Pro $3.99/mo, wired to Supabase profiles)
- [x] Supporting pages (Pricing + FAQ, About, Privacy policy, 404)
- [x] Illustrations (Logo SVG, HeroIllustration SVG, EmptyKits SVG, NotFound SVG)
- [x] Polish (Framer Motion animations, responsive mobile-first, TypeScript strict 0 errors)
- [x] GDPR (Cookie consent with equal Accept/Reject, data export JSON, account deletion, privacy page)
- [x] Supabase migrations (001_init.sql: schema, 002_rls.sql: Row Level Security)
- [x] Git committed (56 files, 9,417 insertions)
