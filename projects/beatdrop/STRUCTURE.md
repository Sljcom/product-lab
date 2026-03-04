# BeatDrop — Project Structure

> Browser-based collaborative beat maker & music game

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Directory Layout

```
projects/beatdrop/app/
├── public/
│   ├── favicon.svg                    # Grid-drop favicon
│   ├── og-image.png                   # Social sharing image
│   └── samples/                       # Audio sample files (WAV/OGG)
│       ├── 808-trap/
│       │   ├── kick.wav
│       │   ├── snare.wav
│       │   ├── hihat.wav
│       │   └── bass.wav
│       ├── lofi-chill/
│       │   ├── kick.wav
│       │   ├── snare.wav
│       │   ├── hihat.wav
│       │   └── keys.wav
│       ├── retro-arcade/
│       │   ├── kick.wav
│       │   ├── snare.wav
│       │   ├── hihat.wav
│       │   └── synth.wav
│       ├── acoustic/
│       │   ├── kick.wav
│       │   ├── snare.wav
│       │   ├── hihat.wav
│       │   └── guitar.wav
│       └── electronic/
│           ├── kick.wav
│           ├── snare.wav
│           ├── hihat.wav
│           └── lead.wav
│
├── src/
│   ├── main.tsx                       # Entry point — fonts, router, providers
│   ├── App.tsx                        # Root component with router + layout
│   ├── index.css                      # Tailwind imports + @theme (colors, fonts, shadows)
│   │
│   ├── types/                         # Shared TypeScript types
│   │   ├── beat.ts                    # Beat, Pattern, GridCell, Kit types
│   │   ├── user.ts                    # Profile, AuthUser types
│   │   ├── room.ts                    # JamRoom, RoomPlayer, RoomEvent types
│   │   ├── challenge.ts              # Challenge, ChallengeSubmission types
│   │   └── common.ts                 # Shared utility types (AsyncState, etc.)
│   │
│   ├── lib/                           # Utilities and service clients
│   │   ├── supabase.ts               # Supabase client initialization
│   │   ├── audio/                    # Audio engine
│   │   │   ├── engine.ts             # Tone.js transport, sampler setup, playback control
│   │   │   ├── kits.ts               # Kit definitions (name, samples, colors, categories)
│   │   │   ├── export-mp3.ts         # Offline rendering + MP3 encoding (lamejs)
│   │   │   └── export-video.ts       # Canvas animation + MediaRecorder for video clips
│   │   ├── consent.ts                # Cookie consent state management
│   │   ├── utils.ts                  # General utilities (formatDate, truncate, etc.)
│   │   └── constants.ts              # App-wide constants (MAX_STEPS, MAX_TRACKS, etc.)
│   │
│   ├── stores/                        # Zustand state stores
│   │   ├── beat-store.ts             # Grid state, BPM, kit, playback, saves
│   │   ├── auth-store.ts             # Auth state, session, profile
│   │   ├── room-store.ts            # Jam room state, players, connection
│   │   └── ui-store.ts               # UI state (modals, sidebar, toasts)
│   │
│   ├── hooks/                         # Shared custom hooks
│   │   ├── use-audio-engine.ts       # Initialize/control Tone.js engine
│   │   ├── use-supabase-auth.ts      # Auth state listener, session management
│   │   ├── use-realtime-room.ts      # Supabase Realtime channel for jam rooms
│   │   ├── use-consent.ts            # Cookie consent state hook
│   │   ├── use-local-storage.ts      # Generic localStorage hook with type safety
│   │   └── use-media-query.ts        # Responsive breakpoint detection
│   │
│   ├── components/                    # Shared, reusable UI components
│   │   ├── ui/                       # Primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Slider.tsx            # Volume, BPM slider
│   │   │   ├── Toggle.tsx            # On/off toggle
│   │   │   ├── Dropdown.tsx          # Kit selector, sort options
│   │   │   └── Tooltip.tsx
│   │   ├── icons/                    # Custom SVGs
│   │   │   ├── Logo.tsx              # BeatDrop logo wordmark
│   │   │   ├── LogoMark.tsx          # Grid-drop icon mark
│   │   │   ├── EmptyBeats.tsx        # Empty state: no saved beats
│   │   │   ├── EmptyFeed.tsx         # Empty state: no published beats
│   │   │   ├── EmptyRooms.tsx        # Empty state: no active rooms
│   │   │   ├── NotFoundIllustration.tsx  # 404 glitched grid
│   │   │   ├── ConnectionLost.tsx    # Disconnected illustration
│   │   │   └── ChallengeComplete.tsx # Challenge submitted illustration
│   │   └── layout/                   # Layout components
│   │       ├── Header.tsx            # Top navbar with logo, nav, auth
│   │       ├── MobileNav.tsx         # Bottom navigation bar (mobile)
│   │       ├── Sidebar.tsx           # Left sidebar (desktop — nav + saved beats)
│   │       ├── Footer.tsx            # Footer with links
│   │       ├── AppLayout.tsx         # Main layout wrapper (header + sidebar + content)
│   │       └── CookieConsent.tsx     # GDPR cookie consent banner
│   │
│   ├── features/                      # Feature-specific code (co-located)
│   │   ├── editor/                   # Beat editor / step sequencer
│   │   │   ├── EditorPage.tsx        # Main editor page component
│   │   │   ├── StepGrid.tsx          # The 4×16 step sequencer grid
│   │   │   ├── GridCell.tsx          # Individual grid cell (tap to toggle)
│   │   │   ├── TrackRow.tsx          # One track row (label + 16 cells)
│   │   │   ├── PlaybackControls.tsx  # Play/Pause/Stop/BPM/Volume bar
│   │   │   ├── KitSelector.tsx       # Sound kit browser + selector
│   │   │   ├── Toolbar.tsx           # Top toolbar (save, export, share, etc.)
│   │   │   ├── SaveModal.tsx         # Save beat modal
│   │   │   ├── ExportModal.tsx       # Export MP3/Video modal
│   │   │   ├── Visualizer.tsx        # Waveform / audio visualizer canvas
│   │   │   └── PlayheadOverlay.tsx   # Playhead column animation overlay
│   │   │
│   │   ├── jam/                      # Multiplayer jam rooms
│   │   │   ├── JamBrowserPage.tsx    # List of public rooms + create/join
│   │   │   ├── JamRoomPage.tsx       # Active jam room (grid + players + chat)
│   │   │   ├── RoomGrid.tsx          # Multiplayer grid (tracks colored by player)
│   │   │   ├── PlayerPanel.tsx       # Player list with track assignments
│   │   │   ├── RoomChat.tsx          # Text chat panel
│   │   │   ├── CreateRoomModal.tsx   # Create room form
│   │   │   ├── RoomCard.tsx          # Room listing card (browser view)
│   │   │   └── RoomClosedScreen.tsx  # Room ended screen
│   │   │
│   │   ├── feed/                     # Community feed
│   │   │   ├── FeedPage.tsx          # Browse published beats
│   │   │   ├── BeatCard.tsx          # Beat preview card (play, vote, info)
│   │   │   ├── BeatDetailModal.tsx   # Full beat detail overlay
│   │   │   ├── VoteButton.tsx        # Upvote/downvote with animation
│   │   │   ├── MiniGrid.tsx          # Small static grid visualization (thumbnail)
│   │   │   └── FeedSort.tsx          # Sort tabs (trending, newest, popular)
│   │   │
│   │   ├── challenges/               # Daily challenges
│   │   │   ├── ChallengePage.tsx     # Challenge hub (today + past)
│   │   │   ├── ChallengeCard.tsx     # Challenge card with rules
│   │   │   ├── ChallengeBanner.tsx   # Banner on editor page
│   │   │   ├── ChallengeLeaderboard.tsx  # Top submissions
│   │   │   ├── StreakCounter.tsx      # Streak flame + day count
│   │   │   └── SubmitChallengeModal.tsx  # Challenge submission confirmation
│   │   │
│   │   ├── auth/                     # Authentication
│   │   │   ├── AuthModal.tsx         # Sign in / Sign up modal
│   │   │   ├── AuthForm.tsx          # Email + password form
│   │   │   ├── GoogleButton.tsx      # Google OAuth button
│   │   │   └── AuthCallback.tsx      # OAuth callback handler
│   │   │
│   │   ├── profile/                  # User profile
│   │   │   ├── ProfilePage.tsx       # Public user profile
│   │   │   ├── MyBeatsPage.tsx       # User's saved beats list
│   │   │   ├── SettingsPage.tsx      # Account settings
│   │   │   └── BeatListItem.tsx      # Beat row in My Beats
│   │   │
│   │   └── marketing/                # Landing & marketing pages
│   │       ├── LandingPage.tsx       # Hero + features + pricing
│   │       ├── HeroSequencer.tsx     # Interactive mini-sequencer demo
│   │       ├── HowItWorks.tsx        # 3-step explainer section
│   │       ├── FeaturedBeats.tsx     # Featured beats carousel
│   │       ├── PricingPage.tsx       # Pricing tiers comparison
│   │       ├── PricingCard.tsx       # Individual tier card
│   │       ├── PrivacyPage.tsx       # Privacy policy
│   │       └── TermsPage.tsx         # Terms of service
│   │
│   └── validations/                   # Zod schemas for runtime validation
│       ├── beat.ts                    # Beat pattern, name, metadata
│       ├── room.ts                    # Room name, settings
│       ├── auth.ts                    # Login/signup form data
│       └── chat.ts                    # Chat message validation
│
├── .env.example                       # Environment variable template
├── .gitignore
├── index.html                         # SPA entry point
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
└── README.md
```

