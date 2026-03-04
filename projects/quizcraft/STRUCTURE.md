# QuizCraft — Project Structure

> Phase 5 — Actual implementation directory layout (updated to reflect built code).

---

## Directory Layout

```
quizcraft/app/
├── index.html                         # Entry HTML with PWA meta tags
├── package.json                       # Dependencies and scripts
├── tsconfig.json                      # TypeScript config (references)
├── tsconfig.app.json                  # App TypeScript config (strict)
├── tsconfig.node.json                 # Node TypeScript config
├── vite.config.ts                     # Vite config with React + TailwindCSS
├── eslint.config.js                   # ESLint flat config
├── .env.example                       # Template for required env vars
├── .gitignore
├── public/
│   ├── manifest.json                  # PWA manifest
│   └── robots.txt
├── supabase/
│   ├── migrations/
│   │   ├── 001_profiles.sql           # User profiles table
│   │   ├── 002_decks_questions.sql    # Quiz decks and questions tables
│   │   ├── 003_games.sql             # Games, players, answers tables
│   │   └── 004_rls_policies.sql      # Row Level Security policies
│   └── functions/
│       └── generate-quiz/             # Edge Function for AI quiz generation
└── src/
    ├── App.tsx                        # Router setup with all routes
    ├── main.tsx                       # React entry point (QueryClient, etc.)
    ├── index.css                      # TailwindCSS imports
    ├── vite-env.d.ts                  # Vite type declarations
    │
    ├── types/                         # TypeScript type definitions
    │   ├── database.ts                # Supabase table types (Deck, Question, Game, Profile, etc.)
    │   ├── game.ts                    # Game state types (GamePlayer, GamePhase, GameSettings)
    │   └── quiz.ts                    # Quiz types (GeneratedQuestion, QuestionFormData)
    │
    ├── lib/                           # Shared utilities and configuration
    │   ├── supabase.ts                # Supabase client initialization
    │   ├── constants.ts               # App constants (categories, time limits, etc.)
    │   ├── utils.ts                   # Utility functions (formatScore, timeAgo, calculatePoints, etc.)
    │   ├── schemas.ts                 # Zod validation schemas
    │   └── consent.ts                 # Cookie/GDPR consent utilities
    │
    ├── hooks/                         # Shared custom hooks
    │   ├── useCookieConsent.ts        # Cookie consent state management
    │   └── useSupabase.ts             # Supabase client hook
    │
    ├── components/                    # Shared components
    │   ├── CookieConsent.tsx          # GDPR cookie consent banner
    │   ├── ProtectedRoute.tsx         # Auth-gated route wrapper
    │   ├── layout/
    │   │   ├── Header.tsx             # App header with nav
    │   │   ├── Footer.tsx             # App footer with links
    │   │   └── PageLayout.tsx         # Standard page wrapper (header + footer)
    │   └── ui/                        # Reusable UI primitives
    │       ├── Badge.tsx              # Status/category badges
    │       ├── Button.tsx             # Button with variants and loading state
    │       ├── Card.tsx               # Card container
    │       ├── Input.tsx              # Form input with label
    │       ├── Modal.tsx              # Dialog/modal overlay
    │       ├── ProgressBar.tsx        # Progress indicator
    │       ├── Spinner.tsx            # Loading spinner
    │       ├── Timer.tsx              # Countdown timer display
    │       └── Toast.tsx              # Toast notification
    │
    └── features/                      # Feature-based modules
        ├── auth/
        │   ├── AuthProvider.tsx        # Auth context provider (Supabase Auth)
        │   ├── useAuth.ts             # Auth hook (user, signIn, signOut, signUp)
        │   ├── LandingPage.tsx        # Auth-specific landing (unused, see dashboard)
        │   ├── SignInPage.tsx          # Email/password sign in
        │   └── SignUpPage.tsx          # Email/password sign up
        │
        ├── dashboard/
        │   ├── LandingPage.tsx        # Public landing page (hero, features, CTA)
        │   ├── DashboardPage.tsx      # Authenticated user's quiz deck list
        │   └── DeckCard.tsx           # Quiz deck card component
        │
        ├── quiz/
        │   ├── CreateQuizPage.tsx     # New quiz creation (AI or manual mode)
        │   ├── EditDeckPage.tsx       # Edit existing quiz deck
        │   ├── AIGenerateForm.tsx     # AI topic/count/difficulty form
        │   ├── QuestionEditor.tsx     # Single question add/edit form
        │   ├── QuestionList.tsx       # Sortable list of questions in a deck
        │   ├── useDecks.ts            # TanStack Query hooks for deck CRUD
        │   └── useGenerateQuiz.ts     # Hook for AI question generation
        │
        ├── game/
        │   ├── gameStore.ts           # Zustand store for game state
        │   ├── useGame.ts            # Game management hook (create, join, start, submit)
        │   ├── useGameRealtime.ts    # Supabase Realtime subscription hook
        │   ├── GameSetupPage.tsx     # Game options (time limit, teams, etc.)
        │   ├── GameLobbyPage.tsx     # Waiting room with join code + player list
        │   ├── GamePlayPage.tsx      # Active gameplay (question, timer, answers)
        │   ├── GameResultsPage.tsx   # Post-game rankings and stats
        │   ├── JoinGamePage.tsx      # Join by code or direct link
        │   ├── JoinCode.tsx          # Join code display with copy button
        │   ├── PlayerList.tsx        # Player list in lobby
        │   ├── QuestionDisplay.tsx   # Question with answer options grid
        │   ├── AnswerFeedback.tsx    # Correct/incorrect feedback overlay
        │   ├── Leaderboard.tsx       # Ranked player scores
        │   ├── TimerBar.tsx          # Animated countdown bar
        │   ├── TeamAssignment.tsx    # Team mode player assignment
        │   └── ResultsShare.tsx      # Share results component
        │
        ├── browse/
        │   └── BrowsePage.tsx        # Public quiz discovery (search + filter)
        │
        ├── profile/
        │   ├── ProfilePage.tsx       # User profile, stats, data export, delete
        │   └── SettingsPage.tsx      # Account settings (export, cookies, delete)
        │
        └── privacy/
            └── PrivacyPolicyPage.tsx  # GDPR-compliant privacy policy
```

