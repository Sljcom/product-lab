# ShipSafe — Project Architecture

## Directory Structure

```
projects/shipsafe/
├── README.md                    # Project overview & setup instructions
├── MARKET-ANALYSIS.md           # Competitor analysis, market sizing
├── MONETIZATION.md              # Revenue model, projections
├── PERSONAS.md                  # User personas & journeys
├── FEATURES.md                  # MoSCoW feature list
├── USER-FLOW.md                 # User journey & screen map
├── DESIGN.md                    # Visual design direction
├── TECH-STACK.md                # Technology choices
├── STRUCTURE.md                 # This file
│
└── app/                         # Next.js application
    ├── package.json
    ├── next.config.ts
    ├── tailwind.config.ts       # Extended with ShipSafe colors, fonts, shadows
    ├── tsconfig.json             # strict: true
    ├── .env.example              # All env vars documented
    ├── .env.local                # Generated local values (git-ignored)
    ├── .gitignore
    │
    ├── public/
    │   ├── favicon.ico
    │   └── og-image.png          # Open Graph image for social sharing
    │
    ├── supabase/
    │   ├── config.toml           # Supabase CLI config
    │   └── migrations/
    │       ├── 001_profiles.sql
    │       ├── 002_scans.sql
    │       ├── 003_findings.sql
    │       └── 004_subscriptions.sql
    │
    └── src/
        ├── app/                  # Next.js App Router pages
        │   ├── layout.tsx        # Root layout (fonts, nav, footer, DevToolsPanel)
        │   ├── page.tsx          # Landing page (/)
        │   ├── scan/
        │   │   └── page.tsx      # Scan page (/scan)
        │   ├── report/
        │   │   └── [id]/
        │   │       └── page.tsx  # Report card (/report/[id])
        │   ├── pricing/
        │   │   └── page.tsx      # Pricing page (/pricing)
        │   ├── dashboard/
        │   │   ├── layout.tsx    # Dashboard layout (sidebar nav)
        │   │   ├── page.tsx      # Dashboard home (/dashboard)
        │   │   ├── history/
        │   │   │   └── page.tsx  # Scan history (/dashboard/history)
        │   │   └── settings/
        │   │       └── page.tsx  # Settings (/dashboard/settings)
        │   ├── privacy/
        │   │   └── page.tsx      # Privacy policy (/privacy)
        │   ├── terms/
        │   │   └── page.tsx      # Terms of service (/terms)
        │   ├── auth/
        │   │   ├── callback/
        │   │   │   └── route.ts  # Supabase auth callback
        │   │   └── confirm/
        │   │       └── route.ts  # Email confirmation
        │   └── api/
        │       ├── scan/
        │       │   └── route.ts  # POST: Run security scan
        │       ├── reports/
        │       │   └── [id]/
        │       │       └── route.ts  # GET: Fetch report by ID
        │       └── webhooks/
        │           └── stripe/
        │               └── route.ts  # Stripe webhook handler
        │
        ├── components/           # Shared UI components
        │   ├── ui/               # Base UI primitives
        │   │   ├── Button.tsx
        │   │   ├── Card.tsx
        │   │   ├── Badge.tsx
        │   │   ├── Input.tsx
        │   │   ├── TextArea.tsx
        │   │   ├── Modal.tsx
        │   │   ├── Skeleton.tsx
        │   │   └── Tabs.tsx
        │   ├── Logo.tsx          # ShipSafe logo SVG component
        │   ├── Navbar.tsx        # Top navigation
        │   ├── Footer.tsx        # Site footer
        │   ├── CookieConsent.tsx  # GDPR cookie banner
        │   ├── AuthModal.tsx     # Login/signup modal
        │   ├── GradeRing.tsx     # Animated circular grade display
        │   ├── FindingCard.tsx   # Expandable finding with fix instructions
        │   ├── SeverityBadge.tsx # Red/yellow/green severity pill
        │   ├── CodeBlock.tsx     # Syntax-highlighted code display
        │   ├── EmptyState.tsx    # Reusable empty state with illustration
        │   └── DevToolsPanel.tsx # Dev-only floating toolbar
        │
        ├── features/             # Feature-specific components
        │   ├── scan/
        │   │   ├── CodeInput.tsx      # Code paste text area
        │   │   ├── ScanButton.tsx     # Start scan CTA
        │   │   ├── ScanProgress.tsx   # Animated scanning overlay
        │   │   └── FileTabBar.tsx     # Multi-file tab interface
        │   ├── report/
        │   │   ├── ReportHeader.tsx   # Grade ring + summary
        │   │   ├── FindingsList.tsx   # Grouped findings list
        │   │   ├── FixInstructions.tsx # Tool-specific fix guide
        │   │   └── ReportActions.tsx  # Share, save, re-scan buttons
        │   ├── dashboard/
        │   │   ├── DashboardStats.tsx # Quick stats cards
        │   │   ├── RecentScans.tsx    # Recent scans list
        │   │   ├── ScoreTrend.tsx     # Score trend chart
        │   │   └── SidebarNav.tsx     # Dashboard sidebar navigation
        │   ├── pricing/
        │   │   ├── PricingCards.tsx    # Tier comparison cards
        │   │   └── FeatureTable.tsx   # Feature comparison table
        │   └── landing/
        │       ├── Hero.tsx           # Hero section with CTA
        │       ├── HowItWorks.tsx     # 3-step explainer
        │       ├── ExampleReport.tsx  # Report preview
        │       └── Testimonials.tsx   # Social proof section
        │
        ├── lib/                  # Utilities and business logic
        │   ├── supabase/
        │   │   ├── client.ts     # Browser Supabase client
        │   │   ├── server.ts     # Server-side Supabase client
        │   │   └── middleware.ts # Auth middleware
        │   ├── stripe/
        │   │   ├── client.ts     # Stripe client initialization
        │   │   └── config.ts     # Plan definitions, price IDs
        │   ├── scanner/
        │   │   ├── index.ts      # Main scan orchestrator
        │   │   ├── rules/
        │   │   │   ├── exposed-keys.ts    # API key detection rules
        │   │   │   ├── auth-issues.ts     # Authentication vulnerability rules
        │   │   │   ├── injection.ts       # SQL injection / XSS rules
        │   │   │   ├── data-exposure.ts   # Data leakage rules
        │   │   │   ├── security-headers.ts # Missing headers rules
        │   │   │   └── index.ts           # Rule registry
        │   │   ├── parser.ts     # Code parsing utilities
        │   │   ├── reporter.ts   # Generate plain-English findings
        │   │   └── grader.ts     # Calculate overall grade (A-F)
        │   ├── utils.ts          # General utilities (cn helper, etc.)
        │   └── constants.ts      # App-wide constants
        │
        ├── hooks/                # Custom React hooks
        │   ├── useAuth.ts        # Auth state management
        │   ├── useScan.ts        # Scan submission and status
        │   └── useSubscription.ts # Plan/subscription state
        │
        └── types/                # TypeScript type definitions
            ├── scan.ts           # Scan, Finding, Grade types
            ├── user.ts           # User, Profile types
            └── database.ts       # Supabase generated types
```

