# Tech Stack: InvoiceZen

> Technology choices and rationale for the dead-simple invoice generator

**Date:** 2026-02-18
**Phase:** 4 — Design & Feature Planning

---

## Platform Decision

- **Type:** Web (SSR/SEO needed)
- **Why SSR/SEO:** InvoiceZen needs SEO for the landing page (organic discovery via "free invoice generator" searches), public invoice pages that work without JS, and fast initial loads for mobile users like Marcus.
- **Skills File:** `skills/nextjs.md`

---

## Frontend

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Framework** | Next.js 15 (App Router) | SSR for landing/public pages, Server Actions for form handling, built-in API routes, excellent Vercel deployment |
| **Language** | TypeScript (strict mode) | Type safety, better DX, catch errors at compile time |
| **Styling** | TailwindCSS 4 + clsx | Utility-first, fast development, consistent design, small bundle |
| **UI Components** | shadcn/ui | Accessible, unstyled base components, Tailwind-native, copy-paste ownership |
| **State (Local)** | React useState / useReducer | Simple local state for forms and UI |
| **State (Server)** | Server Actions + revalidation | Next.js native pattern — no TanStack Query needed for MVP |
| **Forms** | React Hook Form + Zod | Validated forms with good UX, type-safe schemas |
| **PDF Generation** | @react-pdf/renderer | React-based PDF generation, runs server-side in API routes |
| **Charts** | Recharts | Simple, responsive charts for the revenue dashboard |
| **Icons** | Lucide React | Clean, consistent icon set, tree-shakable |
| **Date Handling** | date-fns | Lightweight date formatting/manipulation |

---

## Backend

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Database** | Supabase (PostgreSQL) | Free tier: 50K MAU, 500MB DB. Row Level Security for data isolation. Real-time subscriptions if needed later. |
| **Auth** | Supabase Auth | Email/password + magic link. Free tier. Integrates with RLS policies. No need for NextAuth complexity. |
| **Email** | Resend | 3K emails/month free. Clean API, good deliverability, React Email templates. |
| **File Storage** | Supabase Storage | Logo uploads. Free tier: 1GB. Integrated with auth for access control. |
| **API** | Next.js Server Actions + Route Handlers | Server Actions for mutations, Route Handlers for PDF generation and webhooks. |

---

## Infrastructure

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Hosting** | Vercel | Next.js optimized, free tier (100GB bandwidth), edge functions, automatic preview deployments |
| **CDN** | Vercel Edge Network | Built-in with Vercel, global distribution |
| **DNS** | Cloudflare (free) | Fast DNS, optional DDoS protection |
| **Monitoring** | Sentry (free tier) | Error tracking, 5K events/month free |
| **Analytics** | Plausible ($9/mo) or Umami (self-hosted free) | Privacy-first, GDPR compliant, no cookies needed, deferred until consent |

---

## Database Schema

### Tables

```sql
-- User business profiles (extends Supabase auth.users)
profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  business_name TEXT NOT NULL,
  business_email TEXT,
  business_phone TEXT,
  business_address JSONB, -- { street, city, state, zip, country }
  logo_url TEXT,
  default_currency TEXT DEFAULT 'USD',
  default_tax_rate DECIMAL(5,2) DEFAULT 0,
  default_payment_terms TEXT, -- "Net 30", etc.
  default_notes TEXT, -- Default invoice notes/payment instructions
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'lifetime')),
  invoice_count_this_month INT DEFAULT 0,
  invoice_month TEXT, -- 'YYYY-MM' to track monthly reset
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

-- Client profiles
clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address JSONB, -- { street, city, state, zip, country }
  notes TEXT,
  archived BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

-- Invoices
invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id),
  invoice_number TEXT NOT NULL, -- "INV-001", auto-generated
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'paid', 'overdue', 'void')),
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  tax_rate DECIMAL(5,2) DEFAULT 0,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  notes TEXT,
  payment_terms TEXT,
  template TEXT DEFAULT 'classic',
  public_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT, -- for public view /i/[token]
  paid_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

-- Invoice line items
line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity DECIMAL(10,2) NOT NULL DEFAULT 1,
  rate DECIMAL(12,2) NOT NULL DEFAULT 0,
  amount DECIMAL(12,2) NOT NULL DEFAULT 0, -- quantity * rate
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Row Level Security Policies

```sql
-- Users can only access their own data
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE line_items ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own profile
CREATE POLICY profiles_select ON profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY profiles_update ON profiles FOR UPDATE USING (id = auth.uid());

