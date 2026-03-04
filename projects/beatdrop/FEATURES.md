# BeatDrop — Feature List (MoSCoW)

> Browser-based collaborative beat maker & music game

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Must Have (MVP — Launch-blocking)

These features together deliver BeatDrop's core value: make beats, play with friends, share to social.

### 1. Step Sequencer Grid
- 16-step grid with 4 instrument tracks (kick, snare, hi-hat, melody/bass)
- Tap to toggle cells on/off — immediate audio feedback
- Adjustable BPM (60-200) with play/pause/stop controls
- Visual playhead indicator sweeping across the grid
- Real-time waveform/visualizer showing current playback
- Mobile-friendly: cells large enough to tap on phone screens

### 2. Sound Engine (Web Audio API + Tone.js)
- Tone.js-powered audio playback with pre-scheduled notes (no latency issues)
- 5 built-in sound kits (808 Trap, Lo-Fi Chill, Retro Arcade, Acoustic, Electronic)
- Each kit has 4+ instruments mapped to the 4 grid tracks
- Volume control per track (mute/solo toggles)
- Master volume control
- Graceful degradation — show error message if Web Audio API is unsupported

### 3. Sound Kit Selector
- Browse and preview available sound kits before loading
- Instant kit switching without stopping playback
- Visual indication of current kit
- Free kits clearly marked; Pro kits show lock icon (upsell opportunity)

### 4. Beat Save & Load
- Save beats as JSON pattern data (grid state + BPM + kit selection)
- Guest users: 3 saves stored in localStorage
- Authenticated users: unlimited saves synced to Supabase
- Beat metadata: name, date created, BPM, kit used
- Load/edit previously saved beats

### 5. Guest Play (No Account Required)
- Full beat creation experience without signup
- 3 local saves, MP3 export (with audio watermark tag)
- Can join public jam rooms
- Can do daily challenges
- Nudge to sign up when hitting limits (non-blocking)

