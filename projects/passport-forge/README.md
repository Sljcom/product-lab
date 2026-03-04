# PassportForge

> A simple, affordable Digital Product Passport (DPP) generator that helps small brands and artisan makers comply with upcoming EU regulations — no enterprise software required.

**Status:** Phase 6 complete — All phases done. Ready for deployment.

## Idea Overview
- **Problem:** The EU's Ecodesign for Sustainable Products Regulation (ESPR) requires Digital Product Passports starting 2026-2027, beginning with textiles, footwear, batteries, and expanding to all product categories by 2030. Small brands, artisan makers, and independent fashion labels have no idea how to comply. Existing DPP solutions (Renoon, Fairlymade, Arbor) target mid-to-large brands with complex onboarding, enterprise pricing ($500+/month), and heavy PIM integrations. A potter selling on Etsy or a small clothing brand with 50 SKUs can't justify $6,000/year for compliance software. They need something as simple as creating a Linktree page — enter your product details, get a QR code and a hosted product passport page.
- **Solution:** PassportForge lets small makers create EU-compliant Digital Product Passports in minutes. Upload product photos, fill in materials/origin/care info through a guided wizard, and get a hosted passport page with a printable QR code or NFC tag link. The passport page shows material composition, origin story, care/repair instructions, and sustainability data in a beautiful, customer-facing format that doubles as a brand storytelling tool. Free tier: 10 products. Pro ($9/month): unlimited products, custom branding, analytics on scans, bulk CSV import. The tool auto-validates against ESPR requirements and flags missing data fields before the regulation deadline hits.
- **Target Audience:** Independent fashion designers, Etsy/Shopify artisan sellers, small textile brands, handmade jewelry makers, small footwear brands, and craft producers based in or selling to the EU. Typically 1-5 person operations with 10-500 SKUs, non-technical, already stressed about running their business and now facing a new regulatory requirement they don't understand.
- **Startup Cost:** $0 (Supabase free tier for database/auth, Vercel free tier for hosting, QR code generation via open-source libraries, no external APIs required for core functionality)
- **Score:** 9/10

## Why Better Than Competitors
PassportForge is purpose-built for the long tail of small brands that enterprise DPP tools ignore. The guided wizard approach means a maker doesn't need to understand ESPR article numbers — they just answer plain questions about their product. The hosted passport page doubles as a marketing asset (origin stories, craft process photos) rather than feeling like a compliance burden. At $9/month it's 50x cheaper than enterprise alternatives. And because the EU DPP registry launches in mid-2026, there's a regulatory forcing function — brands MUST comply, creating guaranteed demand.

## Competitors
- Renoon — targets mid-to-large fashion brands; too complex and expensive for artisans and micro-brands with <100 SKUs
- Fairlymade — enterprise legal compliance suite; pricing starts in the thousands annually; overkill for small makers
- Arbor.eco — good sustainability focus but primarily serves brands with existing supply chain data infrastructure
- Manual compliance (spreadsheets + PDF) — what most small brands will default to; error-prone, not machine-readable, won't meet EU registry requirements

## Status Checklist
- [x] Phase 1: Ideation (sourced from researcher worker)
- [x] Phase 2: Market Research & Validation
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Feature Planning
- [x] Phase 5: Development
- [x] Phase 6: Review

## Local Development

### Prerequisites
- Node.js 18+
- Supabase CLI (`npx supabase start`)
- Stripe CLI (for webhook testing, optional)

### Setup
```bash
cd projects/passport-forge/app
npm install

# Start local Supabase
npx supabase start

# Start dev server
npm run dev
```

### Environment Variables
`.env.local` is pre-filled with local Supabase keys. You must supply:
- `STRIPE_SECRET_KEY` — from [Stripe test dashboard](https://dashboard.stripe.com/test/apikeys)
- `STRIPE_WEBHOOK_SECRET` — from `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe test dashboard
- `STRIPE_PRO_PRICE_ID` / `STRIPE_STUDIO_PRICE_ID` — create test products in Stripe

### What's Built
- Landing page, pricing, blog (listing + 5 full article pages with SSG), privacy, terms, custom 404
- Auth flow (login, signup, forgot password, email verification)
- Dashboard with sidebar navigation
- Product creation wizard (6 steps with ESPR compliance validation)
- Product edit wizard (pre-populated from existing data, reuses all wizard steps)
- Product detail page with full action bar (Edit, View, Copy Link, QR, PDF, Duplicate, Embed, Delete)
- Public passport page (SSR with QR code)
- Settings page (profile, data export, account deletion, custom accent color picker)
- Custom branding: Pro/Studio users can set a custom accent color applied to passport pages
- Billing page (plan comparison, Stripe checkout, portal, cancel)
- Analytics page (scan stats, daily chart, country breakdown, top products; Pro+ gated)
- CSV import page (upload, column mapping, validation, bulk create; Studio gated)
- Batch QR code download (select products, download as ZIP in PNG or SVG format)
- PDF compliance report export (individual + batch as ZIP; professional A4 PDF with QR, materials, compliance checklist)
- Product duplicate/clone (one-click copy of any product with all data, creates as draft)
- Embeddable passport widget (`/embed/[id]`) — compact iframe-ready widget with theme (light/dark), size, and section toggles; embed code generator on product detail page with live preview
- Products API (CRUD with plan limits, batch QR export, PDF export, duplicate)
- Billing API (Stripe checkout sessions, customer portal, subscription cancellation)
- Stripe webhook handler (subscription lifecycle)
- Cookie consent banner
- DevToolsPanel (dev-only floating toolbar)
- Supabase migrations (profiles, products, subscriptions, scans)

### Build Stats
- 42 routes (pages + API endpoints, including 5 statically generated blog posts)
- TypeScript strict mode — 0 errors
- Next.js 16 production build passes

## Deployment

### Vercel (Recommended)

1. Push repository to GitHub
2. Import into [Vercel](https://vercel.com) — it auto-detects Next.js
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL` — your production Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — production anon key
   - `SUPABASE_SERVICE_ROLE_KEY` — production service role key
   - `NEXT_PUBLIC_APP_URL` — your production domain (e.g., `https://passportforge.com`)
   - `STRIPE_SECRET_KEY` — Stripe live secret key
   - `STRIPE_WEBHOOK_SECRET` — from Stripe webhook endpoint config
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe live publishable key
   - `STRIPE_PRO_PRICE_ID` / `STRIPE_STUDIO_PRICE_ID` — your Stripe price IDs
   - `CRON_SECRET` — generate with `openssl rand -hex 32`
4. Set up production Supabase:
   - Create project at [supabase.com](https://supabase.com)
   - Run `supabase db push` to apply migrations
   - Verify RLS policies are active
5. Configure Stripe webhook:
   - Add endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
6. Configure custom domain in Vercel if desired

### Post-Deployment Verification
- Sign up for a new account
- Create a test product passport
- Scan the QR code on mobile
- Test Stripe checkout flow
- Verify cookie consent banner appears
