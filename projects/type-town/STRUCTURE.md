# Project Structure: TypeTown

## Directory Layout (Actual Implementation)

```
projects/type-town/
├── README.md
├── MARKET-ANALYSIS.md
├── MONETIZATION.md
├── PERSONAS.md
├── FEATURES.md
├── USER-FLOW.md
├── DESIGN.md
├── TECH-STACK.md
├── STRUCTURE.md
├── REVIEW.md              (Phase 6)
│
└── app/
    ├── index.html
    ├── package.json
    ├── vite.config.ts           (Vite + React + Tailwind CSS plugin + @ alias)
    ├── tsconfig.json
    ├── tsconfig.app.json        (strict: true, noUncheckedIndexedAccess, @ paths)
    ├── .env.example
    ├── .env                     (generated, not committed)
    ├── .gitignore
    │
    ├── public/
    │   └── favicon.svg          (TT monogram — custom SVG)
    │
    └── src/
        ├── main.tsx             (entry point — font imports, React root)
        ├── index.css            (Tailwind @theme with all TypeTown design tokens)
        ├── App.tsx              (BrowserRouter + all routes + NavBar + Footer + CookieConsent)
        │
        ├── lib/
        │   ├── supabase.ts      (Supabase client singleton)
        │   ├── utils.ts         (cn(), formatWpm(), formatAccuracy(), generateGuestName(), etc.)
        │   ├── consent.ts       (GDPR cookie consent state management)
        │   └── texts.ts         (20+ curated text passages — books, code, quotes + getRandomPassage, getDailyPassage)
        │
        ├── types/
        │   ├── race.ts          (RaceRoom, RaceParticipant, RaceResult, RaceStatus, RaceProgress)
        │   ├── user.ts          (Profile, UserStats, RecentRace, WpmDataPoint, SubscriptionTier)
        │   └── text.ts          (TextPassage, TextCategory, TextDifficulty)
        │
        ├── hooks/
        │   ├── useTyping.ts     (typing engine: WPM calc, error detection, progress, keyboard events)
        │   └── useLocalRace.ts  (local race with bot opponents — countdown, progress sim, results)
        │
        ├── store/
        │   └── raceStore.ts     (Zustand: race state, participant progress, typing state)
        │
        ├── components/
        │   ├── layout/
        │   │   ├── NavBar.tsx           (logo, nav links, auth buttons, Pro badge)
        │   │   └── Footer.tsx           (links: Privacy, GitHub)
        │   │
        │   ├── ui/
        │   │   ├── Button.tsx           (primary | secondary | ghost | danger, sizes, loading state)
        │   │   ├── Input.tsx            (styled input with label and error state)
        │   │   ├── Card.tsx             (dark surface card with optional hover)
        │   │   ├── Badge.tsx            (default | pro | rank | difficulty)
        │   │   ├── Skeleton.tsx         (animated loading skeleton)
        │   │   ├── Modal.tsx            (framer-motion animated modal with backdrop)
        │   │   └── CookieConsent.tsx    (GDPR banner — Accept/Reject equally visible)
        │   │
        │   ├── icons/
        │   │   └── TypeTownLogo.tsx     (TT monogram SVG + wordmark — inline React SVG)
        │   │
        │   └── illustrations/
        │       ├── RaceFinishIllustration.tsx   (trophy SVG for winner)
        │       ├── EmptyRoomIllustration.tsx    (desk + keyboard + blinking cursor SVG)
        │       ├── DailyChallengeBadge.tsx      (flame/streak circular badge SVG)
        │       ├── SpeedCardBackground.tsx      (grid pattern + glow SVG for speed cards)
        │       └── NotFoundIllustration.tsx     (keyboard with missing key SVG for 404)
        │
        ├── features/
        │   ├── auth/
        │   │   ├── LoginPage.tsx        (email/password + Google OAuth login)
        │   │   └── SignupPage.tsx       (create account with username)
        │   │
        │   ├── race/
        │   │   ├── RaceLobby.tsx        (mode picker: Quick Race / Daily + category + difficulty)
        │   │   ├── RaceTrack.tsx        (active race orchestrator: typing + progress + results)
        │   │   ├── RaceText.tsx         (character-by-character colored text with cursor)
        │   │   ├── ProgressBars.tsx     (framer-motion animated player progress bars)
        │   │   ├── RaceCountdown.tsx    (3-2-1-GO animated overlay)
        │   │   └── RaceResults.tsx      (finish screen: WPM, accuracy, rank, race results)
        │   │
        │   ├── daily/
        │   │   └── DailyChallengePage.tsx (today's text + daily leaderboard)
        │   │
        │   ├── dashboard/
        │   │   └── DashboardPage.tsx    (user home: stats grid, WPM trend, recent races)
        │   │
        │   ├── leaderboard/
        │   │   └── LeaderboardPage.tsx  (global top 10 WPM leaderboard)
        │   │
        │   ├── settings/
        │   │   └── SettingsPage.tsx     (account settings, data export, delete account)
        │   │
        │   └── upgrade/
        │       └── UpgradePage.tsx      (Pro pricing: Free vs Pro comparison)
        │
        └── pages/
            ├── LandingPage.tsx          (hero + features + how it works + daily CTA)
            ├── RacePage.tsx             (orchestrator: lobby → race → results)
            ├── PrivacyPage.tsx          (full GDPR privacy policy)
            └── NotFoundPage.tsx         (404 with custom keyboard illustration)
```

## Key Architecture Decisions

### Client-side Race Engine (No Server Required)
- The typing engine runs entirely in the browser via the `useTyping` hook
- Bot opponents are simulated client-side via `useLocalRace` with realistic WPM variance
- This means the app is fully functional without any backend — perfect for demo/local dev
- Real multiplayer uses Supabase Realtime Broadcast channels (when Supabase is connected)

### Design Token System
- All colors, fonts, and shadows defined as CSS custom properties in `@theme` (index.css)
- Tailwind utility classes reference these tokens (e.g., `bg-brand-surface`, `text-brand-accent`)
- Player colors defined as `--color-player-1` through `--color-player-8`

### Text Library (Static Data)
- 20+ curated passages in `lib/texts.ts` covering books, code, and quotes
- Deterministic daily text selection using date-based hash (same text globally per day)
- In production, these would be stored in Supabase `text_passages` table with more content

### Fonts (Local, Not CDN)
- Inter (body), Space Grotesk (headings), JetBrains Mono (race text)
- All served via `@fontsource` packages — no external requests
- Configured in Tailwind via `--font-sans`, `--font-heading`, `--font-mono`
