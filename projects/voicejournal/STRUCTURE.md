# Project Structure: VoiceJournal

> Phase 4 — 2026-02-16

---

## Directory Layout

```
projects/voicejournal/app/
├── public/
│   ├── favicon.ico
│   ├── manifest.json              # PWA manifest
│   ├── icons/                     # PWA icons (192x192, 512x512)
│   └── sw.js                      # Service worker (via vite-plugin-pwa)
│
├── src/
│   ├── main.tsx                   # React entry point
│   ├── App.tsx                    # Root component, router setup
│   ├── vite-env.d.ts              # Vite type declarations
│   │
│   ├── components/                # Shared/reusable components
│   │   ├── ui/                    # Generic UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── Input.tsx
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx      # Auth'd app shell (bottom nav, header)
│   │   │   ├── BottomNav.tsx      # 4-tab bottom navigation
│   │   │   └── PublicLayout.tsx   # Public pages shell (landing, auth)
│   │   ├── CookieConsent.tsx      # GDPR cookie consent banner
│   │   ├── UpgradeBanner.tsx      # Premium upgrade CTA
│   │   └── MoodBadge.tsx          # Mood color tag component
│   │
│   ├── features/                  # Feature-based modules (co-located)
│   │   ├── auth/
│   │   │   ├── SignUpPage.tsx
│   │   │   ├── SignInPage.tsx
│   │   │   ├── AuthCallback.tsx   # OAuth callback handler
│   │   │   └── useAuth.ts         # Auth hook (wraps Supabase auth)
│   │   │
│   │   ├── onboarding/
│   │   │   └── OnboardingPage.tsx # First-time user welcome
│   │   │
│   │   ├── recording/
│   │   │   ├── RecordPage.tsx     # Main recording screen
│   │   │   ├── RecordButton.tsx   # Animated record/stop button
│   │   │   ├── Waveform.tsx       # Audio waveform visualization
│   │   │   ├── ProcessingView.tsx # Transcription loading state
│   │   │   ├── useRecorder.ts     # MediaRecorder hook
│   │   │   └── useTranscription.ts # Whisper transcription hook
│   │   │
│   │   ├── entries/
│   │   │   ├── JournalPage.tsx    # Entry list (default home)
│   │   │   ├── EntryCard.tsx      # Entry preview card in list
│   │   │   ├── EntryView.tsx      # Full entry view with mood
│   │   │   ├── EntryEditor.tsx    # Edit transcription/tags
│   │   │   ├── useEntries.ts      # TanStack Query hooks for entries
│   │   │   └── useSearch.ts       # Entry search hook
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx  # Mood dashboard
│   │   │   ├── WeekChart.tsx      # 7-day mood bar chart
│   │   │   ├── MonthCalendar.tsx  # Monthly mood calendar (premium)
│   │   │   ├── InsightsPanel.tsx  # AI weekly insights (premium)
│   │   │   └── useMoodData.ts    # Dashboard data hooks
│   │   │
│   │   ├── settings/
│   │   │   ├── SettingsPage.tsx   # Settings hub
│   │   │   ├── AccountSection.tsx # Profile, password, subscription
│   │   │   ├── PrivacySection.tsx # Data export, delete account, consent
│   │   │   └── PreferencesSection.tsx # Reminders, theme
│   │   │
│   │   └── upgrade/
│   │       ├── UpgradePage.tsx    # Full upgrade/pricing page
│   │       └── useSubscription.ts # Stripe subscription hook
│   │
│   ├── lib/                       # Shared utilities and clients
│   │   ├── supabase.ts            # Supabase client initialization
│   │   ├── stripe.ts              # Stripe client initialization
│   │   ├── consent.ts             # Cookie consent logic
│   │   ├── mood.ts                # Mood types, colors, utilities
│   │   ├── format.ts              # Date/text formatting helpers
│   │   └── constants.ts           # App-wide constants (limits, etc.)
│   │
│   ├── stores/                    # Zustand stores
│   │   ├── authStore.ts           # Auth state (user, session)
│   │   └── recordingStore.ts      # Recording state (isRecording, audio data)
│   │
│   ├── types/                     # Shared TypeScript types
│   │   ├── entry.ts               # Entry, Mood, Tag types
│   │   ├── user.ts                # User, Profile, Subscription types
│   │   └── database.ts            # Supabase generated types
│   │
│   ├── schemas/                   # Zod validation schemas
│   │   ├── auth.ts                # Sign up/in form schemas
│   │   ├── entry.ts               # Entry create/update schemas
│   │   └── settings.ts            # Settings form schemas
│   │
│   ├── pages/                     # Public (non-auth) pages
│   │   ├── LandingPage.tsx        # Marketing landing page
│   │   ├── PrivacyPage.tsx        # Privacy policy
│   │   └── TermsPage.tsx          # Terms of service
│   │
│   └── styles/
│       └── index.css              # TailwindCSS base imports + global styles
│
├── supabase/
│   ├── migrations/                # Database migration SQL files
│   │   └── 001_initial.sql        # Initial schema
│   └── functions/                 # Supabase Edge Functions
│       ├── transcribe/
│       │   └── index.ts           # Whisper API transcription
│       ├── analyze-mood/
│       │   └── index.ts           # GPT-4o-mini mood analysis + formatting
│       └── stripe-webhook/
│           └── index.ts           # Stripe subscription webhook handler
│
├── index.html                     # HTML entry point
├── vite.config.ts                 # Vite configuration
├── tailwind.config.ts             # TailwindCSS configuration
├── tsconfig.json                  # TypeScript configuration (strict: true)
├── package.json
├── .env.example                   # Environment variable template
├── .gitignore
└── README.md                      # Setup instructions (symlink or copy of parent)
```

