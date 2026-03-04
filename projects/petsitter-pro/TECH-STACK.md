# Tech Stack: PetSitter Pro

> Phase 4 — Technology Choices

---

## Framework: Next.js 15 (App Router + TypeScript strict)
**Rationale:** SEO-critical landing page for "pet sitting software" keywords. Same rationale as GigLedger — SSR for marketing pages, client-side for app dashboard.

## Styling: TailwindCSS + clsx
Standard utility-first styling. Warm gray + teal custom theme.

## Backend: Supabase
- PostgreSQL for clients, pets, bookings, invoices, reports
- Supabase Auth for email/password
- Supabase Storage for visit report photos (5MB/photo, up to 5 photos/visit)
- Row-Level Security on all tables — sitters only ever see their own data
- Free tier: 500MB DB + 1GB storage — sufficient for MVP

## Payments: Stripe
- Stripe Connect for client-to-sitter payments (sitter onboards as a Stripe Express account)
- Stripe Checkout for Pro subscription ($12/mo)
- Stripe Customer Portal for billing management

## File Storage: Supabase Storage
- Visit report photos (images resized to max 1200px wide on upload)
- Business logo upload for invoices/reports
- Public URLs for sharing visit report cards

## Image Optimization: Next.js Image
- `next/image` for all display images (automatic WebP, lazy load)

## PDF: @react-pdf/renderer
- Generate branded invoice PDFs (email attachment + download)
- Visit report cards as shareable HTML page (not PDF — looks better on mobile)

## Email: Resend
- Invoice delivery emails
- Visit report notification emails
- New booking request notifications

## Hosting: Vercel
- Zero-config Next.js deployment
- Edge functions for performance

## TypeScript
- `strict: true` — no `any`
- Zod validation on all API routes and form inputs

## Security
- Supabase RLS on all tables
- Payment data never stored locally — Stripe handles it
- CORS configured for API routes
- Security headers in `next.config.ts`
- Input sanitization via Zod schemas
