# CodeRadar

> Non-technical codebase health dashboard that translates tech debt, security risks, and dependency freshness into business risk language.

**Status:** Phase 6 complete — MVP reviewed, all phases passed

## Idea Overview
- **Problem:** Non-technical founders and CTOs-in-name-only (common at early startups) have no visibility into the health of their codebase. They hire developers or use vibe coding tools, but can't tell if the code is a ticking time bomb until something breaks in production. With 45% of AI-generated code containing security vulnerabilities and code duplication up 48%, the problem is worse than ever. Existing code quality tools (SonarQube, CodeClimate) are built for developers and produce reports full of jargon that non-technical stakeholders can't interpret.
- **Solution:** CodeRadar connects to a GitHub repo and runs automated analysis on security vulnerabilities, outdated dependencies, test coverage gaps, code duplication, and architecture patterns. It then translates everything into a visual 'Business Risk Dashboard' with clear scores: Security (A-F), Maintainability (A-F), Dependency Health (A-F), and an overall 'Ship Confidence Score'. Each issue is explained in plain English with business impact ('This outdated library has known exploits — your user data could be at risk'). Weekly email reports track trends over time. Think 'credit score for your codebase.'
- **Target Audience:** Non-technical startup founders who hired developers or agencies, solo founders using vibe coding tools (Lovable, Bolt, Cursor) who want to verify their code quality, small business owners who outsource development, and angel investors evaluating early-stage portfolio companies' technical health.
- **Startup Cost:** $0-20/month — GitHub API (free), static analysis via open-source tools (ESLint, Semgrep, npm audit — all free), Vercel hosting (free), Claude API for plain-English translations (~$20-30/month at early scale)
- **Score:** 9/10

## Why Better Than Competitors
Every existing code quality tool speaks to developers. CodeRadar speaks to the people paying for the code. The 'credit score' framing makes codebase health as intuitive as a FICO score — a non-technical founder can look at their dashboard and immediately understand if their codebase is healthy or at risk, without needing to understand what 'cyclomatic complexity' means. The weekly trend reports create accountability: if the score drops, the founder can ask why. This is especially valuable in the vibe coding era where non-developers are shipping code they can't personally evaluate.

## Competitors
- SonarQube/SonarCloud — powerful but developer-oriented, reports are dense and technical, free tier is limited
- CodeClimate — similar developer focus, expensive ($16/user/month), no business-language translations
- Snyk — security-only focus, no broader code health metrics, developer-oriented
- Codacy — automated code review for devs, not designed for non-technical stakeholders

## Status Checklist
- [x] Phase 1: Ideation (sourced from researcher worker)
- [x] Phase 2: Market Research & Validation
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Feature Planning
- [x] Phase 5: Development
- [x] Phase 6: Review

---

## Quick Start

### Prerequisites
- Node.js 18+
- Docker (for Supabase local development — optional with DEMO_MODE)

### Setup

```bash
# Clone and install
cd projects/coderadar/app
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your keys (or leave DEMO_MODE=true for mock data)

# Start the app
npm run dev
```

### Demo Mode (No External Services Needed)
The app ships with `DEMO_MODE=true` by default. This provides:
- A fully functional demo dashboard with realistic sample data
- Mock scan results showing security, dependency, maintainability, and test coverage grades
- All UI flows work without any API keys or Supabase setup
- Visit http://localhost:3000/demo for the interactive demo

### With Supabase (Full Local Stack)
```bash
# Start local Supabase (requires Docker)
npx supabase start

# Get connection details
npx supabase status
# Copy the API URL and anon/service_role keys to .env.local

# Run the app
npm run dev
```

### Environment Variables
| Variable | Required | Description |
|----------|----------|-------------|
| `DEMO_MODE` | No (default: true) | Use mock data — no external services needed |
| `NEXT_PUBLIC_SUPABASE_URL` | For auth/data | Supabase API URL (local: http://127.0.0.1:54321) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For auth/data | Supabase anon key (from `supabase status`) |
| `GITHUB_CLIENT_ID` | For GitHub OAuth | GitHub OAuth App client ID |
| `GITHUB_CLIENT_SECRET` | For GitHub OAuth | GitHub OAuth App secret |
| `STRIPE_SECRET_KEY` | For payments | Stripe test mode secret key |
| `ANTHROPIC_API_KEY` | For AI translations | Claude API key (optional with DEMO_MODE) |

## Tech Stack
- **Framework:** Next.js 16 (App Router) + TypeScript (strict)
- **Styling:** TailwindCSS (dark mode first) + clsx
- **Auth:** Supabase Auth (GitHub OAuth + email)
- **Database:** Supabase (PostgreSQL with RLS)
- **Payments:** Stripe
- **Icons:** Lucide React (outline, stroke-width 1.75)
- **Fonts:** Inter (headings/body) + JetBrains Mono (scores/grades) via next/font
- **Animations:** Framer Motion + CSS animations
- **Charts:** Recharts
- **State:** Zustand (client) + TanStack Query (server state)

## Pages
| Route | Description |
|-------|-------------|
| `/` | Landing page (Hero, How It Works, Pricing, FAQ) |
| `/auth` | Sign in / sign up (GitHub OAuth + email) |
| `/demo` | Interactive demo dashboard with sample data |
| `/pricing` | Pricing comparison (Free/Starter/Pro/Team) |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/dashboard` | Repo overview (authenticated) |
| `/dashboard/[repoId]` | Single repo dashboard with scores + grades |
| `/dashboard/[repoId]/[category]` | Category detail with issue list |
| `/repos` | Repository selection/management |
| `/reports` | Scan history |
| `/settings` | Account settings, profile, data export, delete account |
| `/settings/billing` | Subscription management |
| `/settings/notifications` | Email notification preferences |

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from the app directory
cd projects/coderadar/app
vercel
```

**Required environment variables on Vercel:**
1. `DEMO_MODE` — Set to `false` for production
2. `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
3. `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase anon key
4. `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase service role key
5. `GITHUB_CLIENT_ID` — GitHub OAuth App client ID
6. `GITHUB_CLIENT_SECRET` — GitHub OAuth App client secret
7. `STRIPE_SECRET_KEY` — Stripe live/test secret key
8. `STRIPE_WEBHOOK_SECRET` — Stripe webhook signing secret
9. `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key
10. `ANTHROPIC_API_KEY` — Claude API key for plain-English translations
11. `CRON_SECRET` — Secret for authenticated cron endpoints

### Production Checklist
- [ ] Create Supabase project and run migrations (`supabase db push`)
- [ ] Create GitHub OAuth App (set callback URL to `https://yourdomain.com/auth/callback`)
- [ ] Create Stripe account with products matching the pricing tiers
- [ ] Set up Stripe webhook endpoint (`https://yourdomain.com/api/webhooks/stripe`)
- [ ] Configure Vercel cron for weekly scans (see `vercel.json`)
- [ ] Set all environment variables on Vercel
- [ ] Verify HTTPS is enforced
- [ ] Test OAuth flow end-to-end
- [ ] Test Stripe checkout + webhook flow with test cards
