# QuitBuddy — Project Architecture

## Technology
- **Next.js 15** (App Router, TypeScript strict)
- **Supabase** (PostgreSQL + Auth + Realtime + Storage)
- **TailwindCSS 4** with custom brand theme
- **Framer Motion** for animations
- **Stripe** for subscriptions

---

## Directory Layout

```
projects/quitbuddy/app/
├── public/
│   ├── manifest.json               # PWA manifest
│   ├── sw.js                       # Service worker (next-pwa generated)
│   ├── icons/                      # PWA icons (192x192, 512x512)
│   └── og-image.png                # Social share image
│
├── supabase/
│   ├── config.toml                 # Supabase CLI config
│   └── migrations/
│       ├── 001_initial_schema.sql  # users, habits, streaks tables
│       ├── 002_groups.sql          # groups, group_members tables
│       ├── 003_checkins.sql        # check_ins, reactions tables
│       ├── 004_milestones.sql      # milestones table
│       └── 005_rls_policies.sql    # All Row Level Security policies
│
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx              # Root layout: fonts, theme, providers, cookie consent
│   │   ├── page.tsx                # Landing page (SSR, SEO-optimized)
│   │   ├── not-found.tsx           # Custom 404 with SVG illustration
│   │   ├── globals.css             # Tailwind base + CSS variables
│   │   │
│   │   ├── (auth)/                 # Auth route group (no sidebar)
│   │   │   ├── login/page.tsx      # Login: email + Google SSO
│   │   │   └── signup/page.tsx     # Signup: username + optional email
│   │   │
│   │   ├── (app)/                  # Authenticated app route group
│   │   │   ├── layout.tsx          # App layout: bottom nav (mobile), sidebar (desktop)
│   │   │   ├── dashboard/page.tsx  # Main: streak counter, habits, quick check-in
│   │   │   ├── groups/
│   │   │   │   ├── page.tsx        # Browse groups by category
│   │   │   │   └── [id]/page.tsx   # Group feed: check-ins, reactions, crisis button
│   │   │   ├── milestones/page.tsx # Badge gallery + milestone timeline
│   │   │   ├── profile/page.tsx    # Settings: habit management, export, delete account
│   │   │   └── upgrade/page.tsx    # QuitBuddy Pro upgrade page (Stripe Checkout)
│   │   │
│   │   ├── privacy/page.tsx        # Privacy policy (SSR)
│   │   │
│   │   └── api/
│   │       ├── webhooks/
│   │       │   └── stripe/route.ts # Stripe webhook handler (sub created/cancelled/renewed)
│   │       ├── checkins/
│   │       │   └── route.ts        # POST: create check-in; GET: group feed
│   │       ├── crisis/
│   │       │   └── route.ts        # POST: fire SOS alert to group members
│   │       ├── export/
│   │       │   └── route.ts        # GET: export user check-ins as CSV
│   │       └── push/
│   │           └── subscribe/route.ts # POST: save Web Push subscription
│   │
│   ├── components/                 # Shared UI components
│   │   ├── ui/
│   │   │   ├── Button.tsx          # Variants: primary, secondary, ghost, danger
│   │   │   ├── Card.tsx            # Consistent card container
│   │   │   ├── Badge.tsx           # Milestone badge display
│   │   │   ├── Skeleton.tsx        # Loading skeleton shapes
│   │   │   ├── Modal.tsx           # Accessible modal overlay
│   │   │   ├── ProgressRing.tsx    # Animated circular progress (streak)
│   │   │   └── Input.tsx           # Styled form inputs with error states
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Desktop sidebar navigation
│   │   │   ├── BottomNav.tsx       # Mobile bottom navigation bar
│   │   │   └── PageContainer.tsx   # Max-width wrapper with padding
│   │   ├── CookieConsent.tsx       # GDPR consent banner (Accept / Reject)
│   │   └── ProBadge.tsx            # "Pro" indicator chip
│   │
│   ├── features/                   # Feature-specific components
│   │   ├── habit/
│   │   │   ├── AddHabitForm.tsx    # Free-text habit input with category picker
│   │   │   ├── HabitCard.tsx       # Streak display + slip button + money saved
│   │   │   ├── StreakCounter.tsx   # Animated streak number (framer-motion)
│   │   │   ├── SlipModal.tsx       # Confirm slip — empathetic copy, no shame
│   │   │   └── MoneySavedCalc.tsx  # Daily cost input → cumulative savings display
│   │   ├── groups/
│   │   │   ├── GroupCard.tsx       # Group summary: name, category, member count
│   │   │   ├── GroupFeed.tsx       # Realtime feed of check-ins (Supabase Realtime)
│   │   │   ├── CheckInForm.tsx     # 280-char post + mood picker
│   │   │   ├── CheckInPost.tsx     # Individual post with reactions
│   │   │   ├── ReactionBar.tsx     # Fist bump / Heart / Strong reaction buttons
│   │   │   └── CrisisButton.tsx    # Red SOS button + confirmation + resources
│   │   ├── milestones/
│   │   │   ├── MilestoneBadge.tsx  # SVG badge with milestone name + days
│   │   │   ├── MilestoneTimeline.tsx # Horizontal timeline of awarded badges
│   │   │   └── MilestoneCelebration.tsx # Framer-motion celebration overlay
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx       # Email + Google SSO login
│   │   │   ├── SignupForm.tsx      # Username + optional email + password
│   │   │   └── AuthGuard.tsx       # Redirect unauthenticated users
│   │   ├── billing/
│   │   │   ├── PricingCard.tsx     # Monthly / annual pricing toggle
│   │   │   └── ProGate.tsx         # "Upgrade to Pro" overlay on locked features
│   │   └── onboarding/
│   │       ├── OnboardingFlow.tsx  # 3-step: habit → group → first check-in
│   │       └── WelcomeIllustration.tsx # Custom SVG for onboarding hero
│   │
│   ├── illustrations/              # Custom SVG components
│   │   ├── Logo.tsx                # QuitBuddy wordmark + icon SVG
│   │   ├── EmptyGroup.tsx          # SVG for empty group state
│   │   ├── MilestoneTrophy.tsx     # SVG for milestone celebration
│   │   ├── NotFound.tsx            # SVG for 404 page
│   │   └── HeroIllustration.tsx   # Landing page hero SVG
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts           # Supabase browser client (singleton)
│   │   │   ├── server.ts           # Supabase server client (for RSC + API routes)
│   │   │   └── types.ts            # Auto-generated database types (supabase gen types)
│   │   ├── stripe.ts               # Stripe SDK initialization
│   │   ├── utils.ts                # formatStreak(), formatMoneySaved(), cn() helper
│   │   ├── milestones.ts           # Milestone thresholds + badge names + check logic
│   │   ├── push.ts                 # Web Push VAPID setup + send notification helper
│   │   └── validations.ts          # Zod schemas for all form inputs + API inputs
│   │
│   ├── hooks/
│   │   ├── useHabits.ts            # TanStack Query: fetch + mutate user habits
│   │   ├── useGroups.ts            # TanStack Query: fetch groups, join/leave
│   │   ├── useGroupFeed.ts         # Supabase Realtime subscription for check-ins
│   │   ├── useStreak.ts            # Streak calculation from check-in history
│   │   ├── useMilestones.ts        # Fetch + award milestones
│   │   ├── usePushNotifications.ts # Subscribe/unsubscribe from Web Push
│   │   └── useAuth.ts              # Current user, session, logout
│   │
│   ├── store/
│   │   └── onboarding.store.ts     # Zustand: ephemeral onboarding state
│   │
│   └── types/
│       ├── habit.types.ts          # Habit, Streak, Milestone interfaces
│       ├── group.types.ts          # Group, GroupMember, CheckIn, Reaction interfaces
│       └── billing.types.ts        # SubscriptionTier, ProStatus interfaces
│
├── tailwind.config.ts              # Extended theme: colors, fonts, shadows, border-radius
├── next.config.ts                  # next-pwa config, image domains
├── tsconfig.json                   # strict: true, all strict flags
├── .env.example                    # All required vars with local defaults
└── package.json
```

