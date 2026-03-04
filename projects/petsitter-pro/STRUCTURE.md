# Project Structure: PetSitter Pro

> Phase 4 — Architecture & Directory Layout

---

## Tech Stack Summary

- **Framework:** Next.js 15 (App Router + TypeScript strict)
- **Styling:** TailwindCSS + clsx (warm teal custom theme)
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Payments:** Stripe Connect (client payments) + Stripe Checkout (Pro subscription)
- **Email:** Resend (invoices, visit reports, booking notifications)
- **PDF:** @react-pdf/renderer (invoice PDFs)
- **Icons:** lucide-react
- **Fonts:** @fontsource/dm-sans, @fontsource/jetbrains-mono
- **Animations:** Framer Motion

---

## Directory Layout

```
projects/petsitter-pro/app/
├── public/
│   ├── favicon.svg
│   └── og-image.png
│
├── supabase/
│   └── migrations/
│       └── 001_schema.sql         # Full DB schema with RLS
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (fonts, providers)
│   │   ├── page.tsx               # Landing page (/)
│   │   ├── not-found.tsx          # 404 page
│   │   ├── error.tsx              # Global error boundary
│   │   │
│   │   ├── (auth)/                # Route group — no sidebar
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── reset-password/
│   │   │       ├── page.tsx
│   │   │       └── confirm/page.tsx
│   │   │
│   │   ├── (app)/                 # Route group — authenticated app
│   │   │   ├── layout.tsx         # App layout (Sidebar + MobileNav)
│   │   │   ├── dashboard/page.tsx # Business overview
│   │   │   ├── clients/
│   │   │   │   ├── page.tsx       # Client list
│   │   │   │   ├── new/page.tsx   # Add client
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx   # Client detail
│   │   │   │       └── edit/page.tsx
│   │   │   ├── pets/
│   │   │   │   ├── new/page.tsx   # Add pet (tied to client)
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx   # Pet detail
│   │   │   │       └── edit/page.tsx
│   │   │   ├── calendar/page.tsx  # Booking calendar
│   │   │   ├── bookings/
│   │   │   │   ├── new/page.tsx   # Create booking
│   │   │   │   └── [id]/page.tsx  # Booking detail + visit report
│   │   │   ├── invoices/
│   │   │   │   ├── page.tsx       # Invoice list
│   │   │   │   ├── new/page.tsx   # Generate invoice
│   │   │   │   └── [id]/page.tsx  # Invoice detail
│   │   │   └── settings/
│   │   │       ├── page.tsx       # Redirect to /settings/account
│   │   │       ├── account/page.tsx
│   │   │       ├── subscription/page.tsx
│   │   │       └── privacy/page.tsx  # Data export, delete account
│   │   │
│   │   ├── (public)/              # Route group — public-facing pages
│   │   │   ├── book/
│   │   │   │   └── [slug]/page.tsx  # Client self-booking page
│   │   │   ├── report/
│   │   │   │   └── [token]/page.tsx # Public visit report card
│   │   │   └── invoice/
│   │   │       └── [token]/
│   │   │           ├── page.tsx   # Public invoice payment page
│   │   │           └── paid/page.tsx
│   │   │
│   │   ├── privacy/page.tsx       # Privacy policy
│   │   ├── terms/page.tsx         # Terms of service
│   │   │
│   │   └── api/
│   │       ├── clients/
│   │       │   ├── route.ts       # GET (list), POST (create)
│   │       │   └── [id]/route.ts  # GET, PATCH, DELETE
│   │       ├── pets/
│   │       │   ├── route.ts       # POST (create)
│   │       │   └── [id]/route.ts  # GET, PATCH, DELETE
│   │       ├── bookings/
│   │       │   ├── route.ts       # GET (list), POST (create)
│   │       │   └── [id]/route.ts  # GET, PATCH, DELETE
│   │       ├── bookings/[id]/report/route.ts  # POST (create visit report)
│   │       ├── invoices/
│   │       │   ├── route.ts       # GET (list), POST (generate)
│   │       │   └── [id]/route.ts  # GET, DELETE
│   │       ├── invoices/[id]/send/route.ts   # POST (email invoice)
│   │       ├── bookings/request/route.ts     # POST (client self-booking)
│   │       ├── payments/webhook/route.ts     # Stripe webhook handler
│   │       ├── stripe/portal/route.ts        # POST (create billing portal)
│   │       ├── account/route.ts   # PATCH (update profile), DELETE (delete account)
│   │       └── export/data/route.ts  # GET (GDPR data export)
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── DatePicker.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── illustrations/
│   │       ├── Logo.tsx
│   │       ├── EmptyCalendar.tsx
│   │       ├── EmptyClients.tsx
│   │       ├── EmptyInvoices.tsx
│   │       ├── VisitReportCard.tsx
│   │       ├── NotFound.tsx
│   │       └── SuccessPayment.tsx
│   │
│   ├── features/
│   │   ├── clients/
│   │   │   ├── ClientCard.tsx
│   │   │   ├── ClientForm.tsx
│   │   │   └── PetCard.tsx
│   │   ├── bookings/
│   │   │   ├── BookingCard.tsx
│   │   │   ├── BookingForm.tsx
│   │   │   ├── CalendarView.tsx
│   │   │   └── VisitReportForm.tsx
│   │   ├── invoices/
│   │   │   ├── InvoiceCard.tsx
│   │   │   ├── InvoicePreview.tsx
│   │   │   └── InvoicePDF.tsx
│   │   └── public/
│   │       ├── BookingRequestForm.tsx
│   │       ├── PublicVisitReport.tsx
│   │       └── PublicInvoice.tsx
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser Supabase client
│   │   │   ├── server.ts          # Server-side Supabase client
│   │   │   └── middleware.ts      # Session refresh middleware
│   │   ├── stripe.ts              # Stripe server client
│   │   ├── resend.ts              # Resend email client
│   │   ├── consent.ts             # Cookie consent utilities
│   │   └── validators.ts          # Zod schemas for all entities
│   │
│   ├── stores/
│   │   └── ui.ts                  # Zustand: toast, modal state
│   │
│   ├── types/
│   │   ├── client.ts
│   │   ├── booking.ts
│   │   ├── invoice.ts
│   │   └── database.ts            # Generated Supabase types
│   │
│   └── middleware.ts              # Next.js middleware (auth guard)
│
├── tailwind.config.ts             # Custom teal+amber theme
├── next.config.ts                 # Security headers, image domains
├── tsconfig.json                  # strict: true
├── .env.local.example             # Required environment variables
└── package.json
```