---

## File Count Summary

| Category | Count | Notes |
|----------|-------|-------|
| Types | 5 | beat, user, room, challenge, common |
| Lib / Audio | 7 | supabase, audio engine, kits, export, consent, utils, constants |
| Stores | 4 | beat, auth, room, ui |
| Hooks | 6 | audio engine, auth, realtime room, consent, localStorage, media query |
| UI Components | 10 | button, input, modal, card, badge, skeleton, slider, toggle, dropdown, tooltip |
| SVG Icons/Illustrations | 8 | logo, logomark, 6 empty state illustrations |
| Layout Components | 6 | header, mobile nav, sidebar, footer, app layout, cookie consent |
| Editor Feature | 11 | page, grid, cell, track row, controls, kit selector, toolbar, save, export, visualizer, playhead |
| Jam Feature | 8 | browser page, room page, grid, players, chat, create modal, room card, closed screen |
| Feed Feature | 6 | page, beat card, detail modal, vote button, mini grid, sort |
| Challenge Feature | 6 | page, card, banner, leaderboard, streak, submit modal |
| Auth Feature | 4 | modal, form, google button, callback |
| Profile Feature | 4 | profile page, my beats, settings, beat list item |
| Marketing Feature | 8 | landing, hero sequencer, how it works, featured beats, pricing page, pricing card, privacy, terms |
| Validations | 4 | beat, room, auth, chat |
| Config / Entry | 8 | main.tsx, App.tsx, index.css, .env, tsconfig, vite.config, index.html, package.json |
| **Total** | **~105** | |