-- Clients: users can CRUD their own clients
CREATE POLICY clients_all ON clients FOR ALL USING (user_id = auth.uid());

-- Invoices: users can CRUD their own invoices
CREATE POLICY invoices_all ON invoices FOR ALL USING (user_id = auth.uid());

-- Line items: users can CRUD line items on their own invoices
CREATE POLICY line_items_all ON line_items FOR ALL
  USING (invoice_id IN (SELECT id FROM invoices WHERE user_id = auth.uid()));

-- Public invoice view: anyone can view an invoice by its public token (handled via API route, not RLS)
```

### Indexes

```sql
CREATE INDEX idx_clients_user ON clients(user_id);
CREATE INDEX idx_invoices_user ON invoices(user_id);
CREATE INDEX idx_invoices_client ON invoices(client_id);
CREATE INDEX idx_invoices_status ON invoices(user_id, status);
CREATE INDEX idx_invoices_public_token ON invoices(public_token);
CREATE INDEX idx_line_items_invoice ON line_items(invoice_id);
```

---

## Estimated Cost

| Item | Cost | Notes |
|------|------|-------|
| **Startup** | ~$15 | Domain registration only |
| **Monthly (0-1K users)** | ~$10-20/mo | All free tiers + Resend starter |
| **Monthly (5K users)** | ~$85/mo | Supabase Pro + Vercel Pro |
| **Max Investment** | < $500 | First year all-in |

---

## Rationale

### Why Next.js over React+Vite?

InvoiceZen needs SSR for three reasons:
1. **SEO:** The landing page needs to rank for "free invoice generator" — a highly competitive keyword. Server-rendered HTML with proper meta tags is essential.
2. **Public invoice pages:** When a client clicks the invoice link in their email, the page must load fast and work without JS (print-friendly). SSR delivers this.
3. **Server Actions:** Invoice creation, PDF generation, and email sending all require server-side logic. Next.js Server Actions and Route Handlers keep everything in one codebase without a separate API.

### Why Supabase over Firebase?

1. **PostgreSQL:** Relational data (invoices → line items → clients) fits a relational database perfectly. Firestore's document model would be awkward for invoice queries.
2. **Row Level Security:** Data isolation is critical — users must never see each other's invoices. RLS enforces this at the database level.
3. **Free tier:** 50K MAU and 500MB is more than enough for MVP and early growth.
4. **SQL:** Complex queries (revenue by month, overdue invoices, client totals) are trivial in SQL.

### Why @react-pdf/renderer?

1. **React-based:** Define invoice PDF layout using React components — same mental model as the web UI.
2. **Server-side:** Runs in Next.js API routes/Server Actions — no client-side PDF generation needed.
3. **Professional output:** Produces clean, well-formatted PDFs suitable for business use.
4. **Open source:** No per-PDF charges or API costs.

### Rate Limiting

Public-facing endpoints need rate limiting to prevent abuse:
- **Public invoice view** (`/i/[token]`): 30 requests/minute per IP
- **PDF generation** (`/api/invoices/[id]/pdf`): 10 requests/minute per user
- **Auth endpoints** (login/signup): 5 attempts/minute per IP
- **Invoice sending**: 20 emails/hour per user

Implementation: Use Vercel's built-in edge middleware for basic IP-based limiting. For authenticated endpoints, use per-user limits tracked via Supabase or in-memory counters. For MVP, a simple in-memory rate limiter is sufficient; upgrade to Upstash Redis if needed at scale.

### Why Resend for email?

1. **3K emails/month free:** Enough for MVP (sending invoices + reminders).
2. **React Email:** Define email templates in React — consistent with the rest of the codebase.
3. **Good deliverability:** Proper SPF/DKIM setup, emails don't land in spam.
4. **Simple API:** One function call to send an email with attachments (PDF).