---

## Routing Map

| Path | Component | Auth Required | Notes |
|------|-----------|--------------|-------|
| `/` | LandingPage | No | Marketing page, redirects to /journal if logged in |
| `/signup` | SignUpPage | No | Email + Google OAuth |
| `/signin` | SignInPage | No | Email + Google OAuth |
| `/auth/callback` | AuthCallback | No | OAuth redirect handler |
| `/onboarding` | OnboardingPage | Yes | First visit only |
| `/record` | RecordPage | Yes | Voice recording + transcription |
| `/journal` | JournalPage | Yes | Entry list (default authenticated home) |
| `/journal/:id` | EntryView | Yes | Single entry view |
| `/journal/:id/edit` | EntryEditor | Yes | Edit entry |
| `/dashboard` | DashboardPage | Yes | Mood charts + insights |
| `/settings` | SettingsPage | Yes | Account, privacy, preferences |
| `/upgrade` | UpgradePage | Yes | Premium comparison + Stripe checkout |
| `/privacy` | PrivacyPage | No | Privacy policy |
| `/terms` | TermsPage | No | Terms of service |

---

## Data Flow

### Recording Flow
```
User taps Record
    → useRecorder.ts (MediaRecorder API) captures audio
    → User taps Stop
    → Audio blob created
    → [Free tier] → Whisper WASM in-browser → text
    → [Premium] → Upload to Supabase Edge Function → Whisper API → text
    → Text → analyze-mood Edge Function → formatted entry + mood
    → Save entry to Supabase `entries` table
    → Update mood_daily aggregate
    → Redirect to EntryView
```

### Dashboard Flow
```
DashboardPage mounts
    → useMoodData.ts fetches from Supabase
    → mood_daily table → weekly data
    → entries table → monthly data (premium)
    → weekly_insights table → AI insights (premium)
    → Render charts via Recharts
```

---

## Key Architecture Decisions

1. **Feature-based folder structure:** Components, hooks, and logic are co-located by feature (recording, entries, dashboard) rather than by type (components, hooks, utils). Shared items live in `components/`, `lib/`, `types/`.

2. **Edge Functions for AI:** Whisper API and GPT-4o-mini calls go through Supabase Edge Functions, not client-side. This keeps API keys server-side and allows rate limiting.

3. **Local-first transcription:** Free tier uses Whisper WASM running in the browser. This is a key differentiator (privacy + cost) even though it's slower (~30s for 1min audio).

4. **Pre-computed mood aggregates:** The `mood_daily` table pre-computes daily mood summaries when entries are created. This makes dashboard queries fast (no scanning all entries).

5. **Zustand for recording state only:** Most state is server state (entries, profile) managed by TanStack Query. Zustand is only for transient client state that doesn't persist (recording progress, audio playback).

6. **No audio storage by default:** Audio files are discarded after transcription to minimize storage costs and privacy exposure. Premium users can opt to keep audio.
