# ResumeForge — Tech Stack

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Platform Decision: Next.js (App Router)

**Why Next.js over plain React:**
1. **Landing page SEO** — marketing pages need to rank for "tailor resume to job description," "ATS resume tool," "resume optimizer"
2. **Privacy policy and legal pages** — server-rendered for crawlability
3. **Pricing page** — SEO-important for "resume tool pricing" searches
4. **API routes** — AI tailoring, file upload/parsing, Stripe webhooks all need server-side processing
5. **Server Actions** — form submissions with built-in CSRF protection

The `/tailor` tool page itself is heavily interactive (client components), but the surrounding pages benefit from SSR.

---

## Core Stack

| Technology | Purpose | Why |
|-----------|---------|-----|
| **Next.js 15** (App Router) | Framework | SSR for marketing/SEO pages, API routes for AI processing, Server Actions |
| **TypeScript** (strict mode) | Language | Type safety, no `any` |
| **TailwindCSS** | Styling | Utility-first, rapid prototyping |
| **clsx** | Class management | Conditional classes for match score colors, button states |
| **Supabase** | Backend | Auth, PostgreSQL database, file storage (resume uploads), free tier |
| **Supabase Auth** | Authentication | Google OAuth + email/password, session management |
| **Stripe** | Payments | Checkout, subscription management, webhooks |
| **AI API (Claude)** | Resume tailoring | Anthropic Claude API for intelligent resume rewriting |
| **Zod** | Validation | Runtime validation at all boundaries |
| **Vercel** | Hosting | Optimized for Next.js, edge network, free tier |

---

## Additional Libraries

| Library | Purpose | Why |
|---------|---------|-----|
| `@supabase/ssr` | SSR auth helpers | Server-side Supabase client for Next.js App Router |
| `@anthropic-ai/sdk` | AI API client | Claude API for resume analysis and rewriting |
| `pdf-parse` | PDF parsing | Extract text from uploaded PDF resumes (server-side) |
| `mammoth` | DOCX parsing | Extract text from uploaded Word documents (server-side) |
| `@react-pdf/renderer` | PDF generation | Generate tailored resume PDFs for download |
| `docx` | DOCX generation | Generate tailored resume DOCX files for download |
| `stripe` | Stripe SDK | Server-side Stripe operations |
| `@stripe/stripe-js` | Stripe frontend | Stripe Checkout redirect |
| `date-fns` | Date formatting | Tailoring history dates, subscription dates |
| `react-hot-toast` | Toast notifications | "Resume tailored!", "Download ready", error messages |
| `nanoid` | ID generation | Short IDs for tailoring sessions |
| `react-dropzone` | File upload | Drag & drop resume upload UX |

---

## Database: Supabase PostgreSQL

### Tables

```sql
-- User profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name            TEXT,
  email           TEXT NOT NULL,
  subscription    TEXT NOT NULL DEFAULT 'free',  -- free, pro_monthly, pro_annual, pro_lifetime
  stripe_customer_id TEXT,
  free_uses_count INTEGER NOT NULL DEFAULT 0,
  free_uses_reset TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Stored master resumes
CREATE TABLE resumes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name        TEXT NOT NULL DEFAULT 'My Resume',
  raw_text    TEXT NOT NULL,          -- Parsed resume text
  parsed_data JSONB,                  -- Structured sections (experience, skills, etc.)
  file_url    TEXT,                   -- Original uploaded file URL (Supabase Storage)
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tailoring sessions (history)
CREATE TABLE tailorings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES profiles(id) ON DELETE CASCADE,  -- nullable for anonymous
  resume_id       UUID REFERENCES resumes(id) ON DELETE SET NULL,
  session_token   TEXT,               -- For anonymous users (localStorage token)
  job_title       TEXT,
  company_name    TEXT,
  jd_text         TEXT NOT NULL,       -- Original job description
  original_score  INTEGER NOT NULL,    -- Match score before tailoring (0-100)
  tailored_score  INTEGER NOT NULL,    -- Match score after tailoring (0-100)
  original_text   TEXT NOT NULL,       -- Original resume text
  tailored_text   TEXT NOT NULL,       -- Tailored resume text
  keywords        JSONB,              -- {matched: [], missing: [], added: []}
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Anonymous usage tracking (for free tier limiting)
CREATE TABLE anonymous_usage (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_token TEXT NOT NULL,
  month         TEXT NOT NULL,        -- "2026-02" format
  use_count     INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(session_token, month)
);

-- Indexes
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_tailorings_user_id ON tailorings(user_id);
CREATE INDEX idx_tailorings_session_token ON tailorings(session_token);
CREATE INDEX idx_anonymous_usage_token_month ON anonymous_usage(session_token, month);
```