## Key Architectural Decisions

### 1. Scanning Engine
The scanner runs as a Next.js API route (serverless function). Code is sent to the API, analyzed against a set of pattern-matching rules, and results are returned. Code is never persisted — only scan results (findings, scores) are stored in the database.

### 2. Rule System
Each rule file exports a function that takes source code and returns findings. Rules are independent and composable. New rules can be added without modifying existing code.

```typescript
interface ScanRule {
  id: string;
  name: string;
  severity: 'critical' | 'warning' | 'info';
  check: (code: string, filename: string) => Finding[];
}
```

### 3. Report Generation
After scanning, the reporter module takes raw findings and enriches them with:
- Plain-English title and description
- "What this means" explanation
- "Why it matters" impact statement
- "How to fix it" step-by-step instructions
- Code fix suggestion

All of this is template-based in MVP (not AI-generated), using a lookup table of pre-written explanations for each rule.

### 4. Authentication Flow
- Supabase Auth handles signup/login/magic links
- Auth state managed via `useAuth` hook
- Protected routes use Next.js middleware
- First scan allowed without auth (stored in localStorage)
- Auth required to save reports, view history, or subscribe

### 5. Subscription Management
- Stripe Checkout for payment collection
- Stripe webhooks update subscription status in Supabase
- Plan tier checked server-side for feature gating
- Free tier: 3 scans/month, top 5 findings only
- Paid tiers: unlimited scans, full findings, additional features

### 6. Data Model

**profiles** — extends Supabase auth.users
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (FK to auth.users) | Primary key |
| display_name | text | Optional |
| builder_tool | text | Cursor/Lovable/Bolt/Replit/Other |
| user_type | text | Solo founder/Indie hacker/Freelancer/Developer/Hobbyist |
| plan_tier | text | free/builder/pro/agency |
| stripe_customer_id | text | Nullable |
| scans_this_month | integer | Reset monthly |
| created_at | timestamp | |
| updated_at | timestamp | |

**scans**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| user_id | uuid (FK) | Nullable (anonymous scans) |
| grade | text | A+, A, B+, B, C+, C, D, F |
| score | integer | 0-100 |
| critical_count | integer | |
| warning_count | integer | |
| safe_count | integer | |
| source_type | text | paste/upload/github |
| file_count | integer | |
| created_at | timestamp | |

**findings**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| scan_id | uuid (FK) | |
| rule_id | text | Reference to rule that triggered |
| severity | text | critical/warning/info |
| title | text | Plain-English title |
| description | text | What it means |
| impact | text | Why it matters |
| fix_instructions | text | How to fix it |
| fix_code | text | Suggested code fix |
| file_name | text | Which file the issue is in |
| line_number | integer | Nullable |
| created_at | timestamp | |

**subscriptions**
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| user_id | uuid (FK) | |
| stripe_subscription_id | text | |
| stripe_price_id | text | |
| status | text | active/canceled/past_due |
| current_period_start | timestamp | |
| current_period_end | timestamp | |
| created_at | timestamp | |
| updated_at | timestamp | |

---

## Implementation Notes

The application was built following this architecture exactly. Key deviations from initial plan:
- **Tailwind config:** Uses TailwindCSS 4's `@theme` directive in globals.css instead of a separate tailwind.config.ts file (TW4's preferred approach)
- **Fonts:** Uses `next/font/google` (Inter + JetBrains Mono) instead of @fontsource packages (Next.js optimization)
- **Middleware:** Implemented for Supabase auth session refresh
- **Demo data:** Dashboard uses hardcoded demo data for MVP (will be replaced with Supabase queries when auth is fully wired up)
- All 16 scanning rules implemented as described, with passed checks for categories with no findings