---

## Architecture Notes

### State Management
- **Zustand** (`gameStore.ts`): Manages real-time game state (players, questions, scores, phase) — needs to be fast and reactive for multiplayer
- **TanStack React Query** (`useDecks.ts`): Server state for quiz decks and questions — handles caching, invalidation, loading states
- **React `useState`**: Local UI state (form inputs, modals, toggles)

### Data Flow
1. **Quiz Creation**: User → AIGenerateForm → Supabase Edge Function → OpenAI → Questions back to client → Save to `decks` + `questions` tables
2. **Game Flow**: Host creates game → Gets join code → Players join via Realtime → Host starts → Questions sync via Realtime → Answers recorded → Results calculated
3. **Realtime**: Supabase Realtime subscriptions on `games`, `game_players`, `game_answers` tables for live multiplayer sync

### Authentication
- Supabase Auth handles all auth (email/password)
- `AuthProvider` wraps the app and provides user context
- `ProtectedRoute` gates authenticated-only routes
- Guest players can join and play games without any account

### GDPR Compliance
- `CookieConsent` component shown on every page
- `consent.ts` manages consent state in localStorage
- Analytics only loaded after explicit consent
- `SettingsPage` provides data export (JSON) and account deletion
- `PrivacyPolicyPage` explains data practices

### Database (Supabase PostgreSQL)
- **profiles**: User display names, stats (games_played, games_won, total_score)
- **decks**: Quiz decks with title, description, category, owner, public flag
- **questions**: Questions with text, 4 options, correct index, linked to deck
- **games**: Game sessions with settings, status, join code, host
- **game_players**: Players in a game (linked to user or guest)
- **game_answers**: Individual answer records for scoring
- **RLS policies**: Row Level Security on all tables for data isolation
