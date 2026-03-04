# CodeRadar — Technology Choices

## Platform Decision: Next.js (App Router)

**Why Next.js over React+Vite:**
- CodeRadar needs SEO for the landing page, pricing page, and blog content
- Server-side rendering for fast initial dashboard loads
- API routes for GitHub OAuth callback, Stripe webhooks, and analysis endpoints
- Server Actions for form handling and data mutations
- Built-in image optimization for marketing pages
- Vercel deployment with edge functions and cron jobs for scheduled scans

---

## Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | Next.js (App Router) | 15.x | SSR/SEO for landing pages, API routes for webhooks, server components for performance |
| **Language** | TypeScript | 5.x | Strict mode, no `any`, strong typing throughout |
| **Styling** | TailwindCSS | 4.x | Utility-first, dark mode support, consistent spacing |
| **Class Mgmt** | clsx | latest | Conditional className composition |
| **Auth** | Supabase Auth | latest | GitHub OAuth provider, session management, JWT tokens |
| **Database** | Supabase (PostgreSQL) | latest | Free tier, real-time subscriptions, row-level security |
| **Payments** | Stripe | latest | Subscription billing, checkout sessions, customer portal |
| **Hosting** | Vercel | - | Zero-config Next.js deployment, edge functions, cron |
| **Email** | Resend | latest | Transactional emails (weekly reports, alerts), React Email templates |
| **AI** | Anthropic Claude API (Haiku) | latest | Plain-English translation of technical findings |
| **Icons** | Lucide React | latest | Consistent outline icons, tree-shakeable |
| **Animations** | Framer Motion | latest | Page transitions, score animations, micro-interactions |
| **Fonts** | @fontsource/inter, @fontsource/jetbrains-mono | latest | Self-hosted fonts, no CDN dependency |
| **Charts** | Recharts | latest | Lightweight, React-native charting for trend sparklines |
| **State** | Zustand | latest | Lightweight global state (scan progress, UI preferences) |
| **Server State** | TanStack Query | latest | Caching, revalidation, optimistic updates for API data |
| **Forms** | React Hook Form + Zod | latest | Form validation with runtime type safety |
| **Email Templates** | React Email | latest | Component-based email templates for weekly reports |

---

## Code Analysis Tools (All Open Source / Free)

These tools run server-side in API routes or background jobs. None require paid licenses.

| Tool | Purpose | How It's Used |
|------|---------|---------------|
| **Semgrep** (OSS) | Security pattern matching | Run via CLI against cloned repo. 2,000+ security rules. Detects XSS, SQL injection, hardcoded secrets, insecure crypto |
| **npm audit** | Dependency vulnerability scanning | Run against package.json/lock file. Reports known CVEs in dependencies |
| **npm outdated** | Dependency freshness | Lists outdated packages, compares current vs latest versions |
| **jscpd** | Code duplication detection | Detects copy-paste patterns, calculates duplication ratio |
| **madge** | Circular dependency detection | Analyzes import graph, flags circular imports |
| **Custom scripts** | Test coverage detection | Parse directory structure for test files, calculate test-to-code ratio |
| **Custom scripts** | Architecture analysis | File count, directory depth, naming conventions, package.json health |

### Analysis Pipeline

1. User triggers scan → API route receives request
2. Clone repo to temporary directory (shallow clone, depth 1)
3. Run all analysis tools in parallel
4. Collect raw results, calculate scores (0-100 per category)
5. Map numeric scores to letter grades (A-F)
6. Send results to Claude Haiku for plain-English translation
7. Store results in Supabase
8. Clean up temporary directory
9. Send webhook/notification to dashboard (real-time update via Supabase)

### Score Calculation

| Category | Inputs | Weight |
|----------|--------|--------|
| Security | Semgrep findings (critical/high/medium/low), npm audit results | 35% |
| Dependencies | Outdated count, CVE count, freshness ratio, deprecated packages | 25% |
| Maintainability | Duplication ratio, circular dependencies, file structure health | 25% |
| Test Coverage | Test file ratio, critical path coverage (auth, payments) | 15% |

**Ship Confidence Score** = weighted average of all category scores (0-100)

---

## Infrastructure & DevOps

| Component | Service | Tier | Cost |
|-----------|---------|------|------|
| **Web hosting** | Vercel | Free → Pro ($20/mo) | $0-20/mo |
| **Database** | Supabase | Free → Pro ($25/mo) | $0-25/mo |
| **Background jobs** | Vercel Cron | Free (daily), Pro for custom schedules | $0 |
| **File storage** | Vercel/tmp or Supabase Storage | Free | $0 |
| **Email sending** | Resend | Free (100/day) → Growth ($20/mo) | $0-20/mo |
| **Error tracking** | Sentry | Free (10K events/mo) | $0 |
| **Analytics** | Plausible (self-hosted) or PostHog | Free | $0 |
| **DNS/Domain** | Cloudflare | Free | $0 |
| **CI/CD** | GitHub Actions | Free (2,000 min/mo) | $0 |

### Local Development Stack

| Service | Local Tool | How to Start |
|---------|-----------|-------------|
| Database + Auth | Supabase CLI | `supabase start` (Docker) |
| Stripe | Stripe CLI | `stripe listen --forward-to localhost:3000/api/webhooks/stripe` |
| AI translations | Claude API | Use real API key (Haiku is cheap) or `DEMO_MODE=true` for mocks |
| Email | Resend dev mode | Emails logged to console in development |
| App | Next.js dev server | `npm run dev` |

---

## Security Considerations

| Concern | Solution |
|---------|---------|
| **GitHub token storage** | Encrypted in Supabase, never exposed to client |
| **Code access** | Read-only OAuth scope, shallow clone, temporary directory deleted after scan |
| **No code storage** | Repo contents are never persisted — only analysis results are stored |
| **API rate limiting** | Rate limit scan endpoints (Starter: 4/month, Pro: 10/month, Team: unlimited) |
| **Stripe webhooks** | Signature verification on all webhook endpoints |
| **CORS** | Strict origin policy, no wildcard |
| **Environment variables** | Never exposed to client bundle, validated at startup with Zod |
| **Row-Level Security** | Supabase RLS policies — users can only see their own data |
| **Input validation** | Zod schemas on all API inputs |
| **CSRF protection** | Built into Next.js App Router |

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Rules:**
- `strict: true` — always
- No `any` — define proper interfaces
- No `unknown` without immediate type narrowing
- Zod schemas for runtime validation at API boundaries
- Proper error types (never catch and ignore)

---

## Why This Stack Works for CodeRadar

1. **All free-tier capable**: Every service has a generous free tier. Total infrastructure cost at launch: $0-12/month.
2. **100% local testability**: Supabase CLI runs the full stack locally. Stripe test mode is free. Claude Haiku API is cheap enough for dev, with DEMO_MODE fallback.
3. **Scales gracefully**: Vercel + Supabase scale from 0 to millions of requests with predictable pricing.
4. **Open-source analysis**: No dependency on paid code scanning APIs. All analysis tools are free and open-source.
5. **Dark mode first**: TailwindCSS dark mode support is trivial with `dark:` prefix utilities.
6. **Fast iteration**: Next.js App Router + TypeScript + TailwindCSS is the fastest way to build and iterate on a dashboard SaaS.
