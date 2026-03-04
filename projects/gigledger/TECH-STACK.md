# Tech Stack: GigLedger

> Phase 4 — Technology Choices & Rationale

---

## Platform: Next.js (App Router + TypeScript)

**Choice:** Next.js 15 with App Router + TypeScript strict mode
**Rationale:**
- Landing page requires SEO optimization — Google needs to index /pricing, FAQs, and feature descriptions to capture "gig worker tax tracker" long-tail traffic
- App Router enables hybrid SSR (landing, privacy, terms) + client-side (dashboard) in one project
- Server Actions for form submissions (income entry, expense entry) without separate API routes where not needed
- TypeScript strict mode — no `any`, full type safety on all financial calculations (critical for correctness)

**Alternative considered:** React + Vite — rejected because SEO is critical for organic user acquisition. Landing page must be server-rendered.

---

## Styling: TailwindCSS + clsx

- TailwindCSS — utility-first, mobile-first responsive design
- `clsx` for complex className logic (active states, conditional variants)
- Custom theme extensions defined in DESIGN.md (sage green palette, font config, shadows)

---

## Backend / Database: Supabase

**Choice:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
**Rationale:**
- PostgreSQL for relational data (income entries linked to sources, expenses, mileage logs — all normalized)
- Supabase Auth for email/password + Google OAuth (no rolling your own auth)
- Row-Level Security (RLS) — critical for financial data; users can only ever see their own data
- Free tier: 500MB database + 50K monthly active users — more than enough for MVP
- Supabase Edge Functions for server-side tax calculations and scheduled reminders

**Schema approach:**
- `users` (via Supabase Auth)
- `tax_profiles` (filing_status, w2_income_estimate, state, user_id)
- `income_sources` (id, name, type, user_id, archived_at)
- `income_entries` (id, source_id, user_id, amount, date, note)
- `expense_entries` (id, user_id, category, amount, date, note, receipt_url)
- `mileage_entries` (id, user_id, miles, date, purpose)
- `notification_preferences` (user_id, quarterly_reminders, email_reminders)

---

## Authentication: Supabase Auth

- Email + password
- Google OAuth (via Supabase Auth providers)
- Session management via Supabase cookies (Next.js middleware)
- Password reset via email
- No Clerk/NextAuth needed — Supabase Auth is sufficient for this use case

---

## Payments: Stripe

- Stripe Checkout for Pro subscription ($5/mo or $45/yr)
- Stripe Customer Portal for self-serve billing management (cancel, update card)
- Stripe Webhooks for subscription lifecycle (created, cancelled, failed)
- Free tier gating: check `subscription_status` in Supabase user profile

---

## PDF Export: @react-pdf/renderer or jsPDF

**Choice:** `@react-pdf/renderer`
**Rationale:**
- Server-side PDF generation via Next.js API route
- Styled PDF output with the GigLedger brand (colors, typography)
- Better output quality than jsPDF for tabular financial data

---

## Charts: Recharts

- Monthly income trend chart (line chart)
- Income breakdown by source (donut/pie chart)
- Quarterly tax breakdown (bar chart)
- Lightweight, React-native, no heavy dependencies

---

## Animations: Framer Motion

- Page transitions (`AnimatePresence`)
- Owe-O-Meter fill animation (spring physics)
- Number count-up animations
- Toast notifications

---

## Icons: Lucide React

- Consistent outline style
- Tree-shakeable
- All icons listed in DESIGN.md

---

## Typography: @fontsource packages

- `@fontsource/inter` — UI font (300, 400, 500, 600, 700)
- `@fontsource/jetbrains-mono` — Financial figures (400, 500)

---

## Email: Resend

- Quarterly tax reminder emails
- Account confirmation emails
- Free tier: 100 emails/day — sufficient for MVP
- Simple HTML templates

---

## Hosting: Vercel

- Zero-config deployment for Next.js
- Edge Network for fast global load times
- Free tier: unlimited deploys, generous bandwidth
- Vercel Cron Jobs for quarterly reminder scheduling (trigger Supabase Edge Functions)

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

- `strict: true` — enables all strict checks
- No `any` anywhere in the codebase
- Zod for runtime validation on all API routes and form inputs
- Proper types for all Supabase query results

---

## Security

- Supabase RLS on every table — server-enforced, not just client-side
- Zod validation on all input forms and API routes
- CSRF protection via Next.js
- Security headers via `next.config.js` (CSP, HSTS, X-Frame-Options)
- No secrets in client code — all Supabase anon key is safe; service role key only in server environment variables
- Rate limiting on auth endpoints via Supabase (built-in)

---

## Development Tools

- `npx tsc --noEmit` — TypeScript checking
- `npx eslint .` — Linting
- ESLint + Prettier configured

---

## Summary Decision Matrix

| Concern | Choice | Alternative | Reason |
|---------|--------|-------------|--------|
| Framework | Next.js 15 | React+Vite | SEO needed for landing page |
| Database | Supabase | PlanetScale | Auth included, RLS built-in, free tier |
| Auth | Supabase Auth | Clerk | Already using Supabase, no extra cost |
| Payments | Stripe | Paddle | Industry standard, better docs |
| PDF | @react-pdf/renderer | Puppeteer | Simpler, no browser needed |
| Charts | Recharts | Chart.js | React-native API, lighter |
| Email | Resend | SendGrid | Simpler API, generous free tier |
| Hosting | Vercel | Cloudflare Pages | Best Next.js support |
