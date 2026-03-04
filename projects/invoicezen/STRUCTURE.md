# Project Structure: InvoiceZen

> Architecture and directory layout for the dead-simple invoice generator

**Date:** 2026-02-18
**Phase:** 4 — Design & Feature Planning

---

## Architecture

InvoiceZen is a **Next.js 15 App Router** application with **Supabase** for database, auth, and file storage. The architecture follows a clean separation:

- **Public pages** (landing, pricing, privacy, public invoice view) — server-rendered for SEO and performance
- **Authenticated pages** (dashboard, invoices, clients, settings) — protected by middleware, use Server Actions for data mutations
- **API routes** — PDF generation, email sending, webhook endpoints
- **Shared components** — reusable UI components (built on shadcn/ui + Tailwind)

```
┌─────────────────────────────────────────┐
│              Client Browser              │
├──────────┬──────────┬───────────────────┤
│  Public  │  Auth'd  │  Public Invoice   │
│  Pages   │  Pages   │  View (/i/[tok])  │
├──────────┴──────────┴───────────────────┤
│         Next.js App Router               │
│    (Server Components + Server Actions)  │
├──────────────────────────────────────────┤
│  Route Handlers (PDF gen, email, hooks)  │
├──────────┬──────────┬───────────────────┤
│ Supabase │ Resend   │ Supabase Storage  │
│ Database │ (Email)  │ (Logo uploads)    │
│ + Auth   │          │                   │
└──────────┴──────────┴───────────────────┘
```

---

## Directory Layout

```
app/
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── templates/                # Invoice template preview images
│       ├── classic.png
│       ├── modern.png
│       └── minimal.png
│
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx              # Landing page (public, SSR)
│   │   ├── globals.css           # Tailwind base + custom styles
│   │   │
│   │   ├── (auth)/               # Auth route group (no layout nesting)
│   │   │   ├── login/
│   │   │   │   └── page.tsx      # Login page
│   │   │   ├── signup/
│   │   │   │   └── page.tsx      # Signup page
│   │   │   ├── callback/
│   │   │   │   └── route.ts      # Supabase auth callback handler
│   │   │   └── layout.tsx        # Auth pages layout (centered card)
│   │   │
│   │   ├── onboarding/
│   │   │   └── page.tsx          # Business profile setup (first-time)
│   │   │
│   │   ├── (dashboard)/          # Authenticated route group
│   │   │   ├── layout.tsx        # Dashboard layout (sidebar + header)
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx      # Revenue dashboard
│   │   │   ├── invoices/
│   │   │   │   ├── page.tsx      # Invoice list with filters
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx  # Create new invoice
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx  # Invoice detail view
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx  # Edit invoice
│   │   │   ├── clients/
│   │   │   │   ├── page.tsx      # Client list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx  # Client detail + invoice history
│   │   │   └── settings/
│   │   │       └── page.tsx      # Business profile, defaults, account
│   │   │
│   │   ├── pricing/
│   │   │   └── page.tsx          # Plan comparison + upgrade (public)
│   │   ├── privacy/
│   │   │   └── page.tsx          # Privacy policy (public)
│   │   │
│   │   ├── i/
│   │   │   └── [token]/
│   │   │       └── page.tsx      # Public invoice view (no auth)
│   │   │
│   │   └── api/
│   │       ├── invoices/
│   │       │   └── [id]/
│   │       │       └── pdf/
│   │       │           └── route.ts  # Generate and return PDF
│   │       ├── webhooks/
│   │       │   └── stripe/
│   │       │       └── route.ts  # Stripe webhook (future)
│   │       └── cron/
│   │           └── overdue/
│   │               └── route.ts  # Mark overdue invoices (Vercel cron)
│   │
│   ├── actions/
│   │   ├── auth.ts               # Login, signup, logout actions
│   │   ├── invoices.ts           # CRUD invoice actions
│   │   ├── clients.ts            # CRUD client actions
│   │   ├── profile.ts            # Profile update actions
│   │   └── billing.ts            # Plan upgrade actions
│   │
│   ├── components/
│   │   ├── ui/                   # shadcn/ui base components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── select.tsx
│   │   │   ├── table.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── label.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── avatar.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx       # Dashboard sidebar navigation
│   │   │   ├── Header.tsx        # Dashboard top bar (user menu, actions)
│   │   │   ├── MobileNav.tsx     # Mobile navigation drawer
│   │   │   └── Footer.tsx        # Public pages footer
│   │   │
│   │   ├── landing/
│   │   │   ├── Hero.tsx          # Landing page hero section
│   │   │   ├── Features.tsx      # Feature highlights grid
│   │   │   ├── PricingTable.tsx  # Free vs Pro comparison
│   │   │   ├── Testimonials.tsx  # Social proof section
│   │   │   └── CTA.tsx           # Call-to-action section
│   │   │
│   │   ├── invoices/
│   │   │   ├── InvoiceForm.tsx   # Create/edit invoice form
│   │   │   ├── InvoicePreview.tsx # Live invoice preview
│   │   │   ├── InvoiceCard.tsx   # Invoice list item card
│   │   │   ├── InvoiceFilters.tsx # Status/date/client filters
│   │   │   ├── LineItemRow.tsx   # Single line item in invoice form
│   │   │   ├── StatusBadge.tsx   # Colored status badge component
│   │   │   ├── SendDialog.tsx    # Email send confirmation dialog
│   │   │   └── InvoiceActions.tsx # Action buttons (send, mark paid, duplicate, void)
│   │   │
│   │   ├── clients/
│   │   │   ├── ClientForm.tsx    # Create/edit client form
│   │   │   ├── ClientCard.tsx    # Client list item
│   │   │   ├── ClientSearch.tsx  # Searchable client selector
│   │   │   └── ClientStats.tsx   # Client total invoiced / outstanding
│   │   │
│   │   ├── dashboard/
│   │   │   ├── StatsCards.tsx    # Revenue, outstanding, overdue cards
│   │   │   ├── RevenueChart.tsx  # Monthly revenue bar chart
│   │   │   ├── StatusOverview.tsx # Invoice status donut/pills
│   │   │   └── RecentInvoices.tsx # Last 5 invoices list
│   │   │
│   │   ├── settings/
│   │   │   ├── ProfileForm.tsx   # Business profile edit form
│   │   │   ├── InvoiceDefaults.tsx # Default tax, terms, notes
│   │   │   ├── AccountSection.tsx # Plan info, delete account, export data
│   │   │   └── LogoUpload.tsx    # Logo upload with preview
│   │   │
│   │   └── shared/
│   │       ├── CookieConsent.tsx # GDPR cookie consent banner
│   │       ├── EmptyState.tsx    # Generic empty state component
│   │       ├── LoadingState.tsx  # Skeleton loading component
│   │       ├── UpgradePrompt.tsx # Free tier limit prompt
│   │       └── PageHeader.tsx    # Page title + breadcrumb + actions
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts         # Browser Supabase client
│   │   │   ├── server.ts         # Server-side Supabase client
│   │   │   └── middleware.ts     # Auth middleware helper
│   │   ├── pdf/
│   │   │   ├── templates/
│   │   │   │   ├── classic.tsx   # Classic PDF template
│   │   │   │   ├── modern.tsx    # Modern PDF template
│   │   │   │   └── minimal.tsx   # Minimal PDF template
│   │   │   └── generate.ts      # PDF generation utility
│   │   ├── email/
│   │   │   ├── send-invoice.ts   # Send invoice email with PDF
│   │   │   └── templates/
│   │   │       └── invoice-email.tsx  # React Email template
│   │   ├── utils.ts              # General utilities (formatCurrency, formatDate, etc.)
│   │   ├── constants.ts          # App constants (currencies, statuses, plan limits)
│   │   └── validations.ts        # Zod schemas for all forms
│   │
│   ├── types/
│   │   ├── database.ts           # Supabase-generated database types
│   │   ├── invoice.ts            # Invoice, LineItem, InvoiceStatus types
│   │   ├── client.ts             # Client types
│   │   └── profile.ts            # Profile, Plan types
│   │
│   └── middleware.ts             # Next.js middleware (auth redirect, protected routes)
│
├── supabase/
│   ├── schema.sql                # Full database schema
│   └── seed.sql                  # Optional seed data for development
│
├── .env.local.example            # Environment variable template
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration (strict: true)
├── components.json               # shadcn/ui configuration
├── package.json
└── README.md                     # Setup and run instructions
```