---

## Database Schema

```sql
-- 7 core tables (all with RLS by sitter_id)

-- sitters (extends Supabase auth.users)
CREATE TABLE sitters (
  id UUID REFERENCES auth.users PRIMARY KEY,
  business_name TEXT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  logo_url TEXT,
  stripe_account_id TEXT,        -- Stripe Connect Express
  stripe_customer_id TEXT,       -- Stripe subscription customer
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  booking_slug TEXT UNIQUE,      -- for /book/[slug]
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- clients
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  emergency_contact TEXT,
  billing_notes TEXT,
  key_access_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- pets
CREATE TABLE pets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  species TEXT NOT NULL,         -- dog, cat, bird, etc.
  breed TEXT,
  birth_date DATE,
  vet_name TEXT,
  vet_phone TEXT,
  vaccination_notes TEXT,
  feeding_schedule TEXT,
  medications JSONB,             -- [{name, dose, timing}]
  behavior_notes TEXT,
  special_notes TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- bookings
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id),
  pet_ids UUID[],               -- array of pet IDs
  service_type TEXT NOT NULL,   -- walk, drop-in, overnight
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming','in-progress','completed','cancelled')),
  recurring_rule TEXT,          -- RRULE string for recurring bookings
  checkin_lat NUMERIC,
  checkin_lon NUMERIC,
  checkout_lat NUMERIC,
  checkout_lon NUMERIC,
  checkin_at TIMESTAMPTZ,
  checkout_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- visit_reports
CREATE TABLE visit_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  note TEXT,
  photo_urls TEXT[],             -- up to 5 Supabase Storage URLs
  share_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- invoices
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id),
  booking_ids UUID[],
  line_items JSONB NOT NULL,     -- [{date, service, price}]
  total NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','cancelled')),
  stripe_payment_intent_id TEXT,
  share_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  sent_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- booking_requests (from public self-booking page)
CREATE TABLE booking_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sitter_id UUID REFERENCES sitters(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  pet_name TEXT,
  service_type TEXT,
  preferred_dates TEXT,
  notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Row-Level Security Policies

All tables use `sitter_id = auth.uid()` for owner-scoped access:

```sql
-- Example for clients table (same pattern for pets, bookings, invoices, etc.)
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Sitters see own clients" ON clients
  FOR ALL USING (sitter_id = auth.uid());

-- booking_requests: sitter can see requests; public can INSERT
CREATE POLICY "Public can create booking requests" ON booking_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Sitters see own requests" ON booking_requests
  FOR SELECT USING (sitter_id = auth.uid());
```

---

## Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRO_PRICE_ID=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# App
NEXT_PUBLIC_APP_URL=
```

---

## Key Architectural Decisions

1. **Route groups** — `(auth)`, `(app)`, `(public)` allow different layouts without nesting complexity
2. **Public token pages** — visit reports and invoices use opaque share tokens in URLs — no auth required for clients to view/pay
3. **Stripe Connect Express** — sitters receive payments directly; platform never holds funds
4. **Supabase Storage** — visit report photos stored with sitter-scoped buckets; public URLs only for shared report cards (via signed URLs with 7-day expiry)
5. **RRULE for recurring bookings** — stores recurrence as RFC 5545 RRULE strings, expand on read (no separate recurring table)
6. **Booking requests table** — public booking form inserts to `booking_requests` (INSERT-only RLS). Sitter reviews and manually converts to a booking. No auto-creation of clients.
