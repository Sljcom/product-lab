# PolyBeat — Feature List (MoSCoW)

## Must Have (MVP Launch — Core Value Delivery)

### 1. Procedural Beat Engine
- Seed-based deterministic beat generation using Web Audio API
- Musical rule system: note placement follows rhythmic theory (downbeats, syncopation, fills)
- Multiple synthesis voices: kick, snare, hi-hat, bass, lead synth (oscillator-based, no samples)
- Tempo range: 80-180 BPM with gradual difficulty ramp
- Reproducible: same seed always generates the same level

### 2. Core Gameplay Loop
- 4-lane falling note display on Canvas (with lane highlighting)
- Hit detection with timing windows: Perfect (±30ms), Great (±60ms), Good (±100ms), Miss
- Visual feedback: hit flashes, combo counter, accuracy percentage live
- Score calculation: Perfect=100pts, Great=75pts, Good=50pts, Miss=0, combo multiplier (up to 4x)
- Audio feedback: note sounds trigger on correct hits, muted miss sound
- Round duration: 60-90 seconds per level

### 3. Difficulty System
- 3 difficulty modes: Easy (2 lanes, 80-100 BPM), Medium (4 lanes, 100-140 BPM), Hard (4 lanes, 140-180 BPM, polyrhythms + off-beats)
- Difficulty affects note density, tempo, and rhythmic complexity
- Player can select difficulty before each round

### 4. Daily Challenge
- One shared seed generated per day (derived from date)
- Same level for all players worldwide
- Global leaderboard for daily challenge (top 100)
- Shows player rank after completion
- One attempt per day (can replay for practice but only first score counts)

### 5. Shareable Score Card
- Auto-generated image/card after each round
- Contains: accuracy %, max combo, rank (if daily), difficulty, date
- Geometric pattern that visually represents performance (unique per play)
- One-tap share to clipboard or social media
- Link back to PolyBeat in the share card

### 6. Seed Code System
- Every level has a unique seed code (6-8 digit number)
- Players can enter a seed to play a specific level
- Copy/share seed codes to challenge friends to the same level
- URL-based sharing: polybeat.app/play/SEED routes directly to that level

### 7. Landing Page
- Hero section with animated geometric visuals
- "Play Now" CTA — no account required
- Brief explainer: how it works (3-step visual)
- Today's daily challenge preview
- Social proof: total plays counter

### 8. Responsive Design
- Mobile-first touch controls (tap lanes)
- Desktop keyboard controls (DFJK keys)
- Fluid layout: phone, tablet, desktop
- No horizontal scrolling, proper safe areas

### 9. GDPR Compliance
- Cookie consent banner (Accept/Reject equally visible)
- Privacy policy page (/privacy)
- No tracking before consent
- localStorage only for functional data (game settings, consent state)

---

## Should Have (Post-Launch Priority)

### 10. User Accounts (Supabase Auth)
- Sign up / sign in (email + password, or social OAuth)
- Persistent stats: total games, accuracy history, best combos, daily streak
- Personal leaderboard history
- Required for daily challenge ranking

### 11. Basic Stats Dashboard
- Games played, average accuracy, best combo
- Daily challenge streak counter
- Accuracy trend chart (last 7/30 days)
- Personal bests by difficulty

### 12. Practice Mode
- Play any seed without it counting toward leaderboards
- Slow-motion option for learning patterns
- Restart mid-level

### 13. Sound Settings
- Master volume control
- SFX volume (hit sounds) separate from music volume
- Mute toggle
- Audio latency calibration (tap-to-sync)

---

## Could Have (Post-Launch Enhancements)

### 14. Pro Subscription Features
- Custom visual themes (neon, retro, ocean, forest, cyberpunk)
- Advanced stats (timing precision histogram, per-note-type accuracy, improvement tracking)
- Create and share seed collections ("playlists")
- Additional game modes: Zen (no scoring), Speed Challenge (increasing BPM), Endurance (infinite)
- Ad-free experience

### 15. Cosmetic Shop
- Trail effects on note hits
- Custom score card designs
- Lane skins

### 16. Social Features
- Follow other players
- Friends leaderboard
- Challenge a friend to a specific seed

### 17. Accessibility
- Color-blind mode (pattern-based lane differentiation instead of color-only)
- Reduced motion mode
- Screen reader announcements for scores/results

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Real music / licensed songs** — procedural only. Never licensing.
- **Multiplayer real-time** — async competition via leaderboards only. Real-time multiplayer is a future feature.
- **Level editor** — seed codes serve this purpose. No manual beat mapping.
- **Mobile app** — browser-only for MVP. PWA installability is a future enhancement.
- **Tournament/bracket system** — too complex for MVP. Leaderboards only.
- **User-uploaded content** — procedural generation is the core. No UGC.
- **Chat / messaging** — out of scope. Social happens externally (Discord, Twitter).
- **Achievements/badges** — nice-to-have for post-launch gamification.
