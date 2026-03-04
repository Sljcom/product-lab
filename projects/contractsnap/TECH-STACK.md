# Tech Stack: ContractSnap

> Technology choices and rationale for the dead-simple contract builder

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Platform Decision

- **Type:** Web (SSR/SEO needed)
- **Why SSR/SEO:** ContractSnap needs SEO for the landing page (organic discovery via "free contract template" searches), public contract pages that render without JS for signing, and fast loads on mobile for users like Marcus.
- **Skills File:** `skills/nextjs.md`

---

## Frontend

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Framework** | Next.js 15 (App Router) | SSR for landing/public pages, Server Actions for forms, API routes for PDF/email, Vercel deployment |
| **Language** | TypeScript (strict mode) | Type safety, catch errors at compile time |
| **Styling** | TailwindCSS 4 + clsx | Utility-first, consistent design, small bundle |
| **State (Local)** | React useState / useReducer | Simple local state for forms and UI |
| **State (Server)** | Server Actions + revalidation | Next.js native pattern for mutations |
| **Forms** | React Hook Form + Zod | Validated forms, type-safe schemas |
| **PDF Generation** | @react-pdf/renderer | React-based PDF generation, server-side in API routes |
| **Icons** | Lucide React | Clean, consistent, tree-shakable |
| **Fonts** | @fontsource/dm-sans, @fontsource/source-serif-4, @fontsource/jetbrains-mono | DM Sans (UI), Source Serif 4 (contracts), JetBrains Mono (IDs/dates) |
| **Animations** | Framer Motion | Page transitions, modals, signing success animation |
| **Date Handling** | date-fns | Lightweight date formatting |
| **Signature** | Canvas API (native) | No third-party library needed — simple drawing canvas |

---

## Backend

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Database** | Supabase (PostgreSQL) | Free tier: 50K MAU, 500MB DB. RLS for data isolation. Relational model fits contracts + clients + line items. |
| **Auth** | Supabase Auth | Email/password + magic link + Google OAuth. Free tier. Integrates with RLS. |
| **Email** | Resend | 3K emails/month free. React Email templates. Clean API. PDF attachments. |
| **File Storage** | Supabase Storage | Logo uploads, signed PDFs. Free tier: 1GB. |
| **API** | Next.js Server Actions + Route Handlers | Server Actions for mutations, Route Handlers for PDF generation and webhooks. |

---

## Infrastructure

| Choice | Technology | Rationale |
|--------|-----------|-----------|
| **Hosting** | Vercel | Next.js optimized, free tier, edge functions, preview deployments |
| **CDN** | Vercel Edge Network | Built-in with Vercel |
| **DNS** | Cloudflare (free) | Fast DNS, optional DDoS protection |
| **Analytics** | Plausible ($9/mo) or Umami (self-hosted) | Privacy-first, GDPR compliant, deferred until consent |

---

## Database Schema

### Tables

```sql
-- User business profiles
profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  business_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address JSONB, -- { street, city, state, zip, country }
  logo_url TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'lifetime')),
  contract_count_this_month INT DEFAULT 0,
  contract_month TEXT, -- 'YYYY-MM' for monthly reset
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

-- Client profiles
clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  company TEXT,
  phone TEXT,
  address JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)

-- Contracts
contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id),
  contract_number TEXT NOT NULL, -- "CS-001", auto-generated
  template TEXT NOT NULL, -- 'nda', 'service', 'sow', 'consulting', 'general'
  title TEXT NOT NULL, -- user-given or auto-generated
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'signed', 'expired', 'void')),

  -- Contract content (structured data from guided builder)
  content JSONB NOT NULL, -- template-specific structured data

  -- Dates
  issue_date DATE DEFAULT CURRENT_DATE,
  expiry_date DATE, -- when unsigned contract expires

  -- Financial (if applicable)
  total_amount DECIMAL(12,2),
  currency TEXT DEFAULT 'USD',

  -- Signing
  public_token TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  provider_signature_url TEXT, -- stored signature image
  provider_signed_at TIMESTAMPTZ,
  provider_ip TEXT,
  client_signature_url TEXT,
  client_signed_at TIMESTAMPTZ,
  client_ip TEXT,

  -- Tracking
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  signed_pdf_url TEXT, -- final signed PDF in storage

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Row Level Security

```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update their own
CREATE POLICY profiles_select ON profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY profiles_update ON profiles FOR UPDATE USING (id = auth.uid());

-- Clients: users CRUD their own
CREATE POLICY clients_all ON clients FOR ALL USING (user_id = auth.uid());

-- Contracts: users CRUD their own
CREATE POLICY contracts_all ON contracts FOR ALL USING (user_id = auth.uid());
```

### Indexes

```sql
CREATE INDEX idx_clients_user ON clients(user_id);
CREATE INDEX idx_contracts_user ON contracts(user_id);
CREATE INDEX idx_contracts_client ON contracts(client_id);
CREATE INDEX idx_contracts_status ON contracts(user_id, status);
CREATE INDEX idx_contracts_public_token ON contracts(public_token);
```

---

## E-Signature Implementation

### Legal Validity
Canvas-based signatures are legally valid in the US under:
- **ESIGN Act** (Electronic Signatures in Global and National Commerce Act, 2000)
- **UETA** (Uniform Electronic Transactions Act)

### Audit Trail Requirements
For each signing event, we store:
- Signer's IP address (`req.headers['x-forwarded-for']`)
- Timestamp (server-generated, UTC)
- User agent string
- Signature image (PNG, stored in Supabase Storage)
- The exact contract content at time of signing (stored as `content` JSONB)

### Canvas Implementation
- HTML5 Canvas element for drawing
- Touch events (mobile) and mouse events (desktop)
- Variable-width stroke simulation (speed-based)
- Clear/undo buttons
- Export as PNG data URL → upload to Supabase Storage

---

## Rate Limiting

| Endpoint | Limit | Implementation |
|----------|-------|----------------|
| Public contract view (`/c/[token]`) | 30 req/min per IP | Edge middleware |
| PDF generation | 10 req/min per user | Server-side counter |
| Auth endpoints (login/signup) | 5 attempts/min per IP | Edge middleware |
| Contract sending | 20 emails/hour per user | Server-side counter |
| Signature submission | 5 req/min per IP | Edge middleware |

Implementation: Vercel Edge Middleware for IP-based limits. In-memory counters for authenticated user limits. Upgrade to Upstash Redis at scale.

---

## Estimated Costs

| Item | Cost | Notes |
|------|------|-------|
| **Startup** | ~$15 | Domain only |
| **Monthly (0-1K users)** | ~$1/mo | All free tiers |
| **Monthly (5K users)** | ~$50/mo | Supabase Pro + Vercel Pro |
| **Monthly (50K users)** | ~$200/mo | Scaled infrastructure |
