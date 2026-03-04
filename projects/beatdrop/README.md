# BeatDrop

> Browser-based collaborative beat maker & music game — make beats, jam with friends, share to TikTok.

## Status
- [x] Phase 2: Market Research
- [x] Phase 3: Persona Testing
- [x] Phase 4: Design & Features
- [x] Phase 5: Development (Session 1 — Core UI, Session 2 — Audio engine + Backend + Export)
- [x] Phase 6: Review (Final — score 9/10, 3 TS bugs fixed, accessibility improvements, all personas validated)

### Phase 5 Development Progress
- [x] Project initialization (Vite + React 19 + TypeScript strict)
- [x] Design system (Tailwind @theme with all design tokens)
- [x] Typography (Outfit + Plus Jakarta Sans + JetBrains Mono via @fontsource)
- [x] Shared UI components (Button, Modal, Card, Input, Skeleton, Badge, Slider)
- [x] Custom SVG icons (Logo, LogoMark, 4 empty state illustrations, favicon)
- [x] Layout (Header, MobileNav, Footer, CookieConsent, ToastContainer)
- [x] TypeScript types (beat, user, room, challenge, common)
- [x] Zustand stores (beat-store, auth-store, ui-store)
- [x] Synth-based audio engine (Tone.js — MembraneSynth, MetalSynth, NoiseSynth, FMSynth, AMSynth, MonoSynth)
- [x] 5 sound kits (808 Trap, Lo-Fi Chill, Retro Arcade, Acoustic, Electronic)
- [x] Step sequencer grid (GridCell, TrackRow, StepGrid with animations)
- [x] Playback controls (play/pause/stop, BPM slider, volume)
- [x] Kit selector, Toolbar, Save modal, Export modal
- [x] Landing page with interactive hero sequencer
- [x] Community feed with Supabase data flow (trending/newest/popular sorting)
- [x] Jam rooms browser (empty state + join-by-code UI)
- [x] Daily challenges (14 client-side generated challenges, rotating daily)
- [x] My Beats page (local + cloud beats, publish to community)
- [x] Pricing page (Free / Pro / Creator tiers)
- [x] Auth modal (email/password + Google OAuth via Supabase)
- [x] Auth state management (auto-session restore, auth listener)
- [x] Privacy policy + Terms of service pages
- [x] 404 page with glitched grid illustration
- [x] React Router with lazy-loaded code splitting
- [x] WAV audio export (Tone.Offline + client-side WAV encoding, 15/30/60s duration)
- [x] Cloud save/load for authenticated users (Supabase)
- [x] Beat publish to community feed
- [x] Beat API layer (save, load, publish, vote, remix, delete, feed)
- [x] Auth API layer (signIn, signUp, Google OAuth, signOut, deleteAccount, exportData)
- [x] Supabase schema SQL (profiles, beats, votes, rooms with RLS + triggers)
- [x] TypeScript compilation: 0 errors
- [x] Production build: success (2.29s)
- [ ] Video export (Canvas + MediaRecorder) — not yet
- [ ] Jam room real-time sync (Supabase Realtime) — not yet

### Phase 4 Output Files
- [x] `FEATURES.md` — 14 Must Have, 6 Should Have, 8 Could Have, 10 Won't Have, feature-to-tier mapping
- [x] `USER-FLOW.md` — 6 user flows, 13 screens, modals, error states
- [x] `DESIGN.md` — Full design system: neon-on-dark palette, Outfit + Plus Jakarta Sans fonts, Lucide icons, animation specs
- [x] `TECH-STACK.md` — React 19 + Vite + Tone.js + Supabase + Vercel
- [x] `STRUCTURE.md` — ~105 files, feature-based co-location, audio architecture

### Phase 4 Gate: PASS
- [x] MVP delivers clear value (instant beat creation + multiplayer jams + TikTok export)
- [x] Revenue model realistic (freemium, break-even at ~200 users)
- [x] Defensible angle (first social beat-making game, network effects)
- [x] Scope achievable (~105 files, proven tech stack)
- [x] Tech stack well-supported (React, Tone.js, Supabase — all mature)
- [x] Safety/GDPR checklist passed (13/13 items)

