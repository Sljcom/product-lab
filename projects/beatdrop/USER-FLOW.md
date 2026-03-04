# BeatDrop — User Flows

> Browser-based collaborative beat maker & music game

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Flow 1: First-Time Guest — Landing → First Beat

**Goal:** A new visitor makes their first beat within 60 seconds of landing.

### Screens

1. **Landing Page** (`/`)
   - Hero with animated mini-sequencer demo (click to interact)
   - Headline: "Make beats with friends — no downloads, no skills needed"
   - Primary CTA: "Start Making Beats" (large, pulsing)
   - Below: How It Works (Tap → Jam → Share), Featured Beats, Pricing
   - Navigation: Logo, "Make Beats" (CTA), "Explore" (feed), "Pricing", "Sign In"

2. **Beat Editor** (`/make`)
   - Full-screen step sequencer grid (4 tracks × 16 steps)
   - Track labels: Kick, Snare, Hi-Hat, Melody (with instrument icons)
   - Playback controls bar at bottom: Play/Pause, Stop, BPM slider, Volume
   - Sound kit selector dropdown at top-left
   - Toolbar at top-right: Save, Export, Share, Jam Room, Daily Challenge
   - Guest badge: "Playing as Guest — Sign up to save more beats"
   - Grid cells light up on tap with satisfying color pulse animation
   - Playhead sweeps left-to-right during playback with smooth glow

3. **Save Modal** (triggered on first save)
   - "Name your beat" input field
   - Save button
   - Note: "Guest saves: 3 remaining. Sign up for unlimited saves."
   - Saved beats appear in a collapsible left sidebar panel

4. **Export Modal** (triggered on export)
   - Export format: MP3 (free, watermarked) / Video (free, watermarked)
   - Preview clip plays inline
   - Download button
   - Share buttons: Copy link, TikTok, Instagram, Twitter/X
   - Upgrade prompt: "Remove watermark with Pro — $3.99/mo"

### State Transitions
- `Landing → Click CTA → Editor` (no auth required)
- `Editor → Tap grid → Audio plays` (instant, no loading)
- `Editor → Press Play → Playhead animates, loop plays`
- `Editor → Save → Save Modal → Saves to localStorage`
- `Editor → Export → Export Modal → Downloads MP3/MP4`
- `Editor → Sign Up nudge → Auth Modal (stays in editor)`

### Aha Moment
The user taps 3-4 cells, hits play, and hears a beat they created. This should happen within 15 seconds of reaching the editor. The grid lighting up + the audio feedback creates an immediate "I made that!" moment.

---

## Flow 2: Multiplayer Jam Session

**Goal:** User creates or joins a jam room and collaborates in real-time.

### Screens

1. **Jam Room Browser** (`/jam`)
   - List of public jam rooms: room name, host, player count (e.g., "2/4"), BPM, kit
   - "Create Room" button at top
   - "Join by Code" input field
   - Filter/sort: by genre/kit, by player count, newest

2. **Create Room Modal**
   - Room name input
   - Select sound kit
   - Set BPM
   - Public/Private toggle (Private = Pro only, shows lock icon)
   - "Create & Start Jamming" button
   - Generates room code for sharing

3. **Jam Room** (`/jam/:roomId`)
   - Same step sequencer grid as editor, but with 4 track rows colored per player
   - Player panel (left sidebar or top bar): shows 2-4 players with avatars, names, track assignment
   - "Your track" highlighted — you can only edit your assigned track
   - Other players' edits appear in real-time (cells light up with their color)
   - Shared playback controls (host controls BPM, play/stop)
   - Chat panel (collapsible right sidebar): simple text chat
   - Room info bar: room name, room code (copy button), player count
   - Leave Room button
   - Host badge on the host's avatar
   - "Invite" button: copies room link / shows QR code

4. **Room Closed Screen**
   - "This jam session has ended"
   - Option to save the final beat to your collection
   - "Start a New Room" / "Back to Browser" buttons

### State Transitions
- `Jam Browser → Create Room → Room (as host, assigned Track 1)`
- `Jam Browser → Join Room → Room (assigned next available track)`
- `Room → Player joins → Track assignment animation`
- `Room → Edit your track → Real-time sync to all players`
- `Room → Host leaves → Next player becomes host`
- `Room → All leave → Room closes, beat can be saved`
- `Room → Save beat → Saves collaborative beat to your account`

