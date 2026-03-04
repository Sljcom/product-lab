# Project Structure: SprintFit MVP

## Directory Layout

```
projects/sprintfit/app/
├── public/
│   ├── favicon.ico
│   ├── og-image.png                    # Default Open Graph image
│   └── icons/                          # PWA icons (future)
│
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Root layout — fonts, metadata, providers
│   │   ├── page.tsx                    # Landing page (SSR, public)
│   │   ├── globals.css                 # Tailwind base + custom CSS
│   │   │
│   │   ├── (auth)/                     # Auth route group (no layout nesting)
│   │   │   ├── login/
│   │   │   │   └── page.tsx            # Login page
│   │   │   ├── signup/
│   │   │   │   └── page.tsx            # Sign-up page
│   │   │   └── callback/
│   │   │       └── route.ts            # OAuth callback handler
│   │   │
│   │   ├── (app)/                      # Authenticated app route group
│   │   │   ├── layout.tsx              # App shell — sidebar/nav, auth guard
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx            # Home dashboard — active challenges, feed
│   │   │   ├── challenges/
│   │   │   │   ├── page.tsx            # Discover/browse public challenges
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx        # Challenge creation wizard
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx        # Challenge dashboard (participant view)
│   │   │   │       └── settings/
│   │   │   │           └── page.tsx    # Challenge settings (creator only)
│   │   │   └── profile/
│   │   │       ├── page.tsx            # User profile, badges, history
│   │   │       └── settings/
│   │   │           └── page.tsx        # Account settings, notifications, privacy
│   │   │
│   │   ├── c/                          # Public challenge routes (SEO/share links)
│   │   │   └── [slug]/
│   │   │       └── page.tsx            # Public challenge preview (SSR)
│   │   │
│   │   ├── privacy/
│   │   │   └── page.tsx                # Privacy policy (static, SSR)
│   │   │
│   │   └── api/                        # API Route Handlers
│   │       ├── auth/
│   │       │   └── callback/
│   │       │       └── route.ts        # Supabase auth callback
│   │       └── webhooks/
│   │           └── route.ts            # Webhook handlers (future: Stripe)
│   │
│   ├── components/                     # Shared components
│   │   ├── ui/                         # Generic UI primitives
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── modal.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── progress-bar.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── toast.tsx
│   │   ├── layout/                     # Layout components
│   │   │   ├── navbar.tsx              # Top navigation bar
│   │   │   ├── bottom-nav.tsx          # Mobile bottom navigation
│   │   │   ├── sidebar.tsx             # Desktop sidebar (if needed)
│   │   │   └── footer.tsx
│   │   ├── cookie-consent.tsx          # GDPR cookie consent banner
│   │   └── providers.tsx               # Client-side context providers wrapper
│   │
│   ├── features/                       # Feature-specific modules
│   │   ├── auth/
│   │   │   ├── auth-form.tsx           # Login/signup form component
│   │   │   ├── auth-provider.tsx       # Supabase auth context provider
│   │   │   ├── use-auth.ts            # Auth hook (current user, session)
│   │   │   └── auth-guard.tsx          # Route protection wrapper
│   │   │
│   │   ├── challenges/
│   │   │   ├── challenge-card.tsx      # Challenge summary card (used on dashboard, discover)
│   │   │   ├── challenge-list.tsx      # List of challenge cards
│   │   │   ├── challenge-header.tsx    # Challenge page header (title, stats, days left)
│   │   │   ├── create-challenge-form.tsx # Multi-step challenge creation
│   │   │   ├── challenge-preview.tsx   # Public preview for share links
│   │   │   ├── use-challenges.ts      # Hook: fetch user's challenges
│   │   │   ├── use-challenge.ts       # Hook: fetch single challenge details
│   │   │   └── challenge-actions.ts   # Server actions: create, join, leave
│   │   │
│   │   ├── activity/
│   │   │   ├── log-activity-modal.tsx  # Activity logging modal/sheet
│   │   │   ├── activity-feed.tsx       # Social feed of check-ins
│   │   │   ├── activity-feed-item.tsx  # Single check-in in the feed
│   │   │   ├── use-activities.ts      # Hook: fetch challenge activities
│   │   │   └── activity-actions.ts    # Server actions: log, edit, delete activity
│   │   │
│   │   ├── leaderboard/
│   │   │   ├── leaderboard.tsx         # Full leaderboard component
│   │   │   ├── leaderboard-row.tsx     # Single leaderboard entry
│   │   │   └── use-leaderboard.ts     # Hook: fetch/subscribe to leaderboard
│   │   │
│   │   ├── xp/
│   │   │   ├── xp-display.tsx          # XP bar and level indicator
│   │   │   ├── badge-grid.tsx          # Grid of earned badges
│   │   │   ├── badge-card.tsx          # Single badge display
│   │   │   ├── xp-toast.tsx           # "+50 XP!" popup after actions
│   │   │   ├── use-xp.ts             # Hook: fetch user XP and badges
│   │   │   └── xp-actions.ts         # Server actions: award XP, grant badge
│   │   │
│   │   ├── notifications/
│   │   │   ├── notification-bell.tsx   # Bell icon with unread count
│   │   │   ├── notification-list.tsx   # Dropdown list of notifications
│   │   │   ├── use-notifications.ts   # Hook: fetch notifications
│   │   │   └── notification-actions.ts # Server actions: mark read, clear
│   │   │
│   │   └── profile/
│   │       ├── profile-header.tsx      # Avatar, name, level, streak
│   │       ├── edit-profile-form.tsx   # Edit name, avatar, bio
│   │       ├── challenge-history.tsx   # List of past challenges
│   │       ├── data-export.tsx         # Export personal data button
│   │       ├── delete-account.tsx      # Delete account with confirmation
│   │       └── use-profile.ts         # Hook: fetch/update profile
│   │
│   ├── lib/                            # Shared utilities and configuration
│   │   ├── supabase/
│   │   │   ├── client.ts              # Browser Supabase client
│   │   │   ├── server.ts             # Server-side Supabase client
│   │   │   ├── middleware.ts          # Auth middleware helper
│   │   │   └── types.ts              # Generated Supabase types
│   │   ├── utils.ts                   # General utility functions (cn, formatDate, etc.)
│   │   ├── constants.ts               # App constants (XP values, badge definitions, activity types)
│   │   └── validations.ts            # Zod schemas for form/API validation
│   │
│   ├── stores/                         # Zustand stores
│   │   └── app-store.ts              # Global app state (UI state, preferences)
│   │
│   └── types/                          # Shared TypeScript types
│       ├── challenge.ts               # Challenge, ChallengeParticipant types
│       ├── activity.ts                # ActivityLog, ActivityType types
│       ├── user.ts                    # UserProfile, Badge, XP types
│       └── notification.ts           # Notification type
│
├── supabase/
│   ├── migrations/                     # SQL migration files
│   │   └── 001_initial_schema.sql     # Tables, RLS policies, functions
│   └── seed.sql                       # Sample data for development
│
├── .env.local.example                  # Environment variable template
├── .eslintrc.json                      # ESLint configuration
├── .gitignore
├── middleware.ts                        # Next.js middleware (auth redirect)
├── next.config.ts                      # Next.js configuration
├── package.json
├── postcss.config.js                   # PostCSS for Tailwind
├── tailwind.config.ts                  # Tailwind configuration
└── tsconfig.json                       # TypeScript configuration
```

