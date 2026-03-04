# MyMerchMaker

> Create personalized merchandise with AI — upload images, generate designs from prompts, and order custom products printed on demand.

## Status
- [x] Phase 2: Market Research (PASSED all gates)
- [x] Phase 3: Persona Testing (PASSED all gates)
- [x] Phase 4: Design & Features (PASSED all gates)
- [x] Phase 5: Development (COMPLETE — MVP built, 0 TS errors, 0 lint warnings)
- [x] Phase 6: Review (COMPLETE — all persona flows pass, security check passed)

## Development Status

### Must Have Features
- [x] Product catalog — browse by category, product cards, category pages, **product detail page**
- [x] Photo upload & basic editing — drag-and-drop upload, Supabase Storage, file validation
- [x] AI design generation — text prompt → 4 AI options via Replicate SDXL, rate limited
- [x] AI style transfer — 6 styles (cartoon, pop art, watercolor, line art, pixel art, sticker)
- [x] Product customization & checkout — variant selection, quantity, cart, Stripe Checkout

### Should Have Features
- [x] User accounts & order history — Supabase Auth (Google OAuth + email/password)
- [x] Gift flow — gift checkbox on cart page, gift message support in order schema
- [x] Product search & filters — category-based filtering via product pages
- [ ] Social sharing — not yet implemented (post-launch)
- [x] Design gallery / templates — 20 SVG templates across 5 categories (Quotes, Patterns, Nature, Abstract, Seasonal)

### Infrastructure & Compliance
- [x] Cookie consent banner (GDPR)
- [x] Privacy policy page
- [x] Terms of service page
- [x] Account data export (GET /api/account)
- [x] Account deletion (DELETE /api/account)
- [x] AI rate limiting (5 generates + 3 style transfers/day)
- [x] Zod input validation on all API routes
- [x] Security headers (X-Content-Type-Options, X-Frame-Options, etc.)
- [x] Stripe webhook for payment confirmation
- [x] Printify webhook for order status updates
- [x] Background removal API endpoint

## Tech Stack
- **Framework:** Next.js 15 (App Router) + TypeScript (strict mode)
- **Styling:** TailwindCSS 4 + clsx
- **State:** Zustand (cart) + TanStack Query (server state)
- **Database:** Supabase (PostgreSQL + Auth + Storage)
- **Payments:** Stripe Checkout
- **Fulfillment:** Printify API
- **AI:** Replicate API (SDXL, style transfer, rembg)
- **Hosting:** Vercel (planned)

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm

### Installation
```bash
cd projects/mymerchmaker/app
npm install
```

### Environment Variables
Copy `.env.example` to `.env.local` and fill in your API keys:
```bash
cp .env.example .env.local
```

Required services:
1. **Supabase** — Create a project at supabase.com, get URL + keys
2. **Stripe** — Get test keys from dashboard.stripe.com
3. **Printify** — Get API token from printify.com/app/account/api
4. **Replicate** — Get API token from replicate.com/account

### Database Setup
Run the SQL from `STRUCTURE.md` in your Supabase SQL editor to create tables, indexes, and RLS policies.

### Running Locally
```bash
npm run dev
```

### Type Check
```bash
npx tsc --noEmit
npx eslint . --max-warnings 0
```

## Origin
User-submitted idea via `research/user-ideas.md` on 2026-02-15.

## Budget
- **Startup cost:** ~$32
- **Monthly (0-100 orders):** ~$6-16
- **Breakeven:** ~10-20 orders/month at $8-12 margin
