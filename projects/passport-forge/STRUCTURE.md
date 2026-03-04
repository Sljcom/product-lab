# PassportForge — Project Structure

*Completed: 2026-02-22*

---

## Directory Layout

```
projects/passport-forge/app/
├── .env.example                    # All required env vars with descriptions
├── .env.local                      # Local dev values (gitignored)
├── .gitignore
├── next.config.ts
├── tailwind.config.ts              # Extended with PassportForge design tokens
├── tsconfig.json                   # strict: true
├── package.json
│
├── public/
│   └── og-image.png                # Default Open Graph image
│
├── supabase/
│   ├── config.toml                 # Supabase CLI config
│   ├── seed.sql                    # Sample data for local development
│   └── migrations/
│       ├── 001_create_profiles.sql
│       ├── 002_create_products.sql
│       ├── 003_create_scans.sql
│       ├── 004_create_subscriptions.sql
│       └── 005_enable_rls.sql
│
└── src/
    ├── app/
    │   ├── layout.tsx              # Root layout: fonts, metadata, providers
    │   ├── page.tsx                # Landing page (marketing)
    │   ├── globals.css             # Tailwind imports + custom CSS vars
    │   ├── error.tsx               # Global error boundary (custom illustration + recovery)
    │   ├── not-found.tsx           # Custom 404 page (broken QR code illustration)
    │   │
    │   ├── (marketing)/            # Public marketing pages (no auth)
    │   │   ├── error.tsx           # Marketing route error boundary
    │   │   ├── pricing/
    │   │   │   └── page.tsx
    │   │   ├── blog/
    │   │   │   ├── page.tsx        # Blog listing page
    │   │   │   └── [slug]/
    │   │   │       └── page.tsx    # Individual blog post (SSG via generateStaticParams)
    │   │   ├── privacy/
    │   │   │   └── page.tsx
    │   │   └── terms/
    │   │       └── page.tsx
    │   │
    │   ├── (auth)/                 # Auth pages
    │   │   ├── error.tsx           # Auth route error boundary
    │   │   ├── login/
    │   │   │   └── page.tsx
    │   │   ├── signup/
    │   │   │   └── page.tsx
    │   │   ├── verify/
    │   │   │   └── page.tsx
    │   │   └── forgot-password/
    │   │       └── page.tsx
    │   │
    │   ├── (dashboard)/            # Authenticated dashboard (sidebar layout)
    │   │   ├── layout.tsx          # Dashboard layout: sidebar + topbar
    │   │   ├── error.tsx           # Dashboard route error boundary (preserves sidebar)
    │   │   ├── dashboard/
    │   │   │   └── page.tsx        # Product overview / home
    │   │   ├── products/
    │   │   │   ├── page.tsx        # Product list
    │   │   │   ├── new/
    │   │   │   │   └── page.tsx    # Product creation wizard
    │   │   │   └── [id]/
    │   │   │       ├── page.tsx    # Product detail view
    │   │   │       ├── edit/
    │   │   │       │   └── page.tsx # Product edit wizard (pre-populated)
    │   │   │       └── qr/
    │   │   │           └── page.tsx # QR code preview & download
    │   │   ├── import/
    │   │   │   └── page.tsx        # CSV bulk import (Studio)
    │   │   ├── analytics/
    │   │   │   └── page.tsx        # Scan analytics (Pro+)
    │   │   ├── settings/
    │   │   │   └── page.tsx        # Account & brand settings (tabbed)
    │   │   └── billing/
    │   │       └── page.tsx        # Subscription management
    │   │
    │   ├── p/                      # Public passport pages
    │   │   └── [brand]/
    │   │       └── [slug]/
    │   │           └── page.tsx    # Public product passport page (SSR)
    │   │
    │   ├── embed/                  # Embeddable passport widget (iframe-friendly)
    │   │   └── [id]/
    │   │       ├── layout.tsx     # Minimal layout (no nav/footer/cookie)
    │   │       └── page.tsx       # Compact passport widget (SSR, supports theme/sections params)
    │   │
    │   └── api/
    │       ├── products/
    │       │   ├── route.ts        # GET (list), POST (create)
    │       │   ├── [id]/
    │       │   │   ├── route.ts    # GET, PATCH, DELETE
    │       │   │   ├── qr/
    │       │   │   │   └── route.ts # GET — generate QR code
    │       │   │   ├── pdf/
    │       │   │   │   └── route.ts # GET — generate PDF compliance report
    │       │   │   └── duplicate/
    │       │   │       └── route.ts # POST — duplicate product with new slug
    │       │   ├── qr-batch/
    │       │   │   └── route.ts    # POST — batch QR codes as ZIP
    │       │   ├── pdf-batch/
    │       │   │   └── route.ts    # POST — batch PDF reports as ZIP
    │       │   ├── import/
    │       │   │   └── route.ts    # POST — CSV import
    │       │   └── export/
    │       │       └── route.ts    # GET — export products JSON
    │       ├── validate/
    │       │   └── route.ts        # POST — ESPR compliance check
    │       ├── scans/
    │       │   └── route.ts        # POST — record scan (public)
    │       ├── analytics/
    │       │   └── route.ts        # GET — scan analytics
    │       ├── account/
    │       │   ├── delete/
    │       │   │   └── route.ts    # DELETE — delete account
    │       │   └── export/
    │       │       └── route.ts    # GET — export account data
    │       └── webhooks/
    │           └── stripe/
    │               └── route.ts    # POST — Stripe webhook handler
    │
    ├── components/
    │   ├── ui/                     # Shared UI primitives
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Textarea.tsx
    │   │   ├── Select.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Card.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Toast.tsx
    │   │   ├── Skeleton.tsx
    │   │   ├── Tabs.tsx
    │   │   ├── ProgressBar.tsx
    │   │   └── FileUpload.tsx
    │   │
    │   ├── layout/                 # Layout components
    │   │   ├── Sidebar.tsx
    │   │   ├── Topbar.tsx
    │   │   ├── Footer.tsx
    │   │   └── MobileNav.tsx
    │   │
    │   ├── brand/                  # Brand-related components
    │   │   ├── Logo.tsx            # SVG logo/wordmark component
    │   │   └── BrandSetupForm.tsx
    │   │
    │   ├── passport/               # Passport page components (public)
    │   │   ├── PassportPage.tsx    # Full passport page layout
    │   │   ├── MaterialChart.tsx   # Material composition visualization
    │   │   ├── CareIcons.tsx       # Care instruction icons
    │   │   ├── OriginSection.tsx   # Origin & story section
    │   │   ├── SustainabilitySection.tsx
    │   │   └── PassportBorder.tsx  # Decorative SVG border element
    │   │
    │   ├── wizard/                 # Product creation wizard
    │   │   ├── WizardLayout.tsx    # Wizard container + progress
    │   │   ├── CategoryStep.tsx
    │   │   ├── BasicInfoStep.tsx
    │   │   ├── MaterialsStep.tsx
    │   │   ├── OriginStep.tsx
    │   │   ├── CareStep.tsx
    │   │   └── ReviewStep.tsx
    │   │
    │   ├── products/               # Product management components
    │   │   ├── ProductCard.tsx
    │   │   ├── ProductList.tsx
    │   │   ├── ProductFilters.tsx
    │   │   ├── ComplianceBadge.tsx
    │   │   └── QRCodePreview.tsx
    │   │
    │   ├── analytics/              # Analytics components
    │   │   ├── ScanChart.tsx
    │   │   └── ScanStats.tsx
    │   │
    │   ├── illustrations/          # Custom SVG illustrations
    │   │   ├── EmptyDashboard.tsx
    │   │   ├── WizardIntro.tsx
    │   │   ├── ComplianceComplete.tsx
    │   │   ├── NotFound.tsx
    │   │   ├── ErrorState.tsx       # Shield + warning + repair tools (for error pages)
    │   │   └── OnboardingWelcome.tsx
    │   │
    │   ├── ComplianceProgress.tsx   # EU compliance progress widget: SVG ring + deadline countdown
    │   ├── EmbedCodeGenerator.tsx   # Embed code generator with theme/size/section config + live preview
    │   ├── QueryProvider.tsx        # TanStack Query client provider (wraps QueryClientProvider)
    │   ├── CookieConsent.tsx       # GDPR cookie consent banner
    │   └── DevToolsPanel.tsx       # Dev-only floating toolbar
    │
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts           # Browser Supabase client
    │   │   ├── server.ts           # Server-side Supabase client
    │   │   ├── middleware.ts       # Auth middleware for protected routes
    │   │   └── admin.ts            # Service role client (webhooks only)
    │   │
    │   ├── stripe/
    │   │   ├── client.ts           # Stripe SDK instance
    │   │   ├── config.ts           # Price IDs, plan config
    │   │   └── webhooks.ts         # Webhook event handlers
    │   │
    │   ├── validation/
    │   │   ├── schemas.ts          # Zod schemas for all forms/API inputs
    │   │   └── espr.ts             # ESPR compliance validation rules by category
    │   │
    │   ├── blog.ts                  # Blog post data, content, and helper functions
    │   ├── qr.ts                   # QR code generation utility (PNG/SVG)
    │   ├── pdf.ts                  # PDF compliance report generation (pdfkit)
    │   ├── slug.ts                 # Slug generation utility
    │   └── constants.ts            # App-wide constants (categories, materials list, care options)
    │
    ├── hooks/
    │   ├── useProducts.ts          # TanStack Query hooks for products CRUD (list, single, update, delete, duplicate, invalidate)
    │   ├── useProfile.ts           # Profile query + update mutation with cache sync
    │   ├── useSubscription.ts      # Active subscription status query
    │   ├── useScans.ts             # Scan analytics query (last 30 days by product IDs)
    │   └── useWizard.ts            # Wizard step state (Zustand)
    │
    ├── stores/
    │   └── wizard-store.ts         # Zustand store for wizard form state
    │
    └── types/
        ├── database.ts             # Supabase generated types
        ├── product.ts              # Product-related types
        ├── profile.ts              # Profile types
        └── subscription.ts         # Subscription types
```