**Total estimated files: ~75**

---

## Key Decisions

### 1. App Router Route Groups
- `(auth)` group for login/signup — shared centered layout, no sidebar
- `(dashboard)` group for authenticated pages — shared sidebar + header layout
- Public pages (landing, pricing, privacy, public invoice) at root level

### 2. Server Actions Over API Routes
- All data mutations (create invoice, update client, etc.) use Server Actions
- API routes only for things that need HTTP endpoints: PDF generation (returns binary), Stripe webhooks, cron jobs

### 3. Co-located Components
- Invoice-related components in `components/invoices/`
- Client-related components in `components/clients/`
- Dashboard widgets in `components/dashboard/`
- Shared UI primitives in `components/ui/` (shadcn)
- Layout components in `components/layout/`

### 4. PDF Templates as React Components
- Each invoice template (classic, modern, minimal) is a React component using @react-pdf/renderer
- Same data structure feeds both the web preview and the PDF — no duplication
- Templates live in `lib/pdf/templates/`

### 5. Supabase Types
- Generate types from Supabase schema using `supabase gen types typescript`
- Custom types in `types/` extend the generated types with computed fields
- All database queries are fully typed — no `any`

### 6. Invoice Numbering
- Format: `INV-001`, `INV-002`, etc. (sequential per user)
- Stored in `profiles.invoice_count_this_month` — resets monthly for free tier tracking
- Full invoice number stored on the invoice record for immutability

### 7. Public Invoice Access
- Each invoice gets a random UUID token (`public_token`)
- Public route `/i/[token]` renders the invoice without authentication
- Token is unguessable — effectively a secret URL
- No sensitive data exposed (just the invoice itself — amount, client name, line items)
