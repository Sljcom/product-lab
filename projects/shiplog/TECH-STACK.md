# Tech Stack: ShipLog

## Platform
- **Type:** Web (SSR/SEO needed) — Public changelog pages must be indexable by search engines. The marketing site needs SEO. Dashboard is authenticated SPA-like.
- **Skills File:** `skills/nextjs.md`

## Frontend
- **Framework:** Next.js 14+ (App Router) with TypeScript
- **Styling:** TailwindCSS + `clsx` for conditional classes
- **State Management:** React `useState`/`useContext` for local state, TanStack Query for server state (changelog data, analytics)
- **TypeScript:** `strict: true`, no `any`, no `unknown`
- **Icons:** `lucide-react` (outline style)
- **Fonts:** `@fontsource-variable/inter` + `@fontsource/jetbrains-mono` via `next/font`
- **Animations:** `framer-motion` for page transitions and modal animations. CSS transitions for hover/focus.
- **Markdown:** `react-markdown` + `remark-gfm` for rendering changelog content. `@uiw/react-md-editor` for the changelog editor.
- **Dark mode:** `next-themes` for system-preference-aware dark/light toggle

## Backend
- **Database:** Supabase (PostgreSQL) — projects, releases, entries, users, subscriptions, analytics events
- **Auth:** Supabase Auth with GitHub OAuth provider — native GitHub login, token management for API calls
- **Payments:** Stripe — checkout sessions for Pro/Team upgrades, customer portal for management, webhooks for subscription events
- **AI Summarization:** Anthropic Claude API (Haiku model for cost efficiency) — takes commit/PR data, outputs categorized human-readable changelog entries
- **GitHub API:** Octokit.js — read commits, PRs, tags, branches. OAuth token from Supabase auth for per-user API access.
- **Email:** Resend (free tier: 3K emails/mo) — subscriber notifications on new releases, transactional emails

## Infrastructure
- **Hosting:** Vercel — Next.js native, edge functions, automatic HTTPS, preview deployments
- **CDN:** Vercel Edge Network — automatic for all static and SSR pages
- **Custom Domains:** Vercel supports custom domains per deployment. For user custom domains on changelog pages, use Vercel's domain API or Cloudflare for DNS verification.
- **Background Jobs:** Vercel Cron Functions — for scheduled changelog generation, webhook processing
- **File Storage:** Not needed for MVP (text-only changelogs). Supabase Storage if we add images later.

## Key Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| `next` | Framework | ^14.0 |
| `react` / `react-dom` | UI | ^18.0 |
| `tailwindcss` | Styling | ^3.4 |
| `clsx` | Class management | ^2.0 |
| `lucide-react` | Icons | ^0.300 |
| `@fontsource-variable/inter` | Heading + body font | latest |
| `@fontsource/jetbrains-mono` | Mono font (code) | latest |
| `framer-motion` | Animations | ^10.0 |
| `next-themes` | Dark mode | ^0.3 |
| `@supabase/supabase-js` | Database + auth | ^2.0 |
| `@supabase/ssr` | SSR auth helpers | ^0.1 |
| `octokit` | GitHub API client | ^3.0 |
| `stripe` | Payments (server) | ^14.0 |
| `@stripe/stripe-js` | Payments (client) | ^2.0 |
| `@tanstack/react-query` | Server state | ^5.0 |
| `react-markdown` | Render markdown | ^9.0 |
| `remark-gfm` | GitHub-flavored markdown | ^4.0 |
| `@uiw/react-md-editor` | Markdown editor | ^4.0 |
| `resend` | Email sending | ^2.0 |
| `zod` | Schema validation | ^3.0 |

## Estimated Cost

- **Startup:** $0-15 (domain name optional, everything else is free tier)
- **Monthly at launch:** $0 (Vercel free, Supabase free, Stripe pay-per-use, Claude API ~$5/mo at 1K users)
- **Monthly at 10K users:** ~$200 (Vercel Pro $20, Supabase Pro $25, Claude API ~$150)
- **Max Investment:** Under $100 to launch. Under $500 for first year including domain.

## Rationale

**Why Next.js (not React + Vite)?**
- Public changelog pages need SEO — these are the primary marketing channel (each page is indexed by Google)
- Landing page needs SSR for performance and SEO
- Server-side API routes handle GitHub webhooks, Stripe webhooks, AI generation
- Server components reduce client-side JavaScript for public pages (faster loading)

**Why Supabase (not Firebase)?**
- PostgreSQL gives us relational queries (joins between projects, releases, entries)
- Row-level security for multi-tenant data isolation
- Built-in GitHub OAuth support
- Free tier is generous (500MB, 50K users, 2GB transfer)
- Real-time subscriptions available if we need live dashboard updates later

**Why Claude Haiku (not GPT-4)?**
- Cost: ~$0.003 per changelog generation (Haiku) vs ~$0.03 (GPT-4) — 10x cheaper
- Speed: Haiku is faster for simple summarization tasks
- Quality: More than sufficient for commit → prose conversion
- Can upgrade to Sonnet for Team tier if higher quality is needed

**Why Stripe (not Paddle/LemonSqueezy)?**
- Industry standard for SaaS billing
- Best developer experience and documentation
- Customer portal (self-serve subscription management)
- Webhooks for reliable subscription state sync
