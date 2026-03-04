# QuitBuddy — Technology Stack

## Platform Decision

**Choice: Next.js (App Router) — PWA**

**Rationale:**
- SSR needed for landing page SEO ("quit social media app," "quit any habit community")
- PWA enables "Add to Home Screen" on mobile without requiring App Store deployment
- Supabase Realtime works perfectly with Next.js client components
- TypeScript strict mode enforced throughout

**Alternative considered:** React + Vite (SPA)
**Why rejected:** Landing page SEO is important for organic acquisition; Server components reduce client-side bundle; PWA on Next.js is well-supported via `next-pwa`.

---

## Full Stack

### Frontend
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** TailwindCSS 4 with custom theme (brand colors, fonts)
- **Class management:** `clsx` for conditional class names
- **Icons:** Lucide React (`lucide-react`)
- **Fonts:** `@fontsource/fraunces` + `@fontsource/inter` (via next/font for optimal loading)
- **Animations:** Framer Motion (page transitions, milestone celebrations, streak counter)
- **Form handling:** React Hook Form + Zod validation

### Backend / Infrastructure
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth (anonymous auth + email + Google OAuth)
- **Real-time messaging:** Supabase Realtime (group check-in feed, crisis alerts)
- **Push notifications:** Supabase Edge Functions + Web Push API (VAPID)
- **File storage:** Supabase Storage (user avatars if added; milestone badge images)
- **Hosting:** Vercel (Next.js-native, excellent edge caching)

### Payments
- **Stripe:** Subscriptions ($4.99/month, $39.99/year) via Stripe Checkout
- **Stripe webhooks:** Handle subscription lifecycle (cancel, renew, upgrade)
- **Stripe CLI:** For local webhook forwarding during development

### Analytics
- **Plausible Analytics:** Privacy-first, cookieless by default; loaded after consent
- **No Google Analytics** — conflicts with privacy positioning

---

## Database Schema (Key Tables)

```sql
-- users (extends Supabase auth.users)
users (
  id uuid (FK to auth.users),
  username text UNIQUE NOT NULL,
  is_pro boolean DEFAULT false,
  pro_expires_at timestamptz,
  created_at timestamptz
)

-- habits (one user can have multiple)
habits (
  id uuid,
  user_id uuid FK users,
  name text NOT NULL,               -- "vaping", "sugar", "social media"
  category text,                    -- smoking | alcohol | social_media | sugar | gambling | other
  quit_date date NOT NULL,
  daily_cost_usd numeric(6,2),      -- optional: for money saved calc
  is_active boolean DEFAULT true,
  created_at timestamptz
)

-- streaks (computed daily)
streaks (
  id uuid,
  habit_id uuid FK habits,
  current_streak_days int DEFAULT 0,
  longest_streak_days int DEFAULT 0,
  total_slip_count int DEFAULT 0,
  last_checkin_date date,
  updated_at timestamptz
)

-- groups
groups (
  id uuid,
  name text,                        -- auto-named or owner-named
  habit_category text,              -- for matching
  is_private boolean DEFAULT false,
  max_members int DEFAULT 10,
  invite_code text UNIQUE,          -- for private groups
  created_by uuid FK users,
  created_at timestamptz
)

-- group_members
group_members (
  group_id uuid FK groups,
  user_id uuid FK users,
  joined_at timestamptz,
  PRIMARY KEY (group_id, user_id)
)

-- check_ins (group posts)
check_ins (
  id uuid,
  group_id uuid FK groups,
  user_id uuid FK users,
  content text CHECK (length(content) <= 280),
  mood text CHECK (mood IN ('great', 'struggling', 'neutral')),
  is_crisis boolean DEFAULT false,
  created_at timestamptz
)

-- reactions
reactions (
  check_in_id uuid FK check_ins,
  user_id uuid FK users,
  reaction_type text CHECK (reaction_type IN ('fist_bump', 'heart', 'strong')),
  PRIMARY KEY (check_in_id, user_id, reaction_type)
)

-- milestones
milestones (
  id uuid,
  habit_id uuid FK habits,
  badge_name text,                  -- "1 Week", "30 Days", etc.
  days_count int,
  awarded_at timestamptz,
  shared boolean DEFAULT false
)
```

**Row Level Security (RLS):** All tables have RLS enabled. Users can only read data from groups they belong to.

---

## Local Development

```bash
# Prerequisites: Node 18+, Docker (for Supabase local)

# Clone and install
npm install

# Start local Supabase
supabase start
# This starts: PostgreSQL + Auth + Realtime + Storage

# Configure env
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
# from 'supabase status' output

# Run migrations
supabase db push

# Start dev server
npm run dev

# Optional: Stripe webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## Deployment

- **Vercel:** One-click deploy from GitHub
- **Supabase:** Production project; `supabase db push` for migrations
- **Environment variables:** Set in Vercel dashboard (never in code)
- **Domain:** quitbuddy.app or similar

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "moduleResolution": "bundler"
  }
}
```

**Rules:**
- No `any` — use proper interfaces
- No `unknown` unless immediately narrowed
- Zod for all form validation and API input parsing
- Database types auto-generated from Supabase (`supabase gen types typescript`)
