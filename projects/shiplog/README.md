# ShipLog

> Dead-simple changelog & release notes generator that auto-creates beautiful, public-facing changelogs from your git commits and PRs — so users always know what's new.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Selection Gate: **APPROVED** (Score: 8.50)
- [x] Phase 5: Development (**COMPLETE** — 17 routes, 0 TS errors, build passes)
- [x] Phase 6: Review (**COMPLETE** — 8 critical/high issues documented, 15 total known issues, deployment checklist ready)

## Problem
Writing changelogs is universally hated by developers. Most teams either skip them entirely (leaving users clueless about updates), maintain a CHANGELOG.md that's always out of date, or spend 30+ minutes per release writing notes. Meanwhile, users churn because they don't discover new features or fixes. Existing tools (Beamer $49/mo, Changelogfy $49/mo, AnnounceKit $79/mo) are way too expensive for indie devs and small teams.

## Solution
ShipLog connects to your GitHub/GitLab repo and auto-generates human-readable release notes from commits and PRs using AI. It hosts a beautiful public changelog page (on your domain or ours) and provides an embeddable "What's New" widget for your app. Zero-config: connect → first changelog in 60 seconds.

## Target Audience
- Indie developers and solo founders (28.7M devs worldwide)
- Small dev teams (2-10 people) shipping SaaS products
- Open source maintainers
- Anyone who ships software and needs to communicate updates

## Key Differentiator
1. **Price:** Free tier is genuinely useful (vs competitors starting at $29-49/mo)
2. **AI-powered:** Converts messy commits into polished prose automatically
3. **Zero-config:** Connect repo → changelog in 60 seconds (no manual writing)
4. **Public pages:** Beautiful hosted changelog pages with SEO (free marketing)
5. **Developer-first:** GitHub/GitLab native, not a marketing tool pretending to be a dev tool

## Quick Start

```bash
# Clone the repo
cd projects/shiplog/app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your Supabase, Stripe, GitHub, and Anthropic API keys

# Run development server
npm run dev

# Open http://localhost:3000
```

## Tech Stack
- **Framework:** Next.js 14+ (App Router) + TypeScript (strict mode)
- **Styling:** TailwindCSS + clsx
- **Database:** Supabase (PostgreSQL) with Row-Level Security
- **Auth:** Supabase Auth with GitHub OAuth
- **AI:** Anthropic Claude API (Haiku for cost efficiency)
- **Payments:** Stripe (checkout sessions, customer portal, webhooks)
- **Email:** Resend
- **Icons:** Lucide React
- **Fonts:** Inter + JetBrains Mono (via next/font)
- **Animations:** Framer Motion
- **Dark mode:** next-themes

## Routes (17 total)

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Landing page (hero, features, pricing, how-it-works) |
| `/pricing` | Static | Pricing page (Free, Pro, Team tiers) |
| `/privacy` | Static | Privacy policy (GDPR compliant) |
| `/auth/login` | Static | GitHub OAuth login page |
| `/auth/callback` | Dynamic | OAuth callback handler |
| `/auth/logout` | Dynamic | Sign-out handler |
| `/dashboard` | Static | Dashboard home (project cards, stats) |
| `/dashboard/projects/new` | Static | Connect new repository |
| `/dashboard/projects/[slug]` | Dynamic | Project detail (releases list) |
| `/dashboard/projects/[slug]/generate` | Dynamic | AI changelog editor |
| `/dashboard/settings` | Static | Account settings + data export |
| `/dashboard/billing` | Static | Subscription management |
| `/dashboard/onboarding` | Static | First-time user onboarding |
| `/[username]/[project]` | Dynamic/SSR | Public changelog page (SEO) |
| `/api/generate` | API | AI changelog generation endpoint |
| `/api/webhooks/github` | API | GitHub webhook receiver |
| `/api/webhooks/stripe` | API | Stripe webhook handler |

## Environment Variables

See `.env.example` for all required variables.