### Error States
- **Room full (4/4 players):** "This room is full. Try another room or create your own."
- **Room not found:** "Room not found. It may have closed. Browse open rooms?"
- **Connection lost:** "Reconnecting..." with auto-retry. After 10s: "Connection lost. Save your beat?"
- **Host kicked you:** "You were removed from this room." Redirects to jam browser.

---

## Flow 3: Daily Challenge

**Goal:** User completes today's challenge and competes on the leaderboard.

### Screens

1. **Challenge Banner** (displayed on Editor page)
   - Top banner: "Today's Challenge: Make a beat with only kick and melody — no snare or hi-hat!"
   - Timer: "23h 14m remaining"
   - "Accept Challenge" button → switches editor to challenge mode

2. **Challenge Mode Editor** (`/make?challenge=today`)
   - Same editor but with constraints applied:
     - Disabled tracks are grayed out and non-interactive
     - Step limit shown if applicable
     - BPM range enforced if applicable
   - Challenge info panel: rules, constraint descriptions
   - Submit button (replaces normal save): "Submit to Challenge"
   - Beat must be played at least once before submission

3. **Challenge Submit Confirmation**
   - Preview playback of submitted beat
   - "Submit" / "Keep Editing" buttons
   - Warning: "You can only submit once per challenge"

4. **Challenge Feed** (`/challenges`)
   - Today's challenge at top with countdown timer
   - Grid of submitted beats — play inline, vote (upvote only)
   - Leaderboard: top 10 by votes
   - Your submission highlighted if you entered
   - Past challenges browser (yesterday, last week, etc.)
   - Streak counter: "7-day streak!" with flame icon

### State Transitions
- `Editor → Accept Challenge → Challenge Mode (constraints applied)`
- `Challenge Mode → Create beat → Submit → Challenge Feed`
- `Challenge Feed → Play beats → Vote on favorites`
- `Challenge Feed → Past challenges → Browse historical submissions`

### Error States
- **Already submitted today:** "You've already submitted today's challenge. Come back tomorrow!"
- **Constraint violation:** Real-time — disabled tracks can't be tapped. Prevented at UI level.

---

## Flow 4: Community Feed — Browse, Vote, Remix

**Goal:** User discovers beats from the community, votes, and remixes one.

### Screens

1. **Community Feed** (`/explore`)
   - Grid/list of published beats — each card shows:
     - Beat name, creator name + avatar
     - Kit used, BPM
     - Vote count, play count
     - Mini grid visualization (static thumbnail of the pattern)
   - Inline play button on each card — plays beat without navigating away
   - Sort tabs: Trending, Newest, Most Popular
   - Search bar (by beat name, creator name)

2. **Beat Detail Modal** (overlay on feed)
   - Full-size grid visualization (static, not editable)
   - Playback controls
   - Creator profile link
   - Vote button (upvote)
   - Action buttons: "Remix This Beat", "Share", "Report"
   - If remixed: "Remixed from [original] by [creator]" attribution

3. **Remix Editor** (`/make?remix=beatId`)
   - Standard editor pre-loaded with the beat's pattern
   - Banner: "Remixing '[Beat Name]' by [Creator]"
   - All cells editable — it's now your beat to modify
   - Save creates a new beat with remix attribution

### State Transitions
- `Feed → Click beat → Beat Detail Modal`
- `Feed → Play button → Inline playback (no navigation)`
- `Beat Detail → Remix → Editor pre-loaded with pattern`
- `Beat Detail → Vote → Upvote count updates`
- `Beat Detail → Share → Share modal (link, social buttons)`
- `Remix Editor → Save → New beat created with attribution`

### Error States
- **Empty feed:** "No beats yet. Be the first to publish!" with illustration + "Make a Beat" CTA
- **Beat deleted:** "This beat is no longer available." with "Explore Other Beats" link
- **Already voted:** Vote button disabled/toggled (can unvote)

---

## Flow 5: Authentication & Account

**Goal:** User signs up, manages their profile, and accesses account features.

### Screens

1. **Auth Modal** (overlay, triggered from Sign In or feature limit)
   - Tab toggle: Sign In / Sign Up
   - Sign up: email + password + display name
   - Sign in: email + password
   - Google OAuth button: "Continue with Google"
   - "Forgot password?" link
   - Terms of service + Privacy policy links
   - Closes on success — user stays on current page