---

## Database Schema

### Tables

```sql
-- Users (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  streak_days INTEGER DEFAULT 0,
  streak_last_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenges
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  activity_type TEXT NOT NULL,        -- 'steps', 'running', 'plank', 'yoga', 'pushups', 'custom'
  custom_activity_name TEXT,           -- Only if activity_type = 'custom'
  unit TEXT NOT NULL DEFAULT 'minutes', -- 'steps', 'minutes', 'seconds', 'reps', 'custom'
  daily_goal NUMERIC,                  -- Optional daily target
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  slug TEXT UNIQUE NOT NULL,           -- URL-friendly unique slug for share links
  participant_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',        -- 'upcoming', 'active', 'completed'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenge Participants (join table)
CREATE TABLE challenge_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  total_value NUMERIC DEFAULT 0,       -- Cached total for leaderboard performance
  UNIQUE(challenge_id, user_id)
);

-- Activity Logs
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  value NUMERIC NOT NULL,              -- The logged value (steps, minutes, reps)
  note TEXT,
  photo_url TEXT,
  logged_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(challenge_id, user_id, logged_date)  -- One log per user per challenge per day
);

-- Reactions (on activity logs)
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_log_id UUID NOT NULL REFERENCES activity_logs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,                 -- 'fire', 'clap', 'highfive'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(activity_log_id, user_id, emoji)
);

-- Badges (earned by users)
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_type TEXT NOT NULL,            -- 'first_challenge', '7_day_streak', 'challenge_creator', etc.
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_type)
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,                  -- 'challenge_invite', 'rank_change', 'badge_earned', 'challenge_complete'
  title TEXT NOT NULL,
  body TEXT,
  data JSONB,                          -- Flexible payload (challenge_id, badge_type, etc.)
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cookie Consent (GDPR)
CREATE TABLE cookie_consents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  session_id TEXT,                     -- For anonymous users
  analytics BOOLEAN DEFAULT FALSE,
  marketing BOOLEAN DEFAULT FALSE,
  consented_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security Policies

```sql
-- Profiles: Users can read any profile, update only their own
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Challenges: Public challenges readable by all, private by participants only
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public challenges viewable by all" ON challenges FOR SELECT USING (is_public = true);
CREATE POLICY "Private challenges viewable by participants" ON challenges FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants WHERE challenge_id = id AND user_id = auth.uid()));
CREATE POLICY "Creator can view own challenges" ON challenges FOR SELECT USING (creator_id = auth.uid());
CREATE POLICY "Authenticated users can create" ON challenges FOR INSERT WITH CHECK (auth.uid() = creator_id);
CREATE POLICY "Creator can update" ON challenges FOR UPDATE USING (auth.uid() = creator_id);

