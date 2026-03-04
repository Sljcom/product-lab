# TypeRace.club — Project Architecture & Directory Layout

> Phase 4 Output | Date: 2026-02-17

---

## Top-Level Structure

```
projects/typerace-club/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md          (this file)
├── REVIEW.md             (Phase 6)
└── app/                  (application code — created in Phase 5)
```

---

## Application Directory: `app/`

```
app/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .env.example
├── .gitignore
│
├── public/
│   ├── favicon.ico            (TR lettermark)
│   ├── favicon.svg
│   └── og-image.png           (default OG social card)
│
└── src/
    ├── main.tsx               (app entry point, QueryClient setup)
    ├── App.tsx                (router, top-level providers)
    ├── vite-env.d.ts
    │
    ├── lib/                   (utilities, clients, config)
    │   ├── supabase.ts        (Supabase client singleton)
    │   ├── stripe.ts          (Stripe.js loader)
    │   ├── queryClient.ts     (TanStack Query client config)
    │   ├── constants.ts       (app-wide constants: text lengths, lobby size, etc.)
    │   └── utils.ts           (shared utils: formatWPM, formatAccuracy, etc.)
    │
    ├── types/                 (global TypeScript interfaces)
    │   ├── database.types.ts  (auto-generated from Supabase schema)
    │   ├── race.types.ts      (Race, RacerProgress, RaceResult, etc.)
    │   ├── user.types.ts      (UserProfile, UserStats, etc.)
    │   ├── club.types.ts      (Club, ClubMember, ClubLeaderboard, etc.)
    │   └── text.types.ts      (DailyText, TextCategory, etc.)
    │
    ├── store/                 (Zustand global state)
    │   ├── auth.store.ts      (current user, session, sign in/out actions)
    │   └── race.store.ts      (active race state: progress, current char, WPM)
    │
    ├── hooks/                 (shared React hooks)
    │   ├── useAuth.ts         (auth state from Zustand + Supabase session)
    │   ├── useRace.ts         (race logic: typing engine, WPM calc, validation)
    │   ├── useRealtime.ts     (Supabase Realtime channel subscription)
    │   ├── useLeaderboard.ts  (TanStack Query for daily/weekly/all-time boards)
    │   ├── useClub.ts         (TanStack Query for club data)
    │   └── useProfile.ts      (TanStack Query for user profile + stats)
    │
    ├── components/            (shared/reusable UI components)
    │   ├── ui/                (primitive components)
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Input.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Skeleton.tsx
    │   │   ├── ProgressBar.tsx
    │   │   └── Tooltip.tsx
    │   │
    │   ├── layout/
    │   │   ├── AppLayout.tsx      (nav + main content area)
    │   │   ├── Navbar.tsx         (top nav: logo, links, auth state)
    │   │   └── MobileNav.tsx      (bottom tab bar for mobile)
    │   │
    │   ├── illustrations/         (custom SVG illustration components)
    │   │   ├── EmptyClub.tsx
    │   │   ├── EmptyRaces.tsx
    │   │   ├── ResultCardBg.tsx
    │   │   ├── WelcomeKeyboard.tsx
    │   │   └── ErrorKeyboard.tsx
    │   │
    │   ├── Logo.tsx               (TypeRace.club wordmark SVG)
    │   ├── CookieConsent.tsx      (GDPR cookie banner)
    │   ├── ShareCard.tsx          (result share card generator)
    │   └── StreakBadge.tsx        (streak count pill display)
    │
    ├── features/                  (feature-specific components, co-located)
    │   │
    │   ├── race/                  (typing engine + race UI)
    │   │   ├── RaceText.tsx       (character-by-character text display)
    │   │   ├── RaceInput.tsx      (hidden input that captures keystrokes)
    │   │   ├── RaceStats.tsx      (live WPM + accuracy during race)
    │   │   ├── RaceProgress.tsx   (your progress bar)
    │   │   ├── RacerLanes.tsx     (all racers' progress bars, multiplayer)
    │   │   ├── RaceTimer.tsx      (elapsed time display)
    │   │   ├── RaceResult.tsx     (final WPM, rank, share button)
    │   │   ├── CountdownOverlay.tsx (3-2-1 overlay before race starts)
    │   │   └── BotRacer.ts        (bot logic: speed profiles, progress simulation)
    │   │
    │   ├── daily/                 (daily challenge specific)
    │   │   ├── DailyTextPreview.tsx  (blurred preview on homepage)
    │   │   ├── DailyLeaderboard.tsx  (today's global rankings)
    │   │   └── DailyStreak.tsx       (streak display + milestone alerts)
    │   │
    │   ├── multiplayer/           (lobby + matchmaking)
    │   │   ├── MatchmakingLobby.tsx  (waiting room, racer count, countdown)
    │   │   ├── PrivateLobby.tsx      (invite link + waiting room)
    │   │   └── LobbyCard.tsx         (single racer in lobby view)
    │   │
    │   ├── clubs/                 (club management)
    │   │   ├── ClubCard.tsx           (club summary card)
    │   │   ├── ClubLeaderboard.tsx    (weekly ranking table)
    │   │   ├── CreateClubForm.tsx     (create club modal form)
    │   │   ├── JoinClubForm.tsx       (join by code form)
    │   │   └── MemberRow.tsx          (club member leaderboard row)
    │   │
    │   ├── leaderboard/
    │   │   ├── LeaderboardTable.tsx   (global leaderboard table)
    │   │   ├── LeaderboardRow.tsx     (single row with rank, user, WPM)
    │   │   └── LeaderboardFilters.tsx (daily/weekly/all-time tabs)
    │   │
    │   ├── auth/
    │   │   ├── SignUpForm.tsx
    │   │   ├── SignInForm.tsx
    │   │   └── AuthGuard.tsx          (redirect unauthenticated users)
    │   │
    │   └── profile/
    │       ├── ProfileHeader.tsx      (avatar, username, stats overview)
    │       ├── StatsGrid.tsx          (WPM, accuracy, races, streak)
    │       ├── RecentRaces.tsx        (last 10 races list)
    │       └── WpmChart.tsx           (Pro: WPM trend chart)
    │
    └── pages/                         (route-level page components)
        ├── HomePage.tsx               (landing + daily preview)
        ├── DailyRacePage.tsx          (the daily challenge race)
        ├── MultiplayerPage.tsx        (matchmaking + lobby)
        ├── ProfilePage.tsx            (user profile + stats)
        ├── ClubHubPage.tsx            (my clubs + discovery)
        ├── ClubPage.tsx               (single club detail)
        ├── LeaderboardPage.tsx        (global leaderboard)
        ├── UpgradePage.tsx            (Pro subscription)
        ├── PrivacyPage.tsx            (GDPR privacy policy)
        ├── SignUpPage.tsx
        ├── SignInPage.tsx
        └── NotFoundPage.tsx           (404 with ErrorKeyboard illustration)
```

