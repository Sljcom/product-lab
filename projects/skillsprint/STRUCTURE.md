# Project Structure: SkillSprint

## Directory Layout

```
projects/skillsprint/app/
├── public/
│   ├── favicon.svg
│   ├── manifest.json                    # PWA manifest
│   └── sw.js                            # Service worker (offline support)
│
├── src/
│   ├── main.tsx                         # App entry point
│   ├── App.tsx                          # Root component, router setup
│   ├── index.css                        # TailwindCSS imports + custom properties
│   │
│   ├── components/                      # Shared, reusable components
│   │   ├── ui/                          # Primitive UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── ProgressBar.tsx          # Linear progress bar
│   │   │   ├── ProgressRing.tsx         # Circular progress (XP target)
│   │   │   └── Toast.tsx
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx            # Authenticated shell (bottom nav + main)
│   │   │   ├── BottomNav.tsx            # Mobile bottom navigation bar
│   │   │   ├── MarketingLayout.tsx      # Landing/pricing page layout
│   │   │   └── Header.tsx              # Top bar (desktop)
│   │   ├── CookieConsent.tsx            # GDPR cookie consent banner
│   │   └── XPBadge.tsx                  # Inline XP display
│   │
│   ├── features/                        # Feature modules (co-located)
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx            # Login page
│   │   │   ├── SignupPage.tsx           # Signup page
│   │   │   ├── AuthCallback.tsx         # OAuth callback handler
│   │   │   ├── AuthGuard.tsx            # Protected route wrapper
│   │   │   └── useAuth.ts              # Auth hook (login, logout, session)
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx        # Home: streak, XP, active sprints, continue CTA
│   │   │   ├── StreakCounter.tsx         # Streak flame icon + day count
│   │   │   ├── ActiveSprintCard.tsx     # Sprint in-progress card with progress bar
│   │   │   └── WeeklyChart.tsx          # 7-day session activity chart
│   │   │
│   │   ├── catalog/
│   │   │   ├── CatalogPage.tsx          # Browse all sprints by category
│   │   │   ├── CategoryGrid.tsx         # Category icons grid
│   │   │   ├── SprintCard.tsx           # Sprint card in catalog list
│   │   │   ├── SprintDetailPage.tsx     # Sprint info + start button
│   │   │   └── useSprints.ts           # Sprint catalog queries
│   │   │
│   │   ├── learning/
│   │   │   ├── SessionPage.tsx          # Card-by-card learning session
│   │   │   ├── LearningCard.tsx         # Flashcard (front/back with flip)
│   │   │   ├── QuizCard.tsx             # Quiz card (multiple choice)
│   │   │   ├── SessionComplete.tsx      # Session results (XP earned, streak)
│   │   │   ├── SprintComplete.tsx       # Sprint completion celebration
│   │   │   ├── useSession.ts           # Session construction + progress tracking
│   │   │   └── useSpacedRepetition.ts  # SM-2 algorithm implementation
│   │   │
│   │   ├── progress/
│   │   │   ├── ProgressPage.tsx         # Completed sprints, stats, badges
│   │   │   ├── BadgeGrid.tsx            # Earned badges display
│   │   │   └── useProgress.ts          # Progress data queries
│   │   │
│   │   ├── gamification/
│   │   │   ├── XPSystem.ts             # XP calculation, level thresholds
│   │   │   ├── StreakManager.ts         # Streak logic, freeze handling
│   │   │   └── Celebrations.tsx        # Confetti, level-up, badge animations
│   │   │
│   │   └── settings/
│   │       ├── SettingsPage.tsx          # Account settings tabs
│   │       ├── ProfileSettings.tsx      # Name, email
│   │       ├── PrivacySettings.tsx      # Cookie prefs, data handling
│   │       ├── SubscriptionManager.tsx  # Pro plan, billing
│   │       ├── DataExport.tsx           # Export progress as JSON
│   │       └── DeleteAccount.tsx        # Account deletion flow
│   │
│   ├── pages/                           # Static/marketing pages
│   │   ├── LandingPage.tsx              # Public landing page
│   │   ├── PricingPage.tsx              # Plan comparison
│   │   ├── PrivacyPolicy.tsx            # GDPR privacy policy
│   │   └── TermsOfService.tsx           # Legal terms
│   │
│   ├── lib/                             # Utilities and services
│   │   ├── supabase.ts                  # Supabase client init
│   │   ├── constants.ts                 # App-wide constants (routes, categories)
│   │   ├── consent.ts                   # Cookie consent state management
│   │   ├── toast.ts                     # Toast notification utility (separated for react-refresh)
│   │   ├── validation.ts               # Zod schemas
│   │   └── utils.ts                     # Date formatting, XP calculations
│   │
│   ├── stores/                          # Zustand global stores
│   │   ├── authStore.ts                 # User auth state
│   │   └── appStore.ts                  # Active sprints, streak, XP, UI state
│   │
│   ├── providers/
│   │   ├── AuthProvider.tsx             # Auth state initialization
│   │   └── QueryProvider.tsx            # TanStack Query client
│   │
│   └── types/                           # Shared type definitions
│       ├── sprint.ts                    # Sprint, SprintCard, SprintCategory
│       ├── progress.ts                  # CardProgress, UserSprint, Session
│       ├── user.ts                      # UserProfile, SubscriptionTier
│       └── gamification.ts             # XPEvent, Badge, StreakData
│
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql       # All tables, RLS, triggers
│       └── 002_seed_sprints.sql         # 6 seed sprints (one per category)
│
├── .env.example                         # Template for env vars
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vite-env.d.ts                        # PWA service worker types
```

