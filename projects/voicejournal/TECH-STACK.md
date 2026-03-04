# Tech Stack: VoiceJournal

> Phase 4 — 2026-02-16

---

## Platform
- **Type:** Web (no SSR needed) — PWA
- **Skills File:** `skills/react.md`
- **Rationale:** VoiceJournal is a personal tool with authenticated users. No SEO/SSR needed for the app itself. Landing page can be statically pre-rendered. PWA for installability and offline entry viewing.

## Frontend
- **Framework:** React 19 + Vite 7 + TypeScript 5.9
- **Styling:** TailwindCSS 4 + clsx (per mandatory tech stack rules)
- **State Management:**
  - `useState` — local UI state (recording state, form inputs)
  - **Zustand** — recording/transcription state, audio player state
  - **TanStack React Query** — server state (entries, profile, mood data)
- **Routing:** React Router v7
- **Forms:** React Hook Form + Zod validation
- **Animations:** Framer Motion (mood visualizations, recording pulse, transitions)
- **Icons:** Lucide React
- **Charts:** Recharts (mood dashboard charts — lightweight, React-native)
- **TypeScript:** `strict: true`, no `any`, no `unknown`

## Voice & AI
- **Recording:** Web Audio API (MediaRecorder) — records microphone audio in browser
- **Transcription (Free Tier):** Whisper WASM (whisper.cpp compiled to WebAssembly) — runs entirely in-browser, $0 cost
- **Transcription (Premium):** OpenAI Whisper API via Supabase Edge Function — faster, more accurate
- **Sentiment Analysis:** Supabase Edge Function calling OpenAI GPT-4o-mini for mood detection from text
  - Input: transcribed text
  - Output: primary mood, secondary moods, intensity scores (0-1)
  - Approx cost: $0.002-0.005 per entry (GPT-4o-mini pricing)
- **Text Formatting:** GPT-4o-mini cleans/formats transcription (remove fillers, add paragraphs, punctuation)

## Backend
- **Database:** Supabase (PostgreSQL) — free tier for MVP
  - Tables: profiles, entries, moods, streaks
  - RLS policies for user data isolation
  - Realtime not needed (personal journal, no multiplayer)
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Edge Functions:** Supabase Edge Functions (Deno runtime)
  - `transcribe`: Whisper API for premium transcription
  - `analyze-mood`: GPT-4o-mini for sentiment analysis and entry formatting
- **Storage:** Supabase Storage for audio files (premium users who want to keep recordings)

## Infrastructure
- **Hosting:** Vercel — free tier for PWA hosting
- **CDN:** Vercel Edge Network
- **Domain:** TBD (voicejournal.app or similar)

## Key Libraries

| Library | Purpose | Why |
|---------|---------|-----|
| `@tanstack/react-query` | Server state management | Caching, invalidation, loading states for entries |
| `zustand` | Client state management | Recording state, playback, transcription progress |
| `react-hook-form` + `zod` | Form validation | Signup, settings, entry editing |
| `recharts` | Mood charts | Lightweight, React-based, responsive charts |
| `framer-motion` | Animations | Recording pulse, mood transitions, page transitions |
| `clsx` | Conditional classNames | TailwindCSS class management |
| `lucide-react` | Icons | Consistent, lightweight icon set |
| `date-fns` | Date formatting | Lightweight date manipulation for entries and charts |

## Estimated Cost

| Phase | Cost | Notes |
|-------|------|-------|
| **Startup** | $0-12 | Domain registration only. Everything else is free tier. |
| **Monthly (0-1K users)** | $0 | Supabase free, Vercel free, Whisper WASM free |
| **Monthly (1K-10K users)** | $25-50 | Supabase Pro ($25) + minimal Whisper API for premium users |
| **Max Investment** | Under $500 | Well within the $1,000 budget constraint |

## Rationale

This stack follows the mandatory tech stack rules exactly:
1. **React + Vite** (not Next.js) because the app doesn't need SSR/SEO — it's a personal tool behind auth
2. **TailwindCSS + clsx** as required for all React projects
3. **Supabase** for auth, database, and edge functions — free tier covers MVP
4. **TypeScript strict mode** with Zod for runtime validation
5. **Zustand** for complex client state (recording) + **TanStack Query** for server state (entries)

The voice/AI stack is cost-optimized:
- Free tier users: browser-based Whisper (WASM) — $0 server cost
- Premium users: Whisper API for transcription + GPT-4o-mini for formatting/mood — ~$0.01/entry
- This keeps infrastructure costs near-zero until significant scale
