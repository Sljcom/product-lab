# SoundShelf — Feature Plan (MoSCoW)

## Must Have (MVP Core — Day 1 Value)

### Audio Mixer
- **Multi-layer sound mixer** — play up to 4 sounds simultaneously (free tier), 6 sounds (Pro)
- **Individual volume sliders** — per-sound volume control (0–100%), smooth real-time adjustment via Web Audio API GainNode
- **Sound library (free)** — 12 royalty-free CC0 sounds:
  - Nature: rain, thunderstorm, ocean waves, forest + birds, wind
  - Urban/Social: coffee shop chatter, keyboard typing, distant traffic
  - Textures: brown noise, white noise, fireplace crackling
  - Music: lo-fi piano loop, ambient synth drone
- **Play/pause controls** — per-layer and master play/pause
- **Crossfade on load** — sounds fade in over 2 seconds on first play (no jarring start)

### Saved Shelves (Presets)
- **Save named shelves** — give a mix a name like "Rainy Tokyo" or "Late Night Coding" (1 shelf free, unlimited Pro)
- **Quick-load shelves** — click to restore exact volume mix instantly
- **Delete shelves** — manage saved environments

### Community Discovery
- **Public community feed** — browse shelves others have shared (paginated, sorted by plays)
- **Play any public shelf** — one-click to load someone else's mix
- **Share a shelf** — generate a public URL (e.g. `/shelf/[slug]`) for any saved shelf
- **Shareable link preview** — Open Graph tags so Discord/Twitter previews look great

### Account System
- **Anonymous mixing** — use the mixer immediately without any account
- **Email + password sign up/login** — via Supabase Auth
- **Save shelves = requires free account** — clear "Create free account to save" CTA

### Privacy & GDPR
- **Cookie consent banner** — equal Accept / Reject buttons, no pre-checked boxes
- **Privacy policy page** — clear, plain language
- **Data export** — download all saved shelves as JSON
- **Delete account + data** — one-click account deletion removes all shelves

---

## Should Have (Important, Not Launch-Blocking)

### Pro Subscription
- **Stripe subscription** — $3.99/mo or $29/yr billing
- **Upgrade page** — clear free vs Pro comparison, no dark patterns
- **Pro: unlimited shelves** — vs 1 free shelf
- **Pro: 6-layer mixing** — vs 4-layer free
- **Pro: extended sound library** — binaural beats, 432Hz tones, extended lo-fi collection (8+ premium sounds)
- **Pro: private shelves** — don't appear in community feed

### PWA + Offline Mode (Pro)
- **Progressive Web App** — installable to desktop/mobile via Add to Home Screen
- **Service Worker caching** — cache audio files for offline playback (Pro feature)
- **Install prompt** — shown after 3rd visit or on save action

### Timer / Pomodoro Integration
- **Focus timer** — 25/50 min countdown overlay (optional, doesn't interrupt audio)
- **Timer end chime** — gentle audio cue when session ends

### UI Polish
- **Loading skeletons** — for community shelf feed cards
- **Sound visualizer** — subtle animated waveform on active sounds (CSS animation, not canvas)
- **Keyboard shortcuts** — Space to play/pause master, number keys to toggle layers
- **Volume memory** — browser localStorage remembers volume levels between sessions (no login needed)

---

## Could Have (Post-Launch)

- **Tags / categories** — filter community by mood (focus, sleep, relax, creative)
- **Shelf "play count" milestone badges** — "100 plays!" notification for creators
- **Business tier ($8.99/mo)** — shared team shelves, workspace branding
- **Slack integration** — set team ambient sound for voice channels
- **User profile pages** — `/u/[username]` with all public shelves
- **Shelf comments / reactions** — emoji reactions on community shelves
- **iOS/Android native app** — Flutter build (post-validation)
- **Custom audio upload** (Pro) — upload personal CC0 audio files

---

## Won't Have (Explicitly Out of Scope for MVP)

- Real-time collaborative listening (different product)
- Music licensing / paid music streaming
- Video elements (ambient "fireplace" video + audio)
- AI-generated soundscapes
- White-label or embeddable widget
- In-app advertising of any kind (ever — business model is subscriptions only)
- Social features beyond sharing URLs and community feed (no follows, no DMs, no likes)
- Native mobile app (web PWA is the v1 mobile story)

---

## Feature Rationale

**Why 4 layers free?** Four simultaneous sounds covers 90% of real use cases (rain + coffee + keyboard + ambient). The limit drives Pro upgrades without frustrating free users.

**Why 1 shelf free?** Enough to experience the core value (save your mix), but creates immediate upgrade motivation for anyone who finds more than one environment useful. Saving a second shelf is the natural Pro conversion trigger.

**Why anonymous mixing first?** Reduces friction to zero — the aha moment of "this sounds amazing" must happen before any signup request. The signup CTA appears only when the user tries to save.

**Why PWA offline as Pro only?** Service Worker caching of audio files is the most technically complex feature and the most clearly "Pro-level" value. Emma's persona confirms users will pay for reliable offline use.
