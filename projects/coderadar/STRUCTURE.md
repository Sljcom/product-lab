# CodeRadar — Project Architecture

## Directory Structure

```
projects/coderadar/app/
├── .env.example                    # All required environment variables with docs
├── .env.local                      # Local values (git-ignored)
├── .gitignore
├── next.config.ts                  # Next.js configuration
├── tailwind.config.ts              # Extended Tailwind config (colors, fonts, etc.)
├── tsconfig.json                   # Strict TypeScript config
├── package.json
│
├── supabase/
│   ├── config.toml                 # Supabase CLI configuration
│   ├── migrations/                 # Database migrations
│   │   ├── 001_create_users.sql
│   │   ├── 002_create_repos.sql
│   │   ├── 003_create_scans.sql
│   │   ├── 004_create_subscriptions.sql
│   │   └── 005_create_rls_policies.sql
│   └── seed.sql                    # Demo data for local development
│
├── public/
│   ├── favicon.ico
│   ├── og-image.png                # Open Graph social share image
│   └── robots.txt
│
└── src/
    ├── app/                        # Next.js App Router pages
    │   ├── layout.tsx              # Root layout (fonts, theme, providers, DevToolsPanel)
    │   ├── page.tsx                # Landing page (/)
    │   ├── globals.css             # Tailwind imports, CSS variables
    │   │
    │   ├── (marketing)/            # Route group: public marketing pages
    │   │   ├── pricing/
    │   │   │   └── page.tsx        # Pricing page
    │   │   ├── privacy/
    │   │   │   └── page.tsx        # Privacy policy
    │   │   ├── terms/
    │   │   │   └── page.tsx        # Terms of service
    │   │   └── demo/
    │   │       └── page.tsx        # Interactive demo dashboard
    │   │
    │   ├── auth/
    │   │   ├── page.tsx            # Sign in / sign up page
    │   │   ├── callback/
    │   │   │   └── route.ts        # GitHub OAuth callback handler
    │   │   └── signout/
    │   │       └── route.ts        # Sign out handler
    │   │
    │   ├── (app)/                  # Route group: authenticated app pages
    │   │   ├── layout.tsx          # App layout (sidebar, nav, auth guard)
    │   │   ├── dashboard/
    │   │   │   ├── page.tsx        # Main dashboard (repo overview)
    │   │   │   └── [repoId]/
    │   │   │       ├── page.tsx    # Single repo dashboard (scores + grades)
    │   │   │       └── [category]/
    │   │   │           └── page.tsx # Category detail view (issues list)
    │   │   ├── repos/
    │   │   │   └── page.tsx        # Repository selection/management
    │   │   ├── reports/
    │   │   │   └── page.tsx        # Scan history and reports
    │   │   └── settings/
    │   │       ├── page.tsx        # Account settings
    │   │       ├── billing/
    │   │       │   └── page.tsx    # Subscription management
    │   │       └── notifications/
    │   │           └── page.tsx    # Email/notification preferences
    │   │
    │   └── api/
    │       ├── scan/
    │       │   └── route.ts        # Trigger repo scan
    │       ├── scan/[scanId]/
    │       │   └── route.ts        # Get scan results
    │       ├── repos/
    │       │   └── route.ts        # List/manage connected repos
    │       ├── webhooks/
    │       │   └── stripe/
    │       │       └── route.ts    # Stripe webhook handler
    │       ├── reports/
    │       │   └── route.ts        # Generate shareable report
    │       └── cron/
    │           └── weekly-scan/
    │               └── route.ts    # Vercel cron: trigger weekly scans
    │
    ├── components/
    │   ├── ui/                     # Shared UI primitives
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Input.tsx
    │   │   ├── Skeleton.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Toast.tsx
    │   │   └── Tooltip.tsx
    │   │
    │   ├── layout/                 # Layout components
    │   │   ├── Sidebar.tsx         # Desktop sidebar navigation
    │   │   ├── BottomNav.tsx       # Mobile bottom navigation
    │   │   ├── Header.tsx          # Top header bar
    │   │   └── Footer.tsx          # Marketing page footer
    │   │
    │   ├── dashboard/              # Dashboard-specific components
    │   │   ├── ShipConfidenceScore.tsx  # Hero score ring
    │   │   ├── GradeCard.tsx       # Individual grade card (Security, Deps, etc.)
    │   │   ├── GradeGrid.tsx       # 4-column grid of grade cards
    │   │   ├── IssueCard.tsx       # Individual issue with explanation
    │   │   ├── IssueList.tsx       # Filtered/sorted issue list
    │   │   ├── TrendSparkline.tsx  # Mini trend chart
    │   │   ├── ScanProgress.tsx    # Animated scanning progress
    │   │   └── ScoreChange.tsx     # Animated score delta indicator
    │   │
    │   ├── marketing/              # Landing page components
    │   │   ├── Hero.tsx            # Hero section
    │   │   ├── HowItWorks.tsx      # 3-step process visual
    │   │   ├── PricingTable.tsx    # Pricing comparison
    │   │   ├── FAQ.tsx             # Accordion FAQ
    │   │   └── SocialProof.tsx     # Testimonials/stats
    │   │
    │   ├── auth/                   # Auth components
    │   │   ├── GitHubButton.tsx    # "Sign in with GitHub" button
    │   │   └── AuthGuard.tsx       # Auth check wrapper
    │   │
    │   ├── icons/                  # Custom SVG components
    │   │   ├── Logo.tsx            # CodeRadar logo/wordmark
    │   │   ├── RadarSweep.tsx      # Animated radar sweep
    │   │   ├── EmptyRepos.tsx      # Empty state: no repos
    │   │   ├── AllClear.tsx        # Celebration: all A grades
    │   │   └── ErrorRadar.tsx      # Error state illustration
    │   │
    │   ├── CookieConsent.tsx       # GDPR cookie consent banner
    │   └── DevToolsPanel.tsx       # Dev-only floating toolbar
    │
    ├── lib/                        # Shared utilities and services
    │   ├── supabase/
    │   │   ├── client.ts           # Browser Supabase client
    │   │   ├── server.ts           # Server-side Supabase client
    │   │   └── middleware.ts       # Auth middleware for protected routes
    │   │
    │   ├── stripe/
    │   │   ├── client.ts           # Stripe client initialization
    │   │   ├── plans.ts            # Plan definitions and pricing
    │   │   └── webhooks.ts         # Webhook event handlers
    │   │
    │   ├── analysis/               # Code analysis engine
    │   │   ├── scanner.ts          # Orchestrates full repo scan
    │   │   ├── security.ts         # Semgrep wrapper
    │   │   ├── dependencies.ts     # npm audit + outdated wrapper
    │   │   ├── duplication.ts      # jscpd wrapper
    │   │   ├── architecture.ts     # madge + structure analysis
    │   │   ├── test-coverage.ts    # Test file detection
    │   │   ├── scoring.ts          # Score calculation (raw → 0-100 → A-F)
    │   │   └── translator.ts       # Claude Haiku plain-English translation
    │   │
    │   ├── github/
    │   │   ├── api.ts              # GitHub API client
    │   │   └── clone.ts            # Shallow clone utility
    │   │
    │   ├── email/
    │   │   ├── send.ts             # Resend email sender
    │   │   └── templates/
    │   │       ├── WeeklyReport.tsx    # React Email template
    │   │       └── WelcomeEmail.tsx    # Welcome email template
    │   │
    │   └── utils/
    │       ├── cn.ts               # clsx + tailwind-merge utility
    │       └── grades.ts           # Score-to-grade mapping, grade colors
    │
    ├── hooks/                      # Custom React hooks
    │   ├── useScans.ts             # TanStack Query hook for scan data
    │   ├── useRepos.ts             # TanStack Query hook for repo list
    │   ├── useSubscription.ts      # Current subscription state
    │   └── useScanProgress.ts      # Real-time scan progress via Supabase
    │
    ├── stores/                     # Zustand stores
    │   └── ui.ts                   # UI preferences (theme, sidebar state)
    │
    └── types/                      # Shared TypeScript types
        ├── database.ts             # Supabase generated types
        ├── scan.ts                 # Scan result types
        ├── grade.ts                # Grade and score types
        └── subscription.ts         # Plan and subscription types
```

