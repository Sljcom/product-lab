# PassportForge — Tech Stack

*Completed: 2026-02-22*

---

## Platform Decision: Next.js (App Router)

PassportForge needs SSR/SEO for two critical surfaces:
1. **Public passport pages** — must be indexable, fast-loading, have proper Open Graph meta tags for social sharing
2. **Marketing/landing pages** — SEO-critical for organic acquisition ("EU digital product passport for small brands")

The dashboard (behind auth) is an SPA, but the public-facing surfaces justify Next.js over plain Vite+React.

---

## Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | Next.js (App Router) | 15.x | SSR for passport pages + SEO for marketing. App Router for server components, streaming, and layouts. |
| **Language** | TypeScript (strict) | 5.x | `strict: true`, no `any`, no `unknown` without narrowing. |
| **Styling** | TailwindCSS | 4.x | Utility-first, design system via theme extension. |
| **Class Management** | clsx | latest | Clean conditional classNames. |
| **Database** | Supabase (PostgreSQL) | — | Free tier: 500MB DB, 1GB storage, 50K MAU. Auth + Storage + Realtime included. |
| **Auth** | Supabase Auth | — | Email/password + Google OAuth. Built into Supabase, no additional service needed. |
| **File Storage** | Supabase Storage | — | Product photos. 1GB free tier sufficient for MVP. |
| **Payments** | Stripe | — | Subscription billing (Pro/Studio). Test mode for development. |
| **Hosting** | Vercel | — | Free tier for Next.js hosting. Edge network for passport pages. |

## UI Libraries

| Library | Purpose |
|---------|---------|
| `lucide-react` | Icon library (outline style, tree-shakeable) |
| `framer-motion` | Page transitions, wizard animations, micro-interactions |
| `@fontsource/dm-serif-display` | Heading font |
| `@fontsource-variable/inter` | Body/UI font |
| `@fontsource/jetbrains-mono` | Monospace font for data fields |
| `clsx` | Conditional className composition |
| `zod` | Runtime validation for forms and API inputs |
| `react-hook-form` | Form management for the wizard and edit views |

## Data & State

| Library | Purpose |
|---------|---------|
| `@supabase/ssr` | Supabase client for Next.js (SSR-compatible) |
| `@tanstack/react-query` | Server state management, caching, optimistic updates |
| `zustand` | Lightweight client state (wizard step state, UI state) |

## Utilities

| Library | Purpose |
|---------|---------|
| `qrcode` | QR code generation (server-side, outputs PNG/SVG) |
| `sharp` | Image processing (resize product photos, generate thumbnails) |
| `csv-parse` | CSV parsing for bulk import |
| `date-fns` | Date formatting |
| `nanoid` | Short unique IDs for passport URLs |
| `slugify` | Generate URL-safe product slugs |

## Development Tools

| Tool | Purpose |
|------|---------|
| `eslint` | Linting (Next.js default config + strict rules) |
| `prettier` | Code formatting |
| `supabase` CLI | Local Supabase development (Postgres + Auth + Storage via Docker) |
| `stripe` CLI | Local webhook forwarding for subscription events |

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## Tailwind Theme Extension

Colors, fonts, and design tokens defined in DESIGN.md will be configured as Tailwind theme extensions:

```ts
// tailwind.config.ts (excerpt)
theme: {
  extend: {
    colors: {
      forge: {
        blue: '#1B4965',
        teal: '#62B6CB',
      },
      craft: {
        gold: '#CAA53D',
      },
      leaf: {
        green: '#2D6A4F',
      },
      ink: '#1A1A2E',
      charcoal: '#4A4A5A',
      slate: '#6B7280',
      cloud: '#E5E7EB',
      mist: '#F3F4F6',
      snow: '#FAFBFC',
    },
    fontFamily: {
      serif: ['DM Serif Display', 'Georgia', 'serif'],
      sans: ['Inter Variable', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    },
    borderRadius: {
      card: '12px',
      button: '8px',
      pill: '9999px',
    },
    boxShadow: {
      card: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)',
      'card-hover': '0 4px 12px rgba(0,0,0,0.08)',
    },
  }
}
```

---

## Database Schema (Supabase / PostgreSQL)

### Tables

