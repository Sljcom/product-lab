# BeatDrop — Tech Stack

> Browser-based collaborative beat maker & music game

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Platform Decision: React + Vite (SPA)

BeatDrop is a **React SPA** (not Next.js) because:

1. **No SSR/SEO needed for the core app.** The beat editor, jam rooms, and community feed are interactive app experiences. Search engines don't need to crawl your beat grid.
2. **Client-side audio is everything.** Tone.js and Web Audio API run entirely in the browser. There's no server-side rendering benefit.
3. **Simpler deployment.** Static files on Vercel/Cloudflare — no server functions needed for core functionality.
4. **Performance.** SPAs with code splitting load fast and feel native. The editor needs to be responsive and snappy — no SSR hydration delays.
5. **Landing page SEO is minimal.** The landing page can be effectively SEO'd as a static page within the SPA. BeatDrop's acquisition is TikTok/social, not Google search.

---

## Core Stack

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| **Framework** | React | 19+ | Mature, ecosystem, hooks-first |
| **Build** | Vite | 6+ | Fast dev server, HMR, excellent DX |
| **Language** | TypeScript | 5.x | Strict mode, no `any` |
| **Styling** | TailwindCSS | 4+ | Utility-first, dark mode, custom theme |
| **Routing** | React Router | 7+ | Client-side routing, nested layouts |
| **State** | Zustand | 5+ | Lightweight, simple, TypeScript-friendly |
| **Icons** | Lucide React | Latest | Outline style, tree-shakeable, 1000+ icons |
| **Animations** | Framer Motion | 11+ | Page transitions, grid animations |
| **Class Mgmt** | clsx | Latest | Conditional className composition |

---

## Audio Stack

| Technology | Purpose | Rationale |
|-----------|---------|-----------|
| **Tone.js** | Audio synthesis & scheduling | Battle-tested Web Audio API wrapper. Pre-scheduled playback eliminates latency. Supports offline rendering for export. |
| **Web Audio API** | Underlying audio engine | W3C standard, supported in all modern browsers. Client-side — zero server cost. |
| **Tone.Offline** | MP3 export | Renders beat to audio buffer offline (no real-time required). Convert to MP3 via `lamejs` or WAV via direct encoding. |
| **MediaRecorder API** | Video export | Records Canvas + audio stream as WebM/MP4. Client-side video rendering for TikTok export. |
| **Canvas API** | Video visualization | Renders animated grid + waveform for video export clips. |

### Audio Architecture

```
User taps grid cell
  → Update grid state (Zustand store)
  → Tone.js Transport schedules/unschedules note
  → Tone.js Sampler plays audio from pre-loaded samples
  → Canvas visualizer reacts to audio data

Export flow:
  Grid state → Tone.Offline renders full loop → Encode as MP3 (lamejs)
  Grid state → Canvas draws animation frames → MediaRecorder captures video + audio → MP4 blob
```

### Sample Storage

- Samples stored as small audio files (WAV/OGG) in the `/public/samples/` directory
- Organized by kit: `/public/samples/808-trap/kick.wav`, `/public/samples/lofi-chill/snare.wav`
- Each sample is 50-200KB — total for 5 kits ≈ 5-10MB
- Samples are pre-loaded into Tone.js Samplers on kit selection (lazy loading per kit)

---

## Backend & Services

| Service | Provider | Plan | Purpose |
|---------|----------|------|---------|
| **Database** | Supabase | Free → Pro ($25/mo) | User accounts, beats, votes, challenges |
| **Auth** | Supabase Auth | Included | Email/password + Google OAuth |
| **Realtime** | Supabase Realtime | Included | WebSocket channels for jam rooms |
| **Storage** | Supabase Storage | Included | User avatars, exported audio files |
| **Hosting** | Vercel | Free (Hobby) | Static SPA hosting, CDN |
| **Domain** | Any registrar | ~$12/yr | beatdrop.app or similar |

### Supabase Schema (Key Tables)