---

## Architecture Decisions

### 1. Route Groups for Layout Separation
- `(marketing)` — public pages with marketing layout (header + footer, no sidebar)
- `(auth)` — auth pages with minimal layout
- `(dashboard)` — authenticated pages with sidebar + topbar layout
- `p/` — public passport pages with passport-specific layout (no chrome, just content)

### 2. Server Components by Default
- All pages are React Server Components by default
- Client components (`'use client'`) only where needed: forms, interactive wizard, charts, modals
- Passport pages use SSR with ISR (Incremental Static Regeneration) for fast loading + fresh data

### 3. Co-location
- Feature-specific components live in their feature folder (`wizard/`, `passport/`, `products/`)
- Shared UI primitives live in `components/ui/`
- Layout components live in `components/layout/`

### 4. Data Flow
- **Server state:** TanStack Query for all data fetching — `useProducts`, `useProfile`, `useSubscription`, `useScans` hooks in `src/hooks/`. Shared `QueryClient` configured in `QueryProvider` with 60s stale time. Mutations invalidate related caches automatically.
- **Client state:** Zustand for wizard form state (persists across steps)
- **Form state:** react-hook-form + Zod for form validation
- **Auth state:** Supabase Auth (session in cookies via middleware)

### 5. Public Passport Pages
- Route: `/p/[brand]/[slug]`
- SSR with `generateMetadata` for SEO/Open Graph
- Edge-cached for performance (most passport data changes infrequently)
- Anonymous scan tracking via POST to `/api/scans`

### 6. Embeddable Passport Widget
- Route: `/embed/[id]` — compact, iframe-friendly passport widget
- Supports `?theme=light|dark` and `?sections=materials,origin,care,sustainability` query params
- Minimal layout (no navigation, footer, cookie banner, or DevTools)
- Uses product UUID as the identifier (not brand/slug) for simpler embedding
- `next.config.ts` sets `X-Frame-Options: ALLOWALL` and `Content-Security-Policy: frame-ancestors *` on embed routes
- Records scans same as the full passport page
- `EmbedCodeGenerator` component on product detail page provides configurable iframe code with live preview

---

## Environment Variables

```env
# Supabase (local values from `supabase status`)
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<from supabase status>
SUPABASE_SERVICE_ROLE_KEY=<from supabase status>

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Stripe (test mode — user must supply)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_PRO_PRICE_ID=
STRIPE_STUDIO_PRICE_ID=

# Security
CRON_SECRET=<auto-generated via openssl rand -hex 32>
```