## Problem
Making music is hard. Professional DAWs (FL Studio, Ableton, Logic) cost $99-$749 and take months to learn. Casual users — the millions who watch beat-making TikToks and tap along to rhythms — have no accessible, fun, social way to create beats. Incredibox proved the demand (100M+ users) but is single-player with no social features, no multiplayer, and no TikTok export.

## Solution
BeatDrop is a browser-based beat-making game where you tap a grid to create beats in seconds. No download, no account required, no learning curve. Features include:
- **Instant beat creation** via intuitive step sequencer grid
- **Real-time multiplayer jam rooms** — 4 players each control one track
- **Daily challenges** — creative constraints that drive engagement
- **TikTok-native export** — one-tap 15/30s video clips with beat visualizations
- **Community feed** — publish, vote, and remix other people's beats

## Target Audience
- **Primary:** Music-curious teens & young adults (13-30), TikTok creators, casual gamers
- **Secondary:** Aspiring producers, music education students, content creators needing original sounds
- **Key trait:** They want to PLAY with music, not STUDY music production

## Key Differentiator
The first social beat-making game. No competitor combines: game-like interface + real-time multiplayer + daily challenges + TikTok export + community feed. BeatDrop sits in the gap between Incredibox (fun but solo) and BandLab (powerful but complex).

## Tech Stack
- **Frontend:** React 19 + Vite + TypeScript (strict)
- **Styling:** TailwindCSS 4 (dark theme, custom palette)
- **Audio:** Tone.js synth-based engine (MembraneSynth, MetalSynth, NoiseSynth, FMSynth, AMSynth, MonoSynth)
- **Backend:** Supabase (Auth + PostgreSQL + Realtime + Storage)
- **Hosting:** Vercel (static SPA)
- **Fonts:** Outfit (headings) + Plus Jakarta Sans (body) + JetBrains Mono (data)
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Quick Start

```bash
cd projects/beatdrop/app
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

**The app works fully without Supabase** — beats save to localStorage, audio engine uses built-in Tone.js synths (no sample files needed), and auth shows info toasts.

### Supabase Setup (Optional — enables cloud saves, auth, feed)

1. Create a free Supabase project at [supabase.com](https://supabase.com)
2. Run `supabase-schema.sql` in the Supabase SQL Editor
3. Enable Google OAuth in Authentication > Providers (optional)
4. Copy `.env.example` to `.env` and fill in credentials:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
VITE_APP_URL=http://localhost:5173
```

5. Restart the dev server — auth, cloud saves, and community feed will activate automatically.

### Build for Production

```bash
npm run build  # Outputs to dist/
```

### Deployment (Vercel)

1. Push to GitHub
2. Import in Vercel, set framework to Vite
3. Add environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
4. Deploy — BeatDrop serves as a static SPA

## Architecture

```
src/
├── components/       # Shared UI (Button, Modal, Card, Input, Badge, Slider, Skeleton)
│   ├── icons/        # Custom SVG components (Logo, empty states, 404)
│   ├── layout/       # AppLayout, Header, MobileNav, Footer, CookieConsent
│   └── ui/           # Reusable UI primitives
├── features/         # Feature modules (co-located components + pages)
│   ├── auth/         # AuthModal
│   ├── challenges/   # ChallengePage (14 daily challenges, rotating)
│   ├── editor/       # EditorPage, StepGrid, PlaybackControls, KitSelector, Export
│   ├── feed/         # FeedPage, BeatCard
│   ├── jam/          # JamBrowserPage
│   ├── marketing/    # Landing, Pricing, Privacy, Terms, 404
│   └── profile/      # MyBeatsPage (local + cloud beats)
├── hooks/            # Custom React hooks (useAudioEngine, useConsent, useMediaQuery)
├── lib/              # Core logic
│   ├── audio/        # Tone.js engine, synth kit definitions, WAV export
│   ├── auth.ts       # Auth service (signIn, signUp, OAuth, session management)
│   ├── beats-api.ts  # Beats CRUD, feed, voting, remix
│   ├── supabase.ts   # Supabase client
│   └── utils.ts      # Utility functions
├── stores/           # Zustand state management (beat-store, auth-store, ui-store)
└── types/            # TypeScript type definitions
```
