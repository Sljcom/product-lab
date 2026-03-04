# ShipSafe — Technology Choices

## Platform Decision: Next.js (App Router)

ShipSafe needs SSR/SEO for:
- **Landing page** — must be indexable by search engines for organic traffic
- **Public report links** — shared reports need proper Open Graph meta tags
- **Pricing page** — SEO for "vibe coding security" keywords
- **Blog/content** (future) — SEO-critical for growth

**Decision: Next.js App Router + TypeScript** per CLAUDE.md rules for SSR/SEO-required web apps.

---

## Full Tech Stack

### Frontend
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Next.js 15 (App Router)** | Framework | SSR for SEO pages, RSC for performance, API routes for backend |
| **TypeScript (strict: true)** | Language | Type safety, mandatory per CLAUDE.md |
| **TailwindCSS 4** | Styling | Utility-first, consistent with CLAUDE.md standards |
| **clsx** | Class management | Conditional className composition |
| **Framer Motion** | Animations | Page transitions, grade ring animation, finding card expand/collapse |
| **Lucide React** | Icons | Outline-style icon library, tree-shakeable |
| **@fontsource-variable/inter** | Heading + body font | Variable font, all weights from one package |
| **@fontsource/jetbrains-mono** | Code font | Monospace for code blocks in reports |

### Backend (Next.js API Routes)
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Next.js Route Handlers** | API endpoints | Co-located with frontend, serverless deployment |
| **Zod** | Validation | Runtime validation at API boundaries |

### Scanning Engine
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Custom rule engine** | Core scanner | Pattern matching against security rules, runs in serverless functions |
| **Regular expressions + AST-lite** | Code analysis | Parse code for vulnerability patterns (exposed keys, missing auth, XSS, etc.) |
| **No external scanning tools in MVP** | Simplicity | Semgrep/ESLint would require server-side execution environment. MVP uses custom regex-based rules that run in serverless functions. Can add Semgrep integration post-MVP. |

**Scanning approach for MVP:**
- User pastes code → sent to API route
- API route runs custom pattern-matching rules against the code
- Rules check for: hardcoded secrets, missing input sanitization, SQL injection patterns, XSS vectors, insecure headers, missing auth patterns, exposed API keys
- Results returned as structured findings with severity, description, and fix instructions
- All scanning happens in-memory, code is not persisted

### Database & Auth
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Supabase** | Database + Auth | PostgreSQL, built-in auth, free tier sufficient for MVP |
| **Supabase CLI** | Local development | Full local Supabase stack via Docker |

**Database tables:**
- `profiles` — user metadata, preferences, plan tier
- `scans` — scan records (timestamp, score, finding count, source type)
- `findings` — individual findings per scan (severity, title, description, fix)
- `subscriptions` — Stripe subscription data

### Payments
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Stripe** | Payments | Industry standard, test mode for local dev |
| **Stripe Checkout** | Subscription flow | Hosted checkout page, minimal frontend code |
| **Stripe Webhooks** | Subscription management | Handle plan changes, cancellations, renewals |

### Hosting & Infrastructure
| Technology | Purpose | Why |
|-----------|---------|-----|
| **Vercel** | Hosting | Native Next.js support, free tier, serverless |
| **Supabase Cloud** | Production DB | Free tier, 500MB, auto-scaling |

### Development Tools
| Technology | Purpose |
|-----------|---------|
| **ESLint** | Linting |
| **Prettier** | Code formatting |
| **Sentry** (free tier) | Error monitoring |

---

## What's NOT in the Stack (and Why)

| Excluded | Reason |
|---------|--------|
| **Semgrep** | Requires server-side CLI execution. MVP uses custom pattern matching. Can add post-MVP as a scan tier upgrade. |
| **Redis** | No caching needed at MVP scale. Vercel edge caching is sufficient. |
| **External AI API** | MVP uses template-based plain-English translations, not AI-generated. Avoids API costs and latency. Can add AI-enhanced explanations later. |
| **Docker** (for production) | Vercel handles deployment. Docker only used locally for Supabase CLI. |
| **Prisma/Drizzle** | Supabase JS client is sufficient for the data model. No need for an ORM. |

---

## Local Development Requirements

1. **Node.js 20+** — for Next.js
2. **Docker Desktop** — for Supabase CLI local stack
3. **Supabase CLI** — `npx supabase start` for local Postgres + Auth
4. **Stripe CLI** (optional) — for webhook testing locally
5. **Git** — version control

### Local Setup Flow
```bash
# Clone and install
git clone <repo>
cd shipsafe/app
npm install

# Start local Supabase
npx supabase start

# Copy env and fill in Supabase local keys
cp .env.example .env.local
# (auto-filled with supabase status output)

# Start dev server
npm run dev
```

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

No `any` types allowed. All API responses typed with Zod schemas. All component props typed with interfaces.