---

## Architecture Decisions

### 1. Client-Side Audio (No Server Processing)

All audio synthesis, playback, and export happens in the browser via Tone.js and Web Audio API. This means:
- **Zero server compute costs** for audio
- **Zero latency** for playback (no network round-trip)
- **Offline export works** without server involvement
- **Scales infinitely** — each user's browser is the compute

### 2. Zustand Over Context for Global State

Zustand provides:
- No Context wrapper nesting hell
- Selector-based re-rendering (only components using changed slices re-render)
- Devtools integration
- Persist middleware for localStorage sync (beat saves for guests)
- Simple, flat stores

### 3. Feature-Based Co-Location

Each feature folder contains all its components, keeping related code together:
- Editor components stay in `features/editor/`
- Jam room components stay in `features/jam/`
- Only truly shared components go in `components/`

### 4. Supabase Realtime for Jam Rooms

Instead of building a custom WebSocket server:
- Supabase Realtime provides managed WebSocket channels
- Built-in presence tracking (who's in the room)
- Included in Supabase pricing (no separate infra)
- Client SDK handles reconnection, buffering
- Channels are ephemeral — no persistent connection costs when rooms are empty

### 5. Static SPA on Vercel

No server-side rendering needed:
- All routes load the same `index.html`
- React Router handles client-side navigation
- Vercel's `rewrites` config sends all paths to `index.html`
- Assets served from CDN edge nodes globally
- Build output is ~2-5MB (gzipped: <1MB)

### 6. Sample Files in /public

Audio samples are static assets served via CDN:
- No database storage needed for samples
- CDN-cached globally for fast loading
- Lazy-loaded per kit (only load samples for the selected kit)
- ~5-10MB total across all 5 kits (small enough to pre-cache with service worker later)

---

## Data Flow

### Beat Creation Flow

```
User taps grid
  → GridCell.tsx dispatches to beat-store (Zustand)
  → beat-store updates pattern array
  → StepGrid.tsx re-renders affected cell
  → use-audio-engine schedules/unschedules Tone.js note
  → Audio plays on next loop iteration
```

### Jam Room Sync Flow

```
User taps grid in jam room
  → GridCell dispatches to beat-store (local)
  → beat-store sends update via Supabase Realtime channel
  → Other clients receive event
  → Their beat-stores update
  → Their grids re-render the changed cell
  → Their Tone.js engines schedule the new note
```

### Save Flow (Guest)

```
User clicks Save
  → SaveModal collects beat name
  → beat-store serializes pattern to JSON
  → Stored in localStorage (key: "beatdrop-beats")
  → Toast: "Beat saved!"
  → Guest beat count checked (max 3)
```

### Save Flow (Authenticated)

```
User clicks Save
  → SaveModal collects beat name
  → beat-store serializes pattern to JSON
  → Supabase INSERT into beats table
  → Toast: "Beat saved to cloud!"
  → Appears in My Beats page
```

### Export Flow

```
User clicks Export
  → ExportModal shows options (MP3 / Video)
  → MP3: Tone.Offline renders beat loop → lamejs encodes → download blob
  → Video: Canvas draws grid animation frames → MediaRecorder captures → download blob
  → Free tier: watermark applied (audio tag / visual watermark)
```