---

## Key Patterns

### Supabase Realtime (Group Feed)
The group feed uses Supabase Realtime for live check-in updates. When a user posts a check-in, all group members receive it instantly without polling:

```
useGroupFeed.ts
  → supabase.channel('group-feed-[id]')
  → .on('postgres_changes', { event: 'INSERT', table: 'check_ins' })
  → updates local React Query cache
```

### Anonymous → Authenticated Upgrade Path
Users can start tracking without an account (localStorage). When they sign up:
1. Import anonymous habit data into their Supabase account
2. Clear localStorage
3. Redirect to dashboard

### Row Level Security Policies
```sql
-- Users can only read check-ins from their groups
CREATE POLICY "Read group check-ins" ON check_ins
  FOR SELECT USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );
```

### Crisis Alert Flow
```
CrisisButton.tsx → POST /api/crisis
  → Validates user is in the group
  → Inserts check_in with is_crisis = true
  → Triggers Supabase Realtime update to all group members
  → Sends Web Push notification to group members who subscribed
  → Returns crisis resources (SAMHSA, Crisis Text Line) in response
```

### Milestone Awarding (Server-Side Cron)
Milestones are awarded via a Supabase Edge Function scheduled daily:
1. Fetch all active habits
2. Calculate current streak for each
3. Compare streak against milestone thresholds (1, 3, 7, 14, 30, 90, 180, 365 days)
4. Insert new milestones for newly reached thresholds
5. Trigger celebration notification for user

---

## Environment Variables

```bash
# .env.example

# Supabase (local dev — from `supabase status`)
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-local-service-role-key

# Stripe (always use test mode keys for local dev)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_PRICE_MONTHLY=price_test_...
STRIPE_PRICE_ANNUAL=price_test_...

# Web Push (VAPID keys — generate once with: npx web-push generate-vapid-keys)
NEXT_PUBLIC_VAPID_PUBLIC_KEY=...
VAPID_PRIVATE_KEY=...
VAPID_EMAIL=mailto:support@quitbuddy.app

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Data Flow Summary

```
Landing Page (SSR)
  → Anonymous user: localStorage-based tracking
  → Sign up → Supabase Auth → habits/streaks in Postgres
  → Join group → group_members → Realtime feed subscription
  → Check-in → check_ins insert → Realtime broadcast to group
  → Milestone → Edge Function cron → milestones insert → Web Push
  → Pro upgrade → Stripe Checkout → webhook → user.is_pro = true
```
