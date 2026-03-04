# Project Structure: LoopNote

## Directory Layout

```
projects/loop-note/app/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── index.html
├── .env.example
├── .env
├── .gitignore
├── supabase/
│   └── migrations/
│       ├── 001_init.sql       (profiles, journal_entries)
│       ├── 002_rls.sql        (RLS policies)
│       └── 003_stripe.sql     (subscriptions)
└── src/
    ├── main.tsx               (fonts imported here)
    ├── App.tsx                (Router + QueryClient)
    ├── index.css              (Tailwind @theme + global vars)
    │
    ├── lib/
    │   ├── supabase.ts        (client + DEMO_MODE)
    │   └── consent.ts         (cookie consent utils)
    │
    ├── types/
    │   ├── entry.ts           (JournalEntry interface)
    │   └── profile.ts         (Profile, Subscription)
    │
    ├── stores/
    │   ├── useAuthStore.ts    (session, profile, isPro)
    │   └── useRecordingStore.ts (recording state, transcript)
    │
    ├── hooks/
    │   ├── useEntries.ts      (CRUD for journal entries)
    │   ├── useMoodData.ts     (mood calendar + chart data)
    │   └── useSpeechRecognition.ts (Web Speech API wrapper)
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── MoodPicker.tsx     (1-5 colored circles)
    │   │   ├── MoodCalendar.tsx   (monthly grid)
    │   │   ├── MoodChart.tsx      (Pro: line graph)
    │   │   ├── Skeleton.tsx
    │   │   └── Toast.tsx
    │   │
    │   ├── layout/
    │   │   ├── NavBar.tsx
    │   │   └── AppLayout.tsx
    │   │
    │   ├── journal/
    │   │   ├── RecordButton.tsx   (mic button with pulse animation)
    │   │   ├── TranscriptArea.tsx (live text as speech is recognized)
    │   │   ├── EntryCard.tsx      (list item: date, mood, excerpt)
    │   │   ├── EntryList.tsx
    │   │   └── EntryDetail.tsx
    │   │
    │   ├── illustrations/
    │   │   ├── LoopNoteLogo.tsx
    │   │   ├── HeroIllustration.tsx
    │   │   ├── EmptyJournal.tsx
    │   │   └── NotFound.tsx
    │   │
    │   ├── auth/
    │   │   └── ProtectedRoute.tsx
    │   │
    │   └── gdpr/
    │       └── CookieConsent.tsx
    │
    └── pages/
        ├── LandingPage.tsx    (/)
        ├── JournalPage.tsx    (/journal — record + entry list)
        ├── InsightsPage.tsx   (/insights — mood calendar + charts)
        ├── UpgradePage.tsx    (/upgrade)
        ├── SettingsPage.tsx   (/settings — export, delete account)
        ├── PrivacyPage.tsx    (/privacy)
        └── NotFoundPage.tsx
```

## Key Architectural Decisions

1. **Web Speech API wrapper** — `useSpeechRecognition.ts` abstracts browser API differences, handles errors gracefully, falls back gracefully when not supported
2. **No audio stored** — only transcripts (text) are stored in Supabase; Web Speech processes audio locally
3. **Mood visualization** — free tier shows 30-day calendar (simple, no library needed); Pro shows TanStack Charts or Recharts line graph
4. **DEMO_MODE** — mock entries with varied moods and dates so the mood calendar looks populated
