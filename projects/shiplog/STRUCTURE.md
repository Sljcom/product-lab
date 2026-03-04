# Project Structure: ShipLog

## Architecture

ShipLog is a Next.js 14+ App Router application with:
- **Public routes** (SSR) — Landing page, public changelog pages, pricing, privacy policy
- **Authenticated routes** — Dashboard, changelog editor, project settings, billing
- **API routes** — GitHub webhooks, Stripe webhooks, AI generation endpoint, CRUD operations
- **Database** — Supabase (PostgreSQL) with Row-Level Security for multi-tenant isolation
- **External services** — GitHub API (Octokit), Anthropic Claude API (AI summarization), Stripe (payments), Resend (email)

### Data Flow
```
GitHub Repo → [Webhook/Manual Trigger] → Fetch Commits/PRs (Octokit)
    → AI Summarization (Claude Haiku) → Draft Changelog Entries
    → User Review/Edit → Publish → Public Changelog Page (SSR)
                                   → Email Subscribers (Resend)
                                   → Widget API (JSON endpoint)
```

### Key Architecture Decisions
1. **App Router over Pages Router** — Server components for public pages reduce JS bundle. Server actions for mutations.
2. **Supabase RLS** — Each user's data is isolated at the database level. No application-level tenant checks needed.
3. **Server-side AI calls** — Claude API calls happen on the server (API routes / server actions). No API keys exposed to client.
4. **ISR for public changelogs** — Public changelog pages use Incremental Static Regeneration (revalidate on publish) for fast loading + SEO.
5. **Edge runtime for widget API** — The widget JavaScript fetches changelog data from an edge API route for minimal latency.

## Directory Layout

```
app/
├── public/                          # Static assets
│   ├── favicon.ico
│   └── og-image.png                 # Open Graph image for social sharing
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx               # Root layout (fonts, providers, metadata)
│   │   ├── page.tsx                 # Landing page (/)
│   │   ├── pricing/
│   │   │   └── page.tsx             # Pricing page
│   │   ├── privacy/
│   │   │   └── page.tsx             # Privacy policy
│   │   ├── auth/
│   │   │   ├── callback/
│   │   │   │   └── route.ts         # GitHub OAuth callback handler
│   │   │   ├── login/
│   │   │   │   └── page.tsx         # Login page
│   │   │   └── logout/
│   │   │       └── route.ts         # Logout handler
│   │   │
│   │   ├── dashboard/               # Authenticated area
│   │   │   ├── layout.tsx           # Dashboard shell (sidebar + topbar)
│   │   │   ├── page.tsx             # Dashboard home (project list)
│   │   │   ├── projects/
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx     # Connect new repo
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx     # Project overview
│   │   │   │       ├── generate/
│   │   │   │       │   └── page.tsx # AI generation + editor
│   │   │   │       ├── releases/
│   │   │   │       │   └── page.tsx # All releases list
│   │   │   │       ├── analytics/
│   │   │   │       │   └── page.tsx # View analytics (Pro)
│   │   │   │       └── settings/
│   │   │   │           └── page.tsx # Project settings
│   │   │   ├── settings/
│   │   │   │   └── page.tsx         # Account settings
│   │   │   └── billing/
│   │   │       └── page.tsx         # Subscription management
│   │   │
│   │   ├── [username]/              # Public changelog routes
│   │   │   └── [project]/
│   │   │       ├── page.tsx         # Public changelog page (SSR/ISR)
│   │   │       └── rss.xml/
│   │   │           └── route.ts     # RSS feed endpoint
│   │   │
│   │   └── api/                     # API routes
│   │       ├── webhooks/
│   │       │   ├── github/
│   │       │   │   └── route.ts     # GitHub push/PR webhooks
│   │       │   └── stripe/
│   │       │       └── route.ts     # Stripe subscription webhooks
│   │       ├── generate/
│   │       │   └── route.ts         # AI changelog generation endpoint
│   │       ├── widget/
│   │       │   └── [projectId]/
│   │       │       └── route.ts     # Widget data endpoint (edge runtime)
│   │       └── subscribe/
│   │           └── route.ts         # Email subscription endpoint
│   │
│   ├── components/                  # Shared components
│   │   ├── ui/                      # Generic UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Skeleton.tsx         # Loading skeleton components
│   │   │   ├── Toast.tsx
│   │   │   └── EmptyState.tsx       # Reusable empty state with illustration
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx          # Dashboard sidebar navigation
│   │   │   ├── Topbar.tsx           # Dashboard top bar
│   │   │   ├── Footer.tsx           # Public page footer
│   │   │   └── Navbar.tsx           # Landing page navigation
│   │   ├── changelog/
│   │   │   ├── ChangelogEntry.tsx   # Single changelog entry display
│   │   │   ├── ChangelogList.tsx    # List of releases with entries
│   │   │   ├── ChangelogEditor.tsx  # Markdown editor for entries
│   │   │   ├── CategoryBadge.tsx    # Color-coded category tag
│   │   │   ├── VersionBadge.tsx     # Version number display
│   │   │   └── SearchBar.tsx        # Changelog search
│   │   ├── project/
│   │   │   ├── ProjectCard.tsx      # Dashboard project card
│   │   │   ├── RepoSelector.tsx     # GitHub repo picker
│   │   │   └── ProjectStats.tsx     # Quick stats display
│   │   ├── landing/
│   │   │   ├── Hero.tsx             # Landing page hero section
│   │   │   ├── HowItWorks.tsx       # 3-step explanation
│   │   │   ├── DemoChangelog.tsx     # Interactive demo
│   │   │   ├── PricingTable.tsx     # Pricing comparison cards
│   │   │   └── CTASection.tsx       # Final call-to-action
│   │   ├── illustrations/           # SVG illustration components
│   │   │   ├── Logo.tsx             # ShipLog logo/wordmark
│   │   │   ├── EmptyProjects.tsx    # No projects empty state
│   │   │   ├── EmptyReleases.tsx    # No releases empty state
│   │   │   ├── NotFound.tsx         # 404 illustration
│   │   │   └── ServerError.tsx      # 500 illustration
│   │   └── gdpr/
│   │       ├── CookieConsent.tsx    # Cookie consent banner
│   │       └── ConsentProvider.tsx  # Consent state management
│   │
│   ├── lib/                         # Utilities and service clients
│   │   ├── supabase/
│   │   │   ├── client.ts            # Browser Supabase client
│   │   │   ├── server.ts            # Server Supabase client
│   │   │   └── middleware.ts        # Auth middleware for protected routes
│   │   ├── github/
│   │   │   ├── client.ts            # Octokit instance factory
│   │   │   ├── commits.ts           # Fetch commits between refs
│   │   │   ├── pulls.ts             # Fetch merged PRs
│   │   │   └── repos.ts             # List user repos
│   │   ├── ai/
│   │   │   ├── generate.ts          # Claude API: commits → changelog prose
│   │   │   └── categorize.ts        # Claude API: categorize entries
│   │   ├── stripe/
│   │   │   ├── client.ts            # Stripe instance
│   │   │   ├── checkout.ts          # Create checkout session
│   │   │   └── webhook.ts           # Handle webhook events
│   │   ├── email/
│   │   │   └── send.ts              # Resend email functions
│   │   └── utils/
│   │       ├── cn.ts                # clsx + tailwind-merge helper
│   │       ├── dates.ts             # Date formatting utilities
│   │       └── markdown.ts          # Markdown processing helpers
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── database.ts              # Supabase-generated database types
│   │   ├── changelog.ts             # Changelog, Release, Entry types
│   │   ├── project.ts               # Project, RepoConnection types
│   │   └── user.ts                  # User, Subscription types
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── useProjects.ts           # TanStack Query: fetch user projects
│   │   ├── useReleases.ts           # TanStack Query: fetch project releases
│   │   ├── useUser.ts               # Current user + subscription state
│   │   └── useGenerateChangelog.ts  # Mutation: trigger AI generation
│   │
│   └── styles/
│       └── globals.css              # Tailwind directives + global styles
│
├── supabase/
│   ├── migrations/                  # Database migrations
│   │   └── 001_initial_schema.sql   # Tables, RLS policies, indexes
│   └── seed.sql                     # Development seed data
│
├── widget/                          # Embeddable widget (separate build)
│   ├── src/
│   │   └── widget.ts               # Standalone JS for "What's New" widget
│   └── build.ts                     # Widget bundler (esbuild)
│
├── .env.local.example               # Environment variables template
├── next.config.js                   # Next.js configuration
├── tailwind.config.ts               # Tailwind theme extensions
├── tsconfig.json                    # TypeScript strict config
├── package.json
└── README.md                        # Setup + run instructions
```