## Database Schema

### Tables

```sql
-- Users (managed by Supabase Auth, extended with profile)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  github_username TEXT,
  avatar_url TEXT,
  email TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'starter', 'pro', 'team')),
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  email_reports_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Connected repositories
CREATE TABLE repos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  github_repo_id BIGINT NOT NULL,
  full_name TEXT NOT NULL,          -- e.g. "user/repo-name"
  default_branch TEXT DEFAULT 'main',
  is_private BOOLEAN DEFAULT false,
  language TEXT,                    -- primary language
  last_scanned_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Scan results
CREATE TABLE scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  repo_id UUID REFERENCES repos(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),

  -- Scores (0-100)
  ship_confidence_score INTEGER,
  security_score INTEGER,
  dependency_score INTEGER,
  maintainability_score INTEGER,
  test_coverage_score INTEGER,

  -- Grades (A-F)
  security_grade TEXT,
  dependency_grade TEXT,
  maintainability_grade TEXT,
  test_coverage_grade TEXT,

  -- Raw results (JSONB)
  security_findings JSONB DEFAULT '[]',
  dependency_findings JSONB DEFAULT '[]',
  maintainability_findings JSONB DEFAULT '[]',
  test_coverage_findings JSONB DEFAULT '[]',

  -- AI translations
  summary_text TEXT,                -- Plain-English overall summary

  -- Metadata
  scan_duration_ms INTEGER,
  triggered_by TEXT DEFAULT 'manual' CHECK (triggered_by IN ('manual', 'scheduled', 'webhook')),
  created_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ
);

-- Subscription events (from Stripe webhooks)
CREATE TABLE subscription_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stripe_event_id TEXT UNIQUE,
  event_type TEXT,
  plan TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### Row-Level Security Policies

```sql
-- Users can only see their own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own profile" ON profiles FOR ALL USING (auth.uid() = id);

-- Users can only see their own repos
ALTER TABLE repos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own repos" ON repos FOR ALL USING (auth.uid() = user_id);

-- Users can only see scans for their repos
ALTER TABLE scans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own scans" ON scans FOR ALL
  USING (repo_id IN (SELECT id FROM repos WHERE user_id = auth.uid()));
```

## Key Architectural Decisions

1. **Server-side analysis**: All code analysis runs in API routes, never in the browser. User's code is cloned to a temp directory, analyzed, then deleted. Only results are stored.

2. **Shallow clone only**: `git clone --depth 1` minimizes bandwidth and storage. We don't need git history for analysis.

3. **Parallel analysis**: All analysis tools (Semgrep, npm audit, jscpd, madge) run in parallel to minimize scan time (target: <90 seconds per repo).

4. **Claude Haiku for translations**: Using the smallest/cheapest model for plain-English explanations. Prompt templates are pre-defined per category. Cost: ~$0.003 per translation.

5. **Real-time scan progress**: Supabase Realtime channels push scan status updates to the dashboard. Users see each step completing in real-time.

6. **Weekly scans via Vercel Cron**: A cron job triggers weekly scans for all active paid repos. Results stored, email sent via Resend.

7. **No code storage**: Repository contents are never persisted to disk or database. Only analysis results (scores, findings, translations) are stored. This is a critical privacy decision.