```sql
-- Users (managed by Supabase Auth, extended with profiles)
profiles (id, display_name, avatar_url, created_at, subscription_tier)

-- Beats
beats (id, user_id, name, pattern_json, bpm, kit_id, is_published, play_count, created_at, updated_at)

-- Votes
votes (id, user_id, beat_id, created_at)
  UNIQUE(user_id, beat_id)

-- Challenges
challenges (id, date, title, description, constraints_json, created_at)

-- Challenge Submissions
challenge_submissions (id, user_id, challenge_id, beat_id, created_at)
  UNIQUE(user_id, challenge_id)

-- Jam Rooms
jam_rooms (id, name, host_user_id, kit_id, bpm, is_private, room_code, status, created_at)

-- Room Players
room_players (id, room_id, user_id, track_index, joined_at)
```

### Supabase Realtime for Jam Rooms

```
Channel: `room:${roomId}`
Events:
  - grid:update   — player toggled a cell { trackIndex, step, active }
  - player:join   — new player joined { userId, displayName, trackIndex }
  - player:leave  — player left { userId }
  - room:bpm      — host changed BPM { bpm }
  - room:kit      — host changed kit { kitId }
  - room:close    — room is closing
  - chat:message  — text chat { userId, message, timestamp }
```

---

## Development Dependencies

```bash
# Core
npm create vite@latest beatdrop -- --template react-ts
npm install react-router-dom zustand clsx lucide-react framer-motion

# Audio
npm install tone lamejs

# Backend
npm install @supabase/supabase-js

# Fonts
npm install @fontsource-variable/outfit @fontsource-variable/plus-jakarta-sans @fontsource-variable/jetbrains-mono

# Styling
npm install -D tailwindcss @tailwindcss/vite

# Validation
npm install zod

# Utilities
npm install nanoid date-fns
```

### Dev Dependencies

```bash
npm install -D @types/lamejs
```

---

## TypeScript Configuration

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## Security Considerations

### Client-Side Security

- **No secrets in client code.** Supabase anon key is public by design — RLS policies protect data.
- **Row Level Security (RLS):** All Supabase tables use RLS policies:
  - Users can only read/write their own beats (unless published)
  - Votes require auth and are unique per user/beat
  - Room data is readable by room participants
  - Challenges are read-only for users

### Input Validation

- **Zod schemas** for all data at system boundaries:
  - Beat pattern JSON validated before save
  - Beat name: min 1, max 100 chars, trimmed
  - Display name: min 2, max 30 chars, trimmed
  - Room name: min 2, max 50 chars
  - Chat messages: max 500 chars, sanitized
- **React auto-escapes** rendered content — no XSS risk for standard rendering
- **No `dangerouslySetInnerHTML`** anywhere

### Rate Limiting

- Supabase RLS + policies handle most abuse prevention
- Client-side throttling on grid updates (debounce WebSocket broadcasts to max 10/sec)
- Vote toggling debounced (500ms)
- Beat saves throttled (1 per 5 seconds)

### GDPR & Privacy

- Cookie consent banner before any tracking
- Analytics (Plausible or none) deferred until consent
- localStorage: functional only (beat data, preferences, consent state)
- Delete account: cascading delete of all user data via Supabase functions
- Data export: GET endpoint returns all user data as JSON
- Privacy policy at `/privacy`

---

## Deployment

### Vercel (Static SPA)

```bash
# Build command
npm run build

# Output directory
dist/

# Framework preset
Vite
```

### Environment Variables (Vercel Dashboard)

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
VITE_APP_URL=https://beatdrop.app
```

Note: `VITE_` prefix exposes to client — these are intentionally public (Supabase anon key is safe with RLS).

### CDN & Performance

- Vercel's edge CDN serves static assets globally
- Code splitting by route (React Router lazy loading)
- Audio samples loaded on-demand per kit (not all at once)
- Images optimized at build time
- Gzip/Brotli compression automatic on Vercel
