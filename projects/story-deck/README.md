# StoryDeck

> Parents and kids build interactive "choose your own adventure" stories together — then export as a beautiful illustrated PDF to keep forever.

## Status
- [x] Phase 1: Ideation (Score: 7.5/10)
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development
- [x] Phase 6: Review (Score: 7.5/10 — SHIP IT)

## Problem

Screen time for kids is either passive (Netflix, YouTube) or isolating (games). Parents feel guilty about quantity but also lack quality alternatives they can do WITH their kids.

Creative writing apps for kids (Book Creator, Storybird) are classroom-focused and single-player. Family storytelling apps don't exist. The gap: a tool where parent and child **build something together** and end up with **something physical to keep**.

## Solution

StoryDeck is a family branching story builder:
1. **Parent creates the seed** — writes the opening scene and first choice
2. **Kid makes choices** — taps to navigate the story branches
3. **Story grows** — parent adds more branches based on kid's choices; the story becomes unique
4. **Export as PDF** — beautiful illustrated PDF book, printable and keepable

The physical artifact (a PDF "book" they made together) is the emotional hook that drives sharing and retention.

## Target Audience

- Parents with children ages 6-12 who want meaningful creative screen time
- Grandparents who want to create something lasting with grandchildren
- Homeschool parents looking for creative writing projects
- Teachers doing storytelling units (secondary market)

## Key Differentiator

- **Parent-child co-creation** — not a solo kids app; designed for family participation
- **Branching "choose your adventure" format** — more engaging than linear stories
- **Physical artifact output** — PDF export creates something real to print and keep
- **No AI-generated content** — human-authored stories vs. Whimsy's AI; this is a feature for privacy-conscious parents

## Quick Start

### Prerequisites
- Node.js 20+
- Docker Desktop (for local Supabase)
- Supabase CLI: `npm install -g supabase`

### Local Development (DEMO_MODE — no backend needed)

The app runs fully in DEMO_MODE with rich sample story data and no backend required.

```bash
# 1. Install dependencies
cd projects/story-deck/app
npm install

# 2. The .env file is pre-configured with VITE_DEMO_MODE=true
# No further setup needed for demo mode!

# 3. Start the dev server
npm run dev
# Opens at http://localhost:5173
```

In DEMO_MODE:
- You're automatically logged in as "Demo Parent"
- Two sample stories are available ("The Dragon in Dad's Garden", "The Magical Library")
- All features work with mock data
- PDF export works fully (client-side, no backend needed)
- Story create/delete shows UI feedback but doesn't persist

### Local Development (with Supabase backend)

```bash
# 1. Install dependencies
npm install

# 2. Start local Supabase (requires Docker Desktop)
supabase start

# 3. Get local Supabase keys
supabase status
# Copy the API URL and anon key

# 4. Update .env with your local Supabase keys
# Edit VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
# Set VITE_DEMO_MODE=false

# 5. Run migrations
supabase db push

# 6. Start dev server
npm run dev
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Supabase API URL | `http://localhost:54321` |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key | (fill from `supabase status`) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe test publishable key | (fill manually) |
| `VITE_APP_URL` | App base URL | `http://localhost:5173` |
| `VITE_DEMO_MODE` | Run without backend | `true` |

**Stripe:** Add your Stripe test key (prefix `pk_test_`) to enable the Pro upgrade flow. The upgrade button shows a placeholder alert until this is configured.

**Third-party API keys left empty:** Stripe publishable key (user must supply their own test key from Stripe dashboard).

## Tech Stack

- **Frontend:** React 19 + Vite 7 + TypeScript (strict)
- **Styling:** TailwindCSS 4 (custom parchment design system)
- **Fonts:** Playfair Display (headings) + Lato (body) + Merriweather (story text)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State:** Zustand (auth + story draft) + TanStack Query (server state)
- **Forms:** React Hook Form + Zod
- **Backend:** Supabase (PostgreSQL + Auth + RLS)
- **PDF:** jsPDF (client-side, A5 format)
- **Routing:** React Router v7

## Feature Checklist (Phase 5)

### Must Have
- [x] Create story with title, opening scene, first choices
- [x] Story tree view (visual branching tree in left panel)
- [x] Node editor with auto-save (right panel)
- [x] Add choices to leaf nodes (grow the story)
- [x] Preview mode — read story as a child would (click choices)
- [x] Public read view via share link (`/read/:slug`)
- [x] PDF export (jsPDF, A5, client-side, cover + scenes + back cover)
- [x] Free tier limits (3 stories, 10 nodes per story)
- [x] Upgrade page with pricing ($4.99/mo Pro)
- [x] Email/password authentication (via Supabase Auth)
- [x] GDPR: Cookie consent banner (equal Accept/Reject)
- [x] GDPR: Privacy policy page
- [x] GDPR: Data export (JSON download of all stories)
- [x] GDPR: Account deletion (two-step confirmation)
- [x] DEMO_MODE with rich sample data (no backend required)
- [x] Supabase migrations (RLS, free tier enforcement at DB level)

### Design
- [x] Parchment/bookshop warm aesthetic
- [x] Custom color system (amber, forest, adventure, sepia palette)
- [x] Playfair Display + Lato + Merriweather font stack
- [x] StoryDeck SVG logo (open book with branching paths)
- [x] Custom SVG illustrations (hero, empty state, 404)
- [x] Framer Motion page transitions and card animations
- [x] No emojis anywhere — Lucide icons throughout

## Deployment

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

Deploy to Vercel:
1. Import the `projects/story-deck/app/` directory
2. Set environment variables in Vercel dashboard
3. Configure Supabase project (run migrations against production DB)
4. Set Stripe webhook endpoint in Stripe dashboard → `https://your-domain.com/api/webhooks/stripe`