-- Challenge Participants: Readable by challenge participants
ALTER TABLE challenge_participants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Participants viewable by challenge members" ON challenge_participants FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants cp WHERE cp.challenge_id = challenge_id AND cp.user_id = auth.uid()));
CREATE POLICY "Users can join" ON challenge_participants FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can leave" ON challenge_participants FOR DELETE USING (auth.uid() = user_id);

-- Activity Logs: Readable by challenge participants, writable by own user
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Activity viewable by challenge members" ON activity_logs FOR SELECT
  USING (EXISTS (SELECT 1 FROM challenge_participants WHERE challenge_id = activity_logs.challenge_id AND user_id = auth.uid()));
CREATE POLICY "Users can log own activity" ON activity_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can edit own logs" ON activity_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own logs" ON activity_logs FOR DELETE USING (auth.uid() = user_id);

-- Reactions: Readable by challenge members, writable by authenticated users
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Reactions viewable by challenge members" ON reactions FOR SELECT USING (true);
CREATE POLICY "Users can add reactions" ON reactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove own reactions" ON reactions FOR DELETE USING (auth.uid() = user_id);

-- Notifications: Only own notifications
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can mark own as read" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- User Badges: Readable by all (for profile display)
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Badges are public" ON user_badges FOR SELECT USING (true);

-- Cookie Consents: Users see own consent
ALTER TABLE cookie_consents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own consent" ON cookie_consents FOR ALL USING (auth.uid() = user_id);
```

### Key Indexes

```sql
CREATE INDEX idx_challenges_status ON challenges(status);
CREATE INDEX idx_challenges_slug ON challenges(slug);
CREATE INDEX idx_challenges_public ON challenges(is_public) WHERE is_public = true;
CREATE INDEX idx_participants_challenge ON challenge_participants(challenge_id);
CREATE INDEX idx_participants_user ON challenge_participants(user_id);
CREATE INDEX idx_activity_challenge_date ON activity_logs(challenge_id, logged_date);
CREATE INDEX idx_activity_user ON activity_logs(user_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id) WHERE is_read = false;
```

---

## Component Conventions

Following CLAUDE.md rules:

1. **Props interface directly above component:**
   ```tsx
   interface ChallengeCardProps {
     challenge: Challenge;
     userPosition?: number;
     onJoin?: () => void;
   }

   function ChallengeCard({ challenge, userPosition, onJoin }: ChallengeCardProps) {
     // ...
   }
   ```

2. **Co-location:** Feature-specific components live in `features/[feature]/`. Shared components in `components/`.

3. **Functional components only.** No class components.

4. **File naming:** kebab-case for files (`challenge-card.tsx`), PascalCase for components (`ChallengeCard`).

---

## Safety & GDPR Checklist (Phase 4)

- [x] No unnecessary data collection — only essential profile info, activity logs, and challenge data
- [x] Privacy policy page planned at `/privacy`
- [x] Cookie consent banner planned (Accept + Reject equally visible) — `cookie-consent.tsx`
- [x] Analytics only loaded after consent — deferred in `providers.tsx`
- [x] localStorage/sessionStorage — used only for functional purposes (theme, UI state), no tracking
- [x] Delete account & data export features planned — `delete-account.tsx`, `data-export.tsx`
- [x] Input validation via Zod at all API boundaries — `validations.ts`
- [x] Authentication via Supabase Auth (established library)
- [x] Rate limiting — Vercel edge middleware for public endpoints
- [x] HTTPS enforced — Vercel default
- [x] No secrets in client code — `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` server-only
- [x] CORS configured — Next.js API routes default to same-origin
- [x] SQL injection protection — Supabase client uses parameterized queries
- [x] XSS protection — React's default escaping + no `dangerouslySetInnerHTML`
- [x] CSRF protection — Server Actions use built-in CSRF tokens in Next.js