2. **Profile Page** (`/profile/:username`)
   - Display name, avatar (Dicebear), join date
   - Stats: beats created, total votes received, challenge streak, rooms hosted
   - Published beats grid (user's public beats)
   - Follow/Unfollow button (for other users' profiles)

3. **Settings Page** (`/settings`)
   - Account section: change display name, email, password
   - Subscription section: current plan, upgrade/downgrade, billing history
   - Data section: "Export My Data" (JSON download), "Delete Account" (with confirmation)
   - Preferences: default BPM, default kit, theme
   - Cookie preferences: manage consent settings

4. **My Beats Page** (`/my-beats`)
   - List of all saved beats (private + published)
   - Each beat: name, date, BPM, kit, status (draft/published)
   - Actions: edit, publish/unpublish, delete, export
   - Sort: newest, oldest, most votes

### State Transitions
- `Any page → Sign In → Auth Modal → Authenticated (stays on page)`
- `Auth Modal → Sign Up → Email verification → Authenticated`
- `Auth Modal → Google → OAuth flow → Authenticated`
- `Settings → Delete Account → Confirmation modal → Account deleted → Landing page`
- `Settings → Export Data → JSON download`
- `My Beats → Edit → Editor with beat loaded`
- `My Beats → Publish → Beat appears in Community Feed`

### Error States
- **Invalid credentials:** "Incorrect email or password. Try again."
- **Email already exists:** "An account with this email already exists. Sign in instead?"
- **Weak password:** "Password must be at least 8 characters."
- **Network error during auth:** "Couldn't connect. Check your internet and try again."
- **Account deletion failure:** "Something went wrong. Please try again or contact support."

---

## Flow 6: Pricing & Upgrade

**Goal:** Free user upgrades to Pro or Creator tier.

### Screens

1. **Pricing Page** (`/pricing`)
   - 3 tier cards side-by-side: Free, Pro ($3.99/mo), Creator ($7.99/mo)
   - Feature comparison table below cards
   - Annual pricing toggle: monthly vs yearly (show savings)
   - "Start Free" / "Upgrade to Pro" / "Go Creator" CTAs
   - FAQ section: billing questions

2. **Upgrade Prompt** (contextual, inline)
   - Appears when free user hits a limit (4th save, premium kit, private room)
   - Minimal modal: "Unlock [feature] with Pro — $3.99/mo"
   - "Upgrade" / "Not Now" buttons (equally visible)
   - Feature preview: shows what they'd get

3. **Checkout** (Stripe Checkout — external)
   - Redirects to Stripe for payment
   - Returns to `/settings` with success/cancel status

### State Transitions
- `Free limit hit → Upgrade Prompt → Pricing Page or Stripe Checkout`
- `Pricing Page → Select Tier → Stripe Checkout → Success → Settings (Pro active)`
- `Settings → Manage Subscription → Stripe Customer Portal`

### Error States
- **Payment failed:** "Payment couldn't be processed. Please try a different card."
- **Already subscribed:** Redirect to settings with current plan info

---

## Screen Inventory

| # | Screen | Route | Auth Required? |
|---|--------|-------|----------------|
| 1 | Landing Page | `/` | No |
| 2 | Beat Editor | `/make` | No (guest mode) |
| 3 | Jam Room Browser | `/jam` | No (browse), Yes (create) |
| 4 | Jam Room | `/jam/:roomId` | No (join public) |
| 5 | Community Feed | `/explore` | No |
| 6 | Daily Challenges | `/challenges` | No (browse), Yes (submit) |
| 7 | Profile Page | `/profile/:username` | No (public) |
| 8 | My Beats | `/my-beats` | Yes |
| 9 | Settings | `/settings` | Yes |
| 10 | Pricing | `/pricing` | No |
| 11 | Privacy Policy | `/privacy` | No |
| 12 | Terms of Service | `/terms` | No |
| 13 | 404 Not Found | `*` | No |

**Modals (overlay, no route change):**
- Auth Modal (Sign In / Sign Up)
- Save Modal
- Export Modal
- Create Room Modal
- Beat Detail Modal
- Upgrade Prompt
- Delete Account Confirmation
- Cookie Consent Banner
