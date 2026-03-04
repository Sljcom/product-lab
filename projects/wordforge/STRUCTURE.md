# WordForge — Project Architecture

**Phase 4 completed:** 2026-02-17

---

## Directory Layout

```
projects/wordforge/app/
├── public/
│   ├── words.json              # English dictionary (~170K words, gzipped ~300KB)
│   └── favicon.ico
├── src/
│   ├── app/
│   │   └── App.tsx             # Root: routes (game, leaderboard, about, privacy, 404)
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Toast.tsx       # Toast notification (valid/invalid word feedback)
│   │   │   ├── ProgressBar.tsx # Timer progress bar
│   │   │   └── Modal.tsx       # For tutorial overlay
│   │   ├── layout/
│   │   │   ├── Header.tsx      # WordForge logo + streak + daily puzzle indicator
│   │   │   └── Footer.tsx      # Privacy link, Ko-fi, About
│   │   └── illustrations/
│   │       ├── Logo.tsx        # SVG wordmark + anvil mark
│   │       ├── EmptyLeaderboard.tsx
│   │       ├── NotFound.tsx    # 404 illustration
│   │       └── GameComplete.tsx # Post-game celebration
│   ├── features/
│   │   ├── game/
│   │   │   ├── ForgeGrid.tsx   # 12-letter tile grid, tap/click interaction
│   │   │   ├── WordBuilder.tsx # Current word being built (selected tiles preview)
│   │   │   ├── GameTimer.tsx   # 90s countdown + progress bar + color shift
│   │   │   ├── ScoreDisplay.tsx# Live score + combo multiplier indicator
│   │   │   ├── UsedWords.tsx   # Scrollable list of submitted valid words
│   │   │   ├── GameShell.tsx   # Orchestrates game state, puzzle generation
│   │   │   └── Tutorial.tsx    # First-time player overlay (3 steps)
│   │   ├── results/
│   │   │   ├── ResultsScreen.tsx # Final score, breakdown, share button
│   │   │   ├── ScoreBreakdown.tsx # Word-by-word score list
│   │   │   └── ShareButton.tsx    # Clipboard copy of results text
│   │   └── leaderboard/
│   │       ├── LeaderboardPage.tsx # Today's / Yesterday's top 100
│   │       ├── LeaderboardRow.tsx
│   │       └── ScoreSubmit.tsx     # Name input + submit to Supabase
│   ├── pages/
│   │   ├── GamePage.tsx        # Main game page (/)
│   │   ├── LeaderboardPage.tsx # /leaderboard
│   │   ├── AboutPage.tsx       # /about
│   │   ├── PrivacyPage.tsx     # /privacy (GDPR required)
│   │   └── NotFoundPage.tsx    # 404
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client (anon key, leaderboard queries)
│   │   ├── dictionary.ts       # Word validation (loads words.json, Set-based O(1) lookup)
│   │   ├── puzzle.ts           # Date-seeded puzzle generation (mulberry32 PRNG)
│   │   ├── scoring.ts          # Score calculation (word length tiers + combo multiplier)
│   │   ├── storage.ts          # localStorage helpers (streak, best score, today's state)
│   │   └── share.ts            # Share text generation (results grid format)
│   ├── hooks/
│   │   ├── useGame.ts          # Core game logic hook (timer, word submission, state)
│   │   ├── useStreak.ts        # Streak tracking from localStorage
│   │   ├── useLeaderboard.ts   # Supabase leaderboard data fetching
│   │   └── useConsent.ts       # Cookie consent state
│   ├── types/
│   │   └── game.ts             # GameState, SubmittedWord, LeaderboardEntry interfaces
│   ├── CookieConsent.tsx       # GDPR consent banner (Accept/Reject)
│   ├── index.css               # Tailwind + CSS variables, font imports
│   └── main.tsx                # App entry point
├── index.html
├── vite.config.ts
├── tailwind.config.ts          # Extended with forge amber colors, DM Sans/Playfair/JetBrains fonts
├── tsconfig.json               # strict: true
└── package.json
```

---

## Key Data Interfaces

```typescript
// src/types/game.ts

interface GameState {
  status: "idle" | "playing" | "complete";
  puzzleDay: number;         // Sequential puzzle number (days since launch)
  forgeLetters: string[];    // Today's 12 letters
  selectedIndices: number[]; // Currently selected tile indices
  currentWord: string;
  submittedWords: SubmittedWord[];
  score: number;
  lastComboMultiplier: number | null;
  timeRemaining: number;     // Seconds (counts down from 90)
}

interface SubmittedWord {
  word: string;
  baseScore: number;
  comboMultiplier: number;
  totalScore: number;
  timestamp: number;
}

interface LeaderboardEntry {
  id: string;
  display_name: string;
  score: number;
  word_count: number;
  puzzle_day: number;
  submitted_at: string;
}
```

---

## Puzzle Generation Details

```typescript
// src/lib/puzzle.ts

// Mulberry32 PRNG — seedable, reproducible
function mulberry32(seed: number): () => number { ... }

// Hash date string to integer seed
function hashString(str: string): number { ... }

// Generate 12 letters for a given date
// Constraints:
// - Always include 3-5 vowels (A, E, I, O, U)
// - Bias toward common letters (E, T, A, O, I, N, S, H, R)
// - Ensure minimum 5 valid 4-letter+ words exist in the letter set
// - Guarantee at least one valid 7+ letter word exists
function generateLetterForge(date: Date, dictionary: Set<string>): string[] { ... }
```

---

## Supabase Schema

```sql
-- In supabase/migrations/001_schema.sql

create table leaderboard (
  id uuid default gen_random_uuid() primary key,
  display_name text not null check (char_length(display_name) between 1 and 20),
  score integer not null check (score > 0),
  word_count integer not null check (word_count >= 0),
  puzzle_day integer not null check (puzzle_day >= 0),
  submitted_at timestamptz default now()
);

-- One submission per name per puzzle day (prevent spam)
create unique index leaderboard_unique_name_day
  on leaderboard (lower(display_name), puzzle_day);

-- Index for fast leaderboard queries
create index leaderboard_day_score_idx
  on leaderboard (puzzle_day, score desc);

-- RLS policies
alter table leaderboard enable row level security;
create policy "Public read" on leaderboard for select using (true);
create policy "Public insert" on leaderboard for insert
  with check (score > 0 and char_length(display_name) between 1 and 20);
```

---

## Phase 4 Gate Assessment

- [x] **MVP delivers clear, tangible value** — Free daily word game with leaderboard, shareable results, streak tracking
- [x] **Revenue model is realistic** — Ad revenue from day 1, Plus subscription adds recurring revenue
- [x] **Defensible angle** — Unique mechanic (build, don't guess), free vs. paywalled competitors
- [x] **MVP scope is achievable** — 1 React SPA, 1 Supabase table, static word dictionary. 2-3 dev sessions.
- [x] **Tech stack is realistic** — React + Vite used in prior projects, well-understood
- [x] **Safety checklist addressed** — Cookie consent, privacy policy, no tracking without consent, minimal data collection

**Phase 4 PASSED ✓**