## Database Schema (Supabase / PostgreSQL)

### Tables

**users**
- `id` (uuid, PK) — matches Supabase auth.users.id
- `github_username` (text, unique)
- `display_name` (text)
- `avatar_url` (text)
- `github_access_token` (text, encrypted) — for GitHub API calls
- `subscription_tier` (enum: 'free', 'pro', 'team')
- `stripe_customer_id` (text, nullable)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

**projects**
- `id` (uuid, PK)
- `user_id` (uuid, FK → users) — owner
- `slug` (text) — URL-safe project identifier
- `name` (text) — display name
- `github_repo_owner` (text)
- `github_repo_name` (text)
- `github_repo_id` (bigint)
- `default_branch` (text) — 'main' or 'master'
- `auto_generate` (boolean) — webhook auto-generation enabled
- `custom_domain` (text, nullable) — Pro feature
- `page_views` (integer, default 0)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)
- UNIQUE(user_id, slug)

**releases**
- `id` (uuid, PK)
- `project_id` (uuid, FK → projects)
- `version` (text) — 'v1.2.0' or date string
- `title` (text, nullable) — optional custom title
- `published` (boolean, default false)
- `published_at` (timestamptz, nullable)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

**entries**
- `id` (uuid, PK)
- `release_id` (uuid, FK → releases)
- `category` (enum: 'feature', 'fix', 'improvement', 'breaking', 'removed', 'security')
- `content` (text) — markdown content
- `sort_order` (integer) — for drag-to-reorder
- `source_commits` (jsonb, nullable) — original commit SHAs that generated this entry
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

**subscribers**
- `id` (uuid, PK)
- `project_id` (uuid, FK → projects)
- `email` (text)
- `confirmed` (boolean, default false)
- `created_at` (timestamptz)
- UNIQUE(project_id, email)

### Row-Level Security Policies
- Users can only read/write their own projects
- Public changelog pages use a service-role query (bypasses RLS) for SSR
- Subscribers can be created by anyone (public email capture) but only read/deleted by project owner

### Indexes
- `projects(user_id)` — dashboard query
- `projects(slug, user_id)` — unique constraint
- `releases(project_id, published_at DESC)` — public page query
- `entries(release_id, sort_order)` — ordered entry display
- `subscribers(project_id)` — email notification batch query