---

## Database Schema (Supabase PostgreSQL)

```sql
-- Users (extends Supabase auth.users)
CREATE TABLE profiles (
  id          UUID REFERENCES auth.users(id) PRIMARY KEY,
  username    TEXT UNIQUE NOT NULL,
  wpm_best    INTEGER DEFAULT 0,
  wpm_avg     INTEGER DEFAULT 0,
  races_count INTEGER DEFAULT 0,
  streak      INTEGER DEFAULT 0,
  streak_last_date DATE,
  is_pro      BOOLEAN DEFAULT FALSE,
  pro_until   TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Daily texts (one per day)
CREATE TABLE daily_texts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text        TEXT NOT NULL,
  title       TEXT NOT NULL,
  author      TEXT,
  category    TEXT NOT NULL,  -- 'literature', 'movie', 'philosophy', 'general'
  race_date   DATE UNIQUE NOT NULL,
  char_count  INTEGER GENERATED ALWAYS AS (length(text)) STORED,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Races (each completed race)
CREATE TABLE races (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  text_id     UUID REFERENCES daily_texts(id),
  wpm         INTEGER NOT NULL,
  accuracy    NUMERIC(5,2) NOT NULL,
  duration_ms INTEGER NOT NULL,
  race_type   TEXT NOT NULL,  -- 'daily', 'multiplayer', 'private'
  rank        INTEGER,        -- final rank in multiplayer
  completed   BOOLEAN DEFAULT TRUE,
  raced_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Clubs
CREATE TABLE clubs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  description  TEXT,
  invite_code  TEXT UNIQUE NOT NULL,
  owner_id     UUID REFERENCES profiles(id),
  member_count INTEGER DEFAULT 1,
  is_pro       BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Club memberships
CREATE TABLE club_members (
  club_id     UUID REFERENCES clubs(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at   TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (club_id, user_id)
);

-- Daily leaderboard (materialized, updated in real-time as races finish)
CREATE TABLE daily_leaderboard (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  race_date   DATE NOT NULL,
  user_id     UUID REFERENCES profiles(id),
  wpm         INTEGER NOT NULL,
  accuracy    NUMERIC(5,2),
  rank        INTEGER,
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (race_date, user_id)
);
```

