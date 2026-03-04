# Tech Stack: TipJar Pro

> Phase 4 — Technology Choices

---

## Framework: Next.js 15 (App Router + TypeScript strict)

**Rationale:**
- Landing page needs SSR for SEO ("creator support page," "Ko-fi alternative")
- Public creator pages (`/[slug]`) need SSR for social media link previews (og:image, og:description)
- Dashboard is client-side heavy (real-time analytics, live page preview)
- App Router's route groups (`(creator)`, `(public)`) enable different layouts cleanly

## Styling: TailwindCSS + clsx

Standard utility-first styling. Custom indigo+amber theme defined in `tailwind.config.ts`. `clsx` for complex conditional class management.

## Backend: Supabase

- **PostgreSQL** for creators, supporters, tiers, posts, tips, subscriptions
- **Supabase Auth** for email/password + Google OAuth (creator accounts only)
- **Row-Level Security** — creators only ever see their own data
- **Supabase Storage** for profile photos (resized on upload, max 500KB)
- **Free tier sufficient for MVP** — 500MB DB + 1GB storage

## Payments: Stripe Connect + Stripe Billing

- **Stripe Connect Express** — creators onboard as Express accounts. Funds go directly to creator bank. Platform takes cut via `application_fee_amount` parameter.
- **Stripe Billing / Subscriptions** — manages recurring supporter subscriptions. Supporter management (pause/cancel) handled via Stripe Customer Portal.
- **Stripe Elements (embedded checkout)** — avoids redirect, keeps the checkout inside the creator's page for better conversion.
- **Apple Pay / Google Pay** — enabled automatically via Stripe Payment Request Button.
- **Stripe Tax** (post-MVP) — EU VAT handling.

## Email: Resend

- Supporter confirmation emails after payment
- Creator notifications for new supporters + tips
- Magic links for gated content access
- Monthly earnings summary email (creator)

## Markdown Editor: @uiw/react-md-editor or @tiptap/react

- Tiptap (headless rich text) preferred — supports markdown shortcuts, custom extensions, clean React API
- Used for post creation in the creator dashboard

## PDF: Not needed (no invoices — Stripe handles receipts)

## Analytics: Plausible.io (privacy-first)

- Open-source, GDPR-compliant analytics (no cookies required for basic tracking)
- Embed script loaded only after cookie consent
- Used for: page views, traffic sources on creator pages
- Creator-visible analytics built from raw Supabase data (not relying on Plausible for creator dashboard)

## Charts: Recharts

- Used for earnings trend chart and conversion rate chart in creator dashboard
- Lightweight, TypeScript-friendly

## Animations: Framer Motion

- Goal bar fill animation (count-up)
- Checkout panel slide-up
- Thank-you confetti (`canvas-confetti` package)
- Dashboard chart animations

## Hosting: Vercel

- Zero-config Next.js deployment
- Edge functions for dynamic og:image generation per creator page
- Fast global CDN for public creator pages

## TypeScript: strict mode

- `strict: true` in tsconfig
- No `any`, no `unknown` without narrowing
- Zod schemas for all API route inputs and form validation

## Security

- Supabase RLS on all tables
- Stripe signature verification on webhook handler
- CORS configured for API routes
- Security headers via `next.config.ts` (CSP, HSTS, X-Frame-Options, etc.)
- Rate limiting on public-facing API routes (Vercel Edge middleware or `@upstash/ratelimit`)
- Input sanitization via Zod
- No secrets in client code (env variables properly namespaced)

## Key Library Summary

| Purpose | Library |
|---------|---------|
| Framework | Next.js 15 (App Router) |
| Styling | TailwindCSS + clsx |
| Auth | Supabase Auth |
| Database | Supabase (PostgreSQL + RLS) |
| Storage | Supabase Storage |
| Payments | Stripe Connect + Stripe Billing |
| Email | Resend |
| Rich text editor | Tiptap |
| Charts | Recharts |
| Animations | Framer Motion + canvas-confetti |
| Validation | Zod |
| Icons | lucide-react |
| Fonts | @fontsource/inter, @fontsource/jetbrains-mono, @fontsource/cal-sans |
| Analytics | Plausible.io (privacy-first, consent-gated) |