### Row Level Security (RLS)

```sql
-- Profiles: users read/update only their own
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own read" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Own update" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Resumes: users manage only their own
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own read" ON resumes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Own insert" ON resumes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Own update" ON resumes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Own delete" ON resumes FOR DELETE USING (auth.uid() = user_id);

-- Tailorings: users see their own; anonymous via session_token (server-side only)
ALTER TABLE tailorings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own read" ON tailorings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Insert via server" ON tailorings FOR INSERT WITH CHECK (true);
-- Anonymous reads handled server-side via service role
```

---

## AI Architecture

### Resume Tailoring Pipeline

```
1. Parse Resume → Extract structured sections (summary, experience, skills, education)
2. Parse JD → Extract requirements (skills, keywords, experience level, industry)
3. Match Analysis → Compare resume sections against JD requirements → generate match score
4. Tailoring → Send to Claude API with structured prompt:
   - System: "You are a resume optimization expert. Rewrite the following resume sections to naturally incorporate keywords from the job description. Maintain factual accuracy. Sound human."
   - User: Original resume sections + JD keywords + specific instructions
5. Post-Processing → Validate output, calculate new match score, format for display
```

### AI Cost Per Tailoring

| Step | Model | Tokens (est.) | Cost |
|------|-------|--------------|------|
| JD keyword extraction | Claude Haiku | ~500 in + ~200 out | $0.0004 |
| Match scoring | Claude Haiku | ~1,000 in + ~200 out | $0.0007 |
| Resume rewriting | Claude Sonnet | ~2,000 in + ~1,500 out | $0.02 |
| **Total per tailoring** | | | **~$0.02-0.03** |

At 8% conversion and $4.99/mo, the AI cost per paying user is ~$1.50-3.00/mo (50-100 tailorings/mo for heavy users). Healthy margin.

---

## Auth Strategy

| Concern | Approach |
|---------|----------|
| Registered users | Supabase Auth (email + Google OAuth) |
| Anonymous users | localStorage token for free tier tracking |
| Session management | httpOnly cookies via `@supabase/ssr` |
| Protected routes | Middleware for `/dashboard/*` |
| Free tier limiting | `anonymous_usage` table keyed by session_token + month |

---

## Payment Strategy (Stripe)

| Flow | Implementation |
|------|---------------|
| Checkout | Stripe Checkout (hosted) — redirect to Stripe, return to app |
| Subscription management | Stripe Customer Portal (hosted) — cancel, update payment |
| Webhook events | `/api/webhooks/stripe` — handle `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted` |
| Subscription sync | Webhook updates `profiles.subscription` field |

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://[project].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# AI
ANTHROPIC_API_KEY=sk-ant-...

# Stripe
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_MONTHLY_PRICE_ID=price_...
STRIPE_PRO_ANNUAL_PRICE_ID=price_...
STRIPE_PRO_LIFETIME_PRICE_ID=price_...

# App
NEXT_PUBLIC_APP_URL=https://resumeforge.app
NEXT_PUBLIC_APP_NAME=ResumeForge

# Analytics (loaded after consent)
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=resumeforge.app
```

---

## Estimated Infrastructure Cost

| Service | Free Tier | Paid Trigger | Monthly Cost |
|---------|-----------|-------------|-------------|
| Vercel | 100GB BW, 100K invocations | ~100K visits/mo | $20/mo |
| Supabase | 500MB DB, 50K MAU, 1GB storage | ~50K users | $25/mo |
| Anthropic API | N/A (pay per use) | Day 1 | ~$0.03/tailoring |
| Stripe | 2.9% + $0.30 per transaction | Day 1 | ~2.9% of revenue |
| Domain | N/A | Day 1 | ~$1/mo ($12/yr) |
| **Total at launch** | | | **~$1-10/mo** |
| **Total at 10K users** | | | **~$200-400/mo** |
