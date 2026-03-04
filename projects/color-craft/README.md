# ColorCraft

> Generate beautiful, harmonious color palettes from photos, keywords, or moods — then browse, remix, and save palettes from a community feed — with built-in contrast checking, export to CSS/Tailwind/Figma, and a daily palette feature.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

## Problem
Coolors.co is the go-to palette generator but feels like a utility, not a community. Adobe Color is buried in the Adobe ecosystem. AI color generators exist but produce random results without context. No tool combines intelligent palette generation (from photos, moods, keywords) + community curation (browse, remix, save) + developer-ready export (CSS variables, Tailwind config, Figma tokens) + accessibility checking (WCAG contrast ratios) in one beautiful, free product.

## Solution
ColorCraft is a community-powered color palette platform that combines:
- **Smart Generation:** Create palettes from uploaded photos (color extraction), moods/keywords (AI-guided), or color theory rules (complementary, triadic, etc.)
- **Community Feed:** Browse trending/new/popular palettes, remix others' palettes, save favorites to collections
- **Developer Export:** One-click export to CSS variables, Tailwind config, Figma tokens, SCSS variables
- **Accessibility First:** WCAG contrast ratio checker built into every palette — see which color pairs pass AA/AAA standards
- **Daily Palette:** A curated daily palette for inspiration (shareable)

## Target Audience
- Frontend developers and indie makers needing color palettes for every project
- UI/UX designers exploring color options
- Non-designers building products who struggle with color choices
- Tailwind CSS users who need custom theme colors
- Brand designers and artists seeking inspiration

## Key Differentiator
The intersection of community curation + developer tooling + accessibility. Coolors generates palettes but lacks community. Color Hunt has community but weak tooling. Adobe Color has both but is locked in Adobe's ecosystem. ColorCraft is free, open, community-first, and developer-focused.

## Quick Start

### Prerequisites
- Node.js 20.x LTS
- npm

### Setup
```bash
cd projects/color-craft/app
npm install
```

### Run (Demo Mode — no external services needed)
```bash
npm run dev
```

The app runs in **DEMO_MODE** by default, using mock data for the community feed. No Supabase or other external services are required to test all features locally.

### Environment Variables
Copy `.env.example` to `.env` (already done). Key variables:
- `VITE_DEMO_MODE=true` — enables mock data (default)
- `VITE_SUPABASE_URL` — Supabase URL (for production/local Supabase)
- `VITE_SUPABASE_ANON_KEY` — Supabase anon key (for production/local Supabase)

### With Local Supabase (optional)
```bash
npx supabase start        # Starts local Postgres + Auth + Storage
npx supabase status       # Get API URL and keys
# Copy the API URL and anon key into .env
# Set VITE_DEMO_MODE=false
npm run dev
```

## Features (MVP)
- [x] Palette Generator — Color Theory mode (6 harmony types)
- [x] Palette Generator — Photo Extraction mode (k-means clustering)
- [x] Palette Generator — Mood/Keyword mode (seed-based)
- [x] Color Details — HEX, RGB, HSL, OKLCH formats with one-click copy
- [x] WCAG Contrast Checker — Full contrast matrix with AA/AAA indicators
- [x] Developer Export — CSS variables, Tailwind config, SCSS, JSON
- [x] Community Feed — Browse trending/new/popular palettes (demo data)
- [x] Palette Detail — Full view with remix, export, accessibility
- [x] Daily Palette — Fresh palette each day, browse past palettes
- [x] Cookie Consent — GDPR-compliant banner
- [x] Privacy Policy page
- [x] Dark Mode — System preference detection + manual toggle
- [x] Responsive Design — Mobile-first, works on all screen sizes
- [x] Undo/Redo — Full history for generator
- [x] Lock Colors — Lock individual colors during regeneration

## Tech Stack
- React 19 + TypeScript (strict mode)
- Vite 6 (build tool)
- Tailwind CSS 4 (styling)
- Zustand (generator state)
- React Router 7 (routing)
- Framer Motion (animations)
- Lucide React (icons)
- Inter + JetBrains Mono (typography via @fontsource)
- Supabase (database/auth — optional, runs in demo mode without it)
