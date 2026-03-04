# SoundShelf

> Mix your perfect focus environment — rain, café noise, lo-fi piano — save named presets, and share your favorite soundscapes with a community of deep workers.

## Status
- [x] Phase 2: Market Research (PASS — all gates met)
- [x] Phase 3: Persona Testing (PASS — 5/5 try, 3/5 pay)
- [x] Phase 4: Design & Features (PASS — all output files complete, gate passed)
- [x] Phase 5: Development (COMPLETE — TypeScript 0 errors, HTTP 200 confirmed)
- [x] Phase 6: Review (COMPLETE — Score 8/10 — SHIP IT)

**Current Phase:** COMPLETE — All phases done
**Score:** 7/10 (Cycle 20 ideation)
**Date Started:** 2026-02-17

## Problem

Remote workers and students use background audio to focus, but existing options are frustrating: YouTube white noise plays ads mid-session, Spotify has music but no ambient mixing, Noisli exists but is limited and feels dated, Brain.fm costs $7/month just to play focus music. Nobody has combined interactive mixing + named presets + social sharing into a polished, community-driven tool.

## Solution

SoundShelf is a web-based ambient soundscape mixer powered by the Web Audio API. Users layer up to 6 sound tracks (rain, café, fire, birds, ocean, lo-fi beats, white noise, keyboard typing) with individual volume controls. They save named "shelves" (their presets — e.g. "rainy café morning" or "forest coding session"), and optionally share them publicly. A community feed shows popular shared shelves.

## Phase 4 Decisions

- **Platform:** React + Vite (SPA) — PWA requirements + Web Audio API = no SSR needed
- **Visual identity:** Deep slate (#0A0F1E) + Amber Glow (#F59E0B) — "Lo-Fi Sanctuary" dark aesthetic
- **Fonts:** Space Grotesk (headings) + Inter (body) + JetBrains Mono (mono)
- **Icons:** Lucide React (outline style)
- **Animations:** Framer Motion for page transitions + shelf feed; CSS @keyframes for waveform
- **MVP scope:** 12 free sounds, 4-layer free / 6-layer Pro, 1 shelf free / unlimited Pro, community feed, PWA offline (Pro)
- **Audio engine:** Native Web Audio API (AudioContext + GainNode per layer)

## Quick Start

```bash
# 1. Install dependencies
cd app
npm install

# 2. Copy env file (DEMO_MODE=true by default — no Supabase needed)
cp .env.example .env

# 3. Run the app
npm run dev

# App loads at http://localhost:5173
# Use DevTools panel (bottom-right) to log in as test user and load test shelves
```

### With Live Supabase (optional)

```bash
# Install Supabase CLI
brew install supabase/tap/supabase

# Start local Supabase (Docker required)
supabase start
supabase db push  # applies migrations

# Copy the output API URL and anon key to .env
# Set VITE_DEMO_MODE=false
```

### With Stripe (optional)

1. Get test API keys from [Stripe dashboard](https://dashboard.stripe.com/test/apikeys)
2. Add to `.env`: `VITE_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`
3. Create price IDs in Stripe and add to `.env`: `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY`
4. Forward webhooks locally: `stripe listen --forward-to localhost:5173/api/stripe`

## Documents

| File | Status | Description |
|------|--------|-------------|
| [MARKET-ANALYSIS.md](MARKET-ANALYSIS.md) | Done | Competitors, market size, trends, differentiation |
| [MONETIZATION.md](MONETIZATION.md) | Done | Revenue plan, costs, projections, break-even |
| [PERSONAS.md](PERSONAS.md) | Done | 5 user personas and simulated journeys |
| [FEATURES.md](FEATURES.md) | Done | MoSCoW feature list |
| [USER-FLOW.md](USER-FLOW.md) | Done | Step-by-step user journey with screens |
| [DESIGN.md](DESIGN.md) | Done | Visual design direction, colors, fonts, aesthetic |
| [TECH-STACK.md](TECH-STACK.md) | Done | Technology choices and rationale |
| [STRUCTURE.md](STRUCTURE.md) | Done | Architecture and directory layout |

## Checklist (Phase 5 Features)

### Must Have
- [x] Multi-layer sound mixer (4 sounds free, 6 Pro) via Web Audio API
- [x] 12 CC0 sound library (16 total including 4 Pro) with individual volume sliders
- [x] Anonymous mixing (no login required)
- [x] Save named shelves (1 free, requires account)
- [x] Community shelf feed (paginated, sortable popular/newest)
- [x] Shareable shelf URLs (/shelf/[slug])
- [x] Email + password auth (Supabase Auth)
- [x] GDPR: cookie consent, privacy page, data export flow planned, delete account flow planned
- [x] Visual identity: Space Grotesk + Inter, Amber + Slate dark theme
- [x] Custom SVG illustrations: Logo, HeroMixer, EmptyShelves, NotFound
- [x] Persistent mini-player (audio continues across route changes)
- [x] Supabase migrations (001-003)
- [x] DevToolsPanel mounted in root

### Should Have
- [ ] Stripe Pro subscription ($3.99/mo or $29/yr) — UI ready, backend needs Stripe keys
- [x] 6-layer mixing for Pro (logic in place, plan-gated)
- [x] Extended sound library for Pro (4 Pro sounds in SOUNDS.ts)
- [x] Private shelves (Pro only, enforced in SaveShelfModal)
- [ ] PWA manifest + installable — vite-plugin-pwa installed, needs config
- [ ] Focus timer overlay (25/50 min Pomodoro)
- [ ] Keyboard shortcuts (Space = master play/pause)