## Key Architectural Patterns

### 1. Feature-Based Organization
Each feature module (auth, dashboard, catalog, learning, progress, gamification, settings) contains:
- Page components
- Feature-specific components
- Custom hooks
- Business logic

### 2. Mobile-First Navigation
- **Mobile:** Bottom navigation bar (Dashboard, Catalog, Learn, Progress, Settings)
- **Desktop:** Header with navigation links + sidebar for active sprint context
- **Transition:** `md:` breakpoint switches from bottom nav to header nav

### 3. Data Flow
```
UI Component → Custom Hook → TanStack Query → Supabase
                    ↑
              Zustand Store (for streak, XP, active sprint context)
```

### 4. Learning Session Flow
```
User taps "Continue" on Dashboard
  → useSession hook builds today's card queue
    → Fetch due review cards (spaced repetition)
    → Add new cards to fill session (8-10 total)
    → Interleave quiz cards
  → SessionPage renders cards one at a time
  → User swipes/taps through cards
    → LearningCard: "Got it" / "Need more practice"
    → QuizCard: select answer → correct/incorrect feedback
  → Session complete
    → Update card_progress (spaced repetition intervals)
    → Add XP to user profile
    → Update streak counter
    → Show SessionComplete screen
```

### 5. Gamification System
```
XP Sources:
  - Learning card viewed: 5 XP
  - Quiz correct: 10 XP
  - Quiz incorrect: 2 XP (participation)
  - Session completed: 20 XP bonus
  - Sprint completed: 100 XP bonus

Levels:
  - Level 1: 0 XP
  - Level 2: 100 XP
  - Level 5: 500 XP
  - Level 10: 2,000 XP
  - Level 20: 8,000 XP
  - Level 50: 50,000 XP

Streaks:
  - Tracked by calendar date (UTC)
  - Session must be completed (not just opened)
  - Streak freeze: 1 free per week (Pro), consumes automatically
  - No punishment for breaking streak — counter resets quietly
```

## Database Schema Overview

### profiles
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Supabase auth user ID |
| display_name | text | User's display name |
| total_xp | int | Cumulative XP earned |
| level | int | Current level (computed from XP) |
| current_streak | int | Days in a row with a session |
| longest_streak | int | All-time longest streak |
| last_session_date | date | Date of last completed session |
| streak_freezes | int | Available streak freezes |
| subscription_tier | text | 'free' / 'pro' |
| stripe_customer_id | text | Stripe reference |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### sprints
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Sprint ID |
| title | text | Sprint name |
| description | text | What you'll learn |
| category | text | Category key |
| difficulty | text | 'beginner' / 'intermediate' / 'advanced' |
| estimated_weeks | int | Duration estimate |
| cards | jsonb | Array of SprintCard objects |
| rating_avg | numeric | Average user rating |
| rating_count | int | Number of ratings |
| is_published | boolean | Visible in catalog |
| created_at | timestamptz | |

### user_sprints
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| user_id | uuid (FK) | |
| sprint_id | uuid (FK) | |
| status | text | 'active' / 'completed' / 'abandoned' |
| started_at | timestamptz | When user started |
| completed_at | timestamptz | When user finished |
| cards_completed | int | Number of cards seen |
| cards_total | int | Total cards in sprint |

### card_progress
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| user_id | uuid (FK) | |
| sprint_id | uuid (FK) | |
| card_id | text | Card ID within sprint JSON |
| ease_factor | numeric | SM-2 ease factor (1.3-2.5) |
| interval_days | int | Days until next review |
| repetitions | int | Successful review count |
| next_review | date | Next review date |
| is_mastered | boolean | Graduated from reviews |
| last_reviewed | timestamptz | |

### sessions
| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | |
| user_id | uuid (FK) | |
| sprint_id | uuid (FK) | |
| cards_reviewed | int | Cards in this session |
| xp_earned | int | XP from this session |
| completed_at | timestamptz | |