### 6. User Authentication
- Supabase Auth: email/password + Google OAuth
- Login/signup modal (not a separate page — don't break the flow)
- Persistent sessions with automatic token refresh
- Profile: display name, avatar (Dicebear generated), join date

### 7. Real-Time Multiplayer Jam Rooms
- WebSocket-powered rooms via Supabase Realtime (Channels)
- 2-4 players per room — each player controls 1 track
- Room creation: host picks kit, BPM, room name
- Join via room code or public room browser
- Real-time sync: all players see each other's grid changes instantly
- Player list showing who controls which track
- Host controls: kick player, change BPM, change kit
- Auto-cleanup: room closes when all players leave

### 8. Community Feed
- Public feed of published beats — browse, play, vote
- Publish a beat: makes it visible on the community feed with your name
- Upvote/downvote system (1 vote per user per beat)
- Sort: trending (recent + votes), newest, most popular (all-time)
- Play beats inline without navigating away
- Remix button: fork someone's beat into your editor (credits original)

### 9. Daily Challenges
- One new challenge per day, generated server-side
- Constraint-based: "Use only 3 instruments," "Maximum 8 active steps," "BPM must be under 80"
- Challenge feed: see other players' submissions, vote on favorites
- Streak counter: consecutive days completing a challenge
- Leaderboard: top challenge submissions of the day

### 10. Beat Export (MP3)
- Export current beat as MP3 file (client-side rendering via Tone.js OfflineContext)
- Free tier: 15-second loop with subtle audio watermark ("Made with BeatDrop" spoken tag at end)
- Pro tier: 15/30/60-second loop, no watermark, higher quality
- Download to device

### 11. TikTok/Social Video Export
- Render beat as MP4 video clip using Canvas API + MediaRecorder
- Visual: animated step sequencer grid with playhead, waveform, beat name
- 15-second or 30-second clip lengths
- "Made with BeatDrop" watermark in corner (free tier) / removable (Pro)
- Direct share buttons for TikTok, Instagram, Twitter/X
- Copy link to share

### 12. Privacy & GDPR Compliance
- Cookie consent banner (Accept/Reject equally visible) — shown before any tracking
- Privacy policy page at `/privacy`
- Terms of service page at `/terms`
- Analytics deferred until consent given
- localStorage usage is functional only (beat saves, preferences) — no tracking without consent
- Account deletion: removes all user data from Supabase
- Data export: download all beats and profile data as JSON

### 13. Responsive Design
- Mobile-first layout — grid works on phones (min 320px wide)
- Tablet optimized — larger grid cells, side panel for controls
- Desktop — full layout with grid, controls, and feed/rooms sidebar
- Touch-friendly controls: large tap targets, swipe gestures for navigation
- Landscape mode support for better grid layout on phones

### 14. Landing Page
- Hero section with animated interactive mini-sequencer demo (play in-page)
- Value proposition: "Make beats with friends — no downloads, no skills needed"
- How it works: 3-step visual (Tap → Jam → Share)
- Social proof section: beat counter, user count, featured beats
- CTA: "Start Making Beats" → goes directly to editor (no signup wall)
- Pricing section showing Free vs Pro tiers

---

## Should Have (Important, not launch-blocking)

### 15. Extended Patterns (Pro)
- 32-step and 64-step pattern lengths for Pro users
- Pattern chaining: link 2-4 patterns into a song structure

### 16. Premium Sound Kits (Pro)
- 15+ additional sound kits (Drill, Jazz, Reggaeton, Synthwave, Ambient, etc.)
- Preview sounds before purchase/unlock
- New kits added monthly

### 17. Private Jam Rooms (Pro)
- Invite-only rooms via shareable link
- Password-protected rooms
- Extended room duration (public rooms auto-close after 30 min idle)

### 18. Visual Themes
- Custom grid color themes (Neon, Midnight, Sunset, Forest, etc.)
- Pro users get all themes; free users get 2
- Theme affects grid, background, and waveform colors

### 19. User Profiles
- Public profile page showing published beats, stats, streak
- Follow other users
- Activity feed: see new beats from followed users

### 20. Remix Attribution
- "Remixed from [original beat] by [creator]" attribution chain
- Original creator notified when their beat is remixed
- Remix tree: visualize how a beat evolved through remixes

---

## Could Have (Nice-to-have, post-launch)

### 21. Sound Pack Marketplace
- Creators upload and sell custom sound kits
- Platform takes 20% commission
- Creator dashboard with sales analytics
- Kit preview and rating system

### 22. WAV Export (Creator Tier)
- Lossless WAV export for use in DAWs
- Stems export: download each track as a separate file

### 23. Beat Battles
- Scheduled competitions (weekly/monthly)
- Bracket-style voting tournaments
- Prizes: free Pro subscriptions, featured placement

### 24. Keyboard Shortcuts
- Full keyboard control for power users (number keys = cells, space = play, etc.)
- MIDI controller support (if Web MIDI API is available)

### 25. Notifications
- Push notifications for: jam room invites, remix notifications, challenge reminders
- Email digest: weekly summary of activity

### 26. Offline Mode (PWA)
- Service worker for offline beat creation
- Sync saves when back online

### 27. Achievement System
- Badges for milestones: first beat, 10 beats, 100 votes, 7-day streak, etc.
- Profile display of earned badges

### 28. Tutorial / Onboarding
- Interactive first-time tutorial: guided creation of a beat
- Tooltips on first visit
- Video walkthroughs embedded

---

## Won't Have (Yet) — Explicitly Out of Scope for MVP

### 29. Full DAW Features
- No multi-track recording, no audio effects chain, no mixing console
- BeatDrop is a game, not a DAW — keep it simple

### 30. AI Beat Generation
- No "generate a beat for me" — the point is manual creation
- May consider AI-assisted suggestions in future

### 31. Mobile Native App
- Web-first PWA. Native apps only if web traction proves demand.

### 32. Payment/Subscriptions (Phase 1 MVP)
- Pro tier exists in UI (locked features, pricing page) but Stripe integration comes post-launch
- Focus on user acquisition first, monetization second

### 33. Real-Time Voice Chat in Rooms
- Too complex for MVP, adds moderation burden
- Text chat in rooms is sufficient

### 34. Music Theory Mode / Education Tools
- No chord progressions, scale helpers, or music theory overlays
- Keep it intuitive and game-like

### 35. Song Mode / Multi-Section Arrangements
- No verse/chorus/bridge structure
- Single-pattern loops only (with optional chaining in Pro)

### 36. Video Recording of Screen
- TikTok export creates an animated video of the grid — NOT a screen recording
- No webcam overlay or screen capture

### 37. Admin Dashboard
- Manual moderation via Supabase dashboard
- No custom admin panel for MVP

### 38. Localization / i18n
- English only at launch
- Internationalization is a post-traction feature

---

## Feature-to-Tier Mapping

| Feature | Free | Pro ($3.99/mo) | Creator ($7.99/mo) |
|---------|------|----------------|---------------------|
| Step sequencer (16 steps) | Yes | Yes | Yes |
| 5 built-in sound kits | Yes | Yes | Yes |
| Public jam rooms (4 players) | Yes | Yes | Yes |
| Daily challenges | Yes | Yes | Yes |
| Community feed (browse/vote) | Yes | Yes | Yes |
| Beat saves | 3 (local) | Unlimited (cloud) | Unlimited (cloud) |
| MP3 export | Watermarked | Clean, 15/30/60s | Clean, 15/30/60s |
| Video export | Watermarked | Clean | Clean |
| 32/64-step patterns | No | Yes | Yes |
| 20+ premium sound kits | No | Yes | Yes |
| Private jam rooms | No | Yes | Yes |
| Visual themes | 2 | All | All |
| WAV export | No | No | Yes |
| Stems export | No | No | Yes |
| Sell sound packs | No | No | Yes |
| Creator badge | No | No | Yes |
| Analytics dashboard | No | No | Yes |
