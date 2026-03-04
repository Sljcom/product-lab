# CollectKit

> The social home for collectors of everything physical — track, discover, trade, and connect across vinyl, trading cards, vintage toys, books, sneakers, comics, and more.

## Status
- [x] Phase 1: Ideation (Score: 8/10)
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review

## Problem

Collectors are passionate and numerous, but deeply underserved by software. They use:
- Excel/Google Sheets to track their collection (no visuals, no community)
- Discord channels (no dedicated structure for collections)
- Category-specific apps (CollX for cards, Discogs for vinyl) that don't work for multi-category collectors
- Instagram posts to show off finds (no valuation, no trading layer)

No single platform spans all physical collectible categories with modern social features, collection tracking, and community-driven discovery. CollX has major accuracy and stability issues. Discogs has poor buyer protection and poor UX. Nothing else comes close to a multi-category solution.

## Solution

CollectKit is a cross-category social collection tracker where collectors:
1. **Log their collection** — items with photos, condition, purchase price, current value
2. **Show it off** — beautiful profile showcasing their collection publicly
3. **Find others** — discover collectors with similar interests, browse public collections
4. **Trade and wishlist** — mark items as "For Trade" and browse others' wishlists
5. **Track value** — collection value over time based on community pricing data

Free forever for basic tracking. Pro for valuation history, collection analytics, and priority trade listings.

## Target Audience

- Trading card collectors (TCG, sports cards) — 40M+ players in US
- Vinyl record collectors — 50M+ vinyl buyers in US
- Vintage toy / action figure collectors — 30M+ nostalgia collectors
- Comic book collectors — 15M+ comic readers/collectors
- Sneaker collectors — 10M+ sneakerheads in US
- Book collectors, coin collectors, stamp collectors

Total addressable: 50M+ active collectors in the US alone. Global collectibles market: $464B+ (2025).

## Key Differentiator

- **Cross-category**: Only platform that works for ALL physical collectibles, not just one category
- **Social layer**: Browse others' collections, follow collectors, share finds — not just a spreadsheet
- **Trade matching**: Wishlist + "For Trade" system connects buyers/sellers/traders without marketplace fees
- **Beautiful UX**: Modern, visually-driven design vs. the dated aesthetic of CollX and Discogs
- **Free to start**: No paywall for core tracking features — grow audience first, monetize later

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### Local Development (Demo Mode)

```bash
cd app
npm install
npm run dev
```

The app starts at `http://localhost:5173` in **demo mode** — no Supabase or Stripe needed. All features work with mock data.

### With Supabase (Full Mode)

```bash
# Install Supabase CLI and start local stack
supabase start

# Copy env and fill in Supabase keys from `supabase status`
cp .env.example .env
# Edit .env: set VITE_DEMO_MODE=false, fill Supabase URL + anon key

cd app
npm install
npm run dev
```

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_SUPABASE_URL` | No (demo) | `http://localhost:54321` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | No (demo) | — | Supabase anon key |
| `VITE_DEMO_MODE` | No | `true` | Use mock data without Supabase |
| `VITE_STRIPE_PUBLISHABLE_KEY` | No | — | Stripe test mode publishable key |
| `VITE_APP_URL` | No | `http://localhost:5173` | Application URL |

### Build

```bash
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

## Tech Stack

- **Frontend:** React 18 + Vite 7 + TypeScript (strict)
- **Styling:** TailwindCSS v4 (custom dark theme)
- **State:** Zustand + TanStack Query
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Fonts:** Sora + DM Sans + JetBrains Mono (@fontsource)
- **Auth:** Supabase Auth
- **Database:** Supabase (PostgreSQL) with RLS
- **Payments:** Stripe (test mode)

## Features (MVP)

- [x] Landing page with hero, features, social proof
- [x] Email + password authentication (login/signup)
- [x] Dashboard with grid/list views, category filters, search
- [x] Add item form (5 categories, conditions, grades, trade toggle)
- [x] Item detail page with value display and delete
- [x] Explore page (trade feed with category filter)
- [x] Wishlist management
- [x] Public profile page with collection stats
- [x] Settings (profile edit, data export, delete account)
- [x] Upgrade page (Free vs Pro comparison)
- [x] Privacy policy (GDPR compliant)
- [x] Cookie consent banner (Accept/Reject equally visible)
- [x] Demo mode with realistic mock data
- [x] Route-level code splitting
- [x] Responsive design (mobile + desktop)
- [x] DevToolsPanel (dev-only)