**profiles**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | References auth.users.id |
| email | text | From auth |
| full_name | text | |
| brand_name | text | Required |
| brand_description | text | Optional |
| brand_logo_url | text | Supabase Storage URL |
| brand_website | text | Optional |
| default_country | text | ISO country code |
| plan | enum ('free', 'pro', 'studio') | Default 'free' |
| stripe_customer_id | text | Nullable |
| stripe_subscription_id | text | Nullable |
| created_at | timestamptz | |
| updated_at | timestamptz | |

**products**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| profile_id | uuid (FK → profiles) | |
| name | text | Required |
| slug | text | URL-safe, unique per profile |
| description | text | Product description / origin story |
| category | enum | 'textile', 'footwear', 'leather', 'ceramics', 'jewelry', 'accessories', 'other' |
| sku | text | Optional product reference |
| photos | text[] | Array of Supabase Storage URLs |
| materials | jsonb | Array of {name, percentage, origin_country, supplier?, certification?} |
| manufacturing_country | text | ISO country code |
| manufacturing_city | text | Optional |
| origin_story | text | Rich text / markdown |
| care_instructions | jsonb | {preset: string[], custom: string} |
| repair_guidance | text | |
| end_of_life | text | Recyclability / disposal info |
| weight_grams | integer | Optional |
| dimensions | jsonb | {length, width, height, unit} optional |
| certifications | text[] | e.g. ['GOTS', 'OEKO-TEX'] |
| compliance_status | enum ('draft', 'non_compliant', 'partial', 'compliant') | Computed |
| compliance_details | jsonb | Per-field validation results |
| status | enum ('draft', 'published') | |
| published_at | timestamptz | Nullable |
| created_at | timestamptz | |
| updated_at | timestamptz | |

**scans**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| product_id | uuid (FK → products) | |
| scanned_at | timestamptz | |
| country | text | Geo-IP derived (optional) |
| user_agent | text | Browser/device info |
| referrer | text | How they found the page |

**subscriptions**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| profile_id | uuid (FK → profiles) | |
| stripe_subscription_id | text | |
| stripe_price_id | text | |
| plan | enum ('pro', 'studio') | |
| status | enum ('active', 'past_due', 'canceled', 'trialing') | |
| current_period_start | timestamptz | |
| current_period_end | timestamptz | |
| cancel_at_period_end | boolean | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### Row Level Security (RLS)

All tables have RLS enabled:
- **profiles:** Users can only read/update their own profile
- **products:** Users can CRUD their own products. Published products are publicly readable (for passport pages)
- **scans:** Insert is public (anonymous scan tracking). Read is restricted to product owner.
- **subscriptions:** Users can only read their own subscription data

### Storage Buckets

- **product-photos:** Public read (photos shown on passport pages), authenticated write
- **brand-logos:** Public read, authenticated write
- Max file size: 5MB per image
- Allowed MIME types: image/jpeg, image/png, image/webp

---

## API Routes (Next.js App Router)

| Route | Method | Auth | Purpose |
|-------|--------|------|---------|
| `/api/products` | GET, POST | Auth required | List/create products |
| `/api/products/[id]` | GET, PATCH, DELETE | Auth required | Read/update/delete product |
| `/api/products/[id]/qr` | GET | Auth required | Generate QR code (PNG/SVG) |
| `/api/products/import` | POST | Auth required (Studio) | Bulk CSV import |
| `/api/products/export` | GET | Auth required | Export all products as JSON |
| `/api/validate` | POST | Auth required | Validate product data against ESPR rules |
| `/api/scans` | POST | Public | Record a passport page scan |
| `/api/analytics` | GET | Auth required | Scan analytics for user's products |
| `/api/webhooks/stripe` | POST | Stripe signature | Handle subscription events |
| `/api/account/delete` | DELETE | Auth required | Delete account and all data |
| `/api/account/export` | GET | Auth required | Export account data (GDPR) |

---

## Deployment

- **Vercel:** Automatic deployments from main branch
- **Supabase:** Migrations managed via `supabase/migrations/`, deployed with `supabase db push`
- **Environment variables:** All secrets stored in Vercel environment settings (production) and `.env.local` (development)
- **Preview deployments:** Vercel generates preview URLs for each PR

---

## Local Development Setup

1. `supabase start` — starts local Postgres, Auth, Storage (Docker)
2. `supabase status` — get local API URL and keys → copy to `.env.local`
3. `stripe listen --forward-to localhost:3000/api/webhooks/stripe` — local webhook forwarding
4. `npm run dev` — start Next.js dev server
5. Visit `localhost:3000`