---

## Supabase Realtime Channels

| Channel | Purpose | Payload |
|---------|---------|---------|
| `race:{raceId}` | Live race progress for multiplayer | `{ userId, progress, wpm, accuracy }` |
| `lobby:{lobbyId}` | Lobby fill — users joining | `{ userId, username, joinedAt }` |
| `daily:leaderboard` | Daily leaderboard updates | `{ userId, wpm, rank }` |

---

## Key Data Flows

### 1. Daily Race Flow
```
User visits /race/daily
→ Fetch today's daily_text (TanStack Query)
→ User types → useRace hook validates each character
→ On completion: POST to /api/races (Supabase Edge Function)
  → Upsert daily_leaderboard row
  → Update profiles.streak, wpm_best, races_count
  → Broadcast leaderboard update via Realtime
→ Show result + share card
```

### 2. Multiplayer Race Flow
```
User clicks "Find a Race"
→ Join lobby (Supabase Realtime channel subscribe)
→ Lobby fills (max 8) or countdown expires (30s)
→ Bots fill empty slots
→ Race start broadcast
→ Each racer publishes progress every 500ms
→ On finish: server records race result
→ All racers see final standings
```

### 3. Club Weekly Leaderboard
```
Calculated via PostgreSQL view:
  SUM of best daily WPM per member per week
  Resets every Monday at midnight UTC
Served via TanStack Query (5-min stale time)
```

---

## Routing Structure

```
/                    → HomePage
/race/daily          → DailyRacePage
/race/multiplayer    → MultiplayerPage (matchmaking)
/race/:id            → MultiplayerPage (private lobby)
/leaderboard         → LeaderboardPage
/clubs               → ClubHubPage
/clubs/:id           → ClubPage
/profile             → ProfilePage (own profile)
/profile/:username   → ProfilePage (public profile)
/upgrade             → UpgradePage
/privacy             → PrivacyPage
/signup              → SignUpPage
/signin              → SignInPage
*                    → NotFoundPage
```

---

## State Management Strategy

| State Type | Tool | Examples |
|-----------|------|---------|
| Auth/session | Zustand (auth.store) | currentUser, isAuthenticated, signOut() |
| Active race | Zustand (race.store) | typedText, currentIndex, wpm, accuracy, status |
| Server data | TanStack Query | Leaderboard, profile, clubs, daily text |
| Component state | useState | Modal open/close, form inputs |
| Realtime | Supabase Realtime | Race progress, lobby joins |

---

## Stripe Integration

```
Pro subscription:    $4/month or $36/year
  → Stripe Price ID stored as env variable
  → Checkout session created via Supabase Edge Function
  → Webhook updates profiles.is_pro + pro_until on success

Club Pro:            $9/month
  → Separate Price ID
  → Updates clubs.is_pro on webhook
```

---

## Environment Variables

```bash
# .env.example (commit this, not .env)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_APP_URL=http://localhost:5173
```

---

## Phase 4 Gate Check

- [x] **MVP delivers clear tangible value:** Daily race + multiplayer + clubs covers the full core loop
- [x] **Revenue model realistic:** Ad display (immediate) + $4/mo Pro (analytics, themes, Dev Mode)
- [x] **Defensible angle:** Daily themed text + club system — no competitor has both
- [x] **MVP scope achievable:** Must Haves are well-defined; Should Haves deferred to v1.1
- [x] **Tech stack realistic:** React + Supabase is proven; Realtime is exactly what Supabase Broadcast is for
- [x] **Safety checklist addressed:**
  - [x] Cookie consent banner planned (CookieConsent.tsx)
  - [x] Privacy policy page planned (/privacy → PrivacyPage.tsx)
  - [x] Guest mode — minimal data collection (no account required for daily race)
  - [x] Auth via Supabase (established library)
  - [x] RLS on all tables
  - [x] No secrets in client bundle
  - [x] Input validation with Zod
  - [x] HTTPS via Vercel

**ALL GATES PASS → Ready for Selection Gate comparison, then Phase 5: Development**
