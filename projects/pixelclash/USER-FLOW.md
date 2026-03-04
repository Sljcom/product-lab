# User Flow: PixelClash

> Step-by-step user journeys through the core product

**Date:** 2026-02-17
**Phase:** 4 -- Design & Feature Planning

---

## Flow Overview

PixelClash has five primary user flows. Each is mapped screen-by-screen with the actions available on each.

| Flow | Entry Point | Core Path | Goal |
|------|------------|-----------|------|
| **1. First Visit & Quick Match** | Landing page | Land -> Play as guest -> Match -> Result | Get to "aha moment" in under 2 minutes |
| **2. Returning Player Session** | Home (logged in) | Home -> Quick Match / Daily Challenge | Repeat engagement loop |
| **3. Profile & Progression** | Profile page | View rank, history, gallery | Track growth and show off |
| **4. Daily Challenge** | Home / Challenge tab | View prompt -> Draw -> Submit -> See results | Daily retention anchor |
| **5. Gallery Browsing** | Gallery tab | Browse art -> Vote -> View profiles | Passive engagement + community |

---

## Flow 1: First Visit & Quick Match (New User)

This is the most critical flow. A new user must go from landing page to their first completed match in under 2 minutes. Every second of friction is a lost user.

### Screen 1: Landing Page (`/`)

**What the user sees:**
- Hero section with animated pixel art duel showcase (two canvases being drawn on simultaneously, timer counting down)
- Headline: "60-Second Pixel Art Duels"
- Subheadline: "No drawing skill needed. Just click colored squares. The crowd votes."
- Two prominent CTAs:
  - **"Play Now"** (primary, large) -- starts a match as guest immediately
  - **"Sign Up"** (secondary) -- create an account first
- Below the fold: how it works (3-step visual), sample gallery art, current active player count
- Footer: links to Privacy Policy, Terms of Service, About

**Actions:**
- Click "Play Now" -> proceeds to matchmaking as guest (Flow 1 continues)
- Click "Sign Up" -> opens signup modal (email/password or OAuth via Google/Discord/GitHub)
- Scroll down -> see features, how it works, gallery preview
- Cookie consent banner is visible at bottom on first visit

**Design notes:**
- The animated pixel art showcase is the hook -- it should demonstrate the game in 5 seconds without reading any text
- "Play Now" must be above the fold on mobile
- No signup wall -- the game must be playable immediately

---

### Screen 2: Matchmaking (`/play`)

**What the user sees:**
- Full-screen matchmaking overlay with a "Finding opponent..." message
- Animated pixel art loading indicator (e.g., a pixel hourglass or sword clash animation)
- Cancel button to return to landing

**Timing logic:**
1. Search for a human opponent (0-10 seconds)
2. If no human found after 10 seconds, silently pair with AI opponent
3. Match begins immediately once paired

**What happens next:**
- Opponent found -> transition to match screen with a "VS" reveal animation showing both player names/avatars

**Design notes:**
- Maximum wait time must feel like 5-10 seconds, never longer
- The loading animation should be charming and on-brand (pixel-styled)
- Display a tip or fun fact during the wait ("Did you know? A 16x16 canvas has 256 pixels -- that's enough to make a masterpiece!")

---

### Screen 3: Match -- Prompt Reveal (`/play/match/[id]`)

**What the user sees:**
- Full-screen dramatic prompt reveal: the word/phrase appears letter-by-letter in large pixel-art-styled text with a sound effect
- Both player names displayed at the top with a "VS" between them
- 3-second countdown after prompt reveal: "3... 2... 1... DRAW!"

**What happens next:**
- Countdown finishes -> canvas editor activates, 60-second timer starts

**Design notes:**
- The prompt reveal builds anticipation -- it should feel like a game show moment
- Sound effects are important (can be toggled off in settings)
- The 3-second buffer gives players time to think before drawing starts

---

### Screen 4: Match -- Drawing Phase (`/play/match/[id]`)

**What the user sees:**
- **Canvas** (center) -- 16x16 pixel grid, takes up the majority of the screen
- **Color palette** (bottom on mobile, side on desktop) -- 16 colors displayed as clickable swatches, currently selected color highlighted
- **Tool bar** (top or side) -- pencil, eraser, fill bucket, eyedropper, undo, redo
- **Timer** (top, prominent) -- 60-second countdown. Changes color at 30s (yellow), 10s (red), pulses at 5s
- **Prompt** (top) -- the drawing prompt is always visible
- **Opponent indicator** -- a small "Opponent is drawing..." indicator (no view of their canvas)

**Actions:**
- Tap/click on canvas cells to place pixels with the selected color
- Tap a color swatch to change the active color
- Tap tool buttons to switch tools
- Undo/redo buttons (or keyboard shortcuts Z/X on desktop)
- Toggle grid lines on/off

**Mobile-specific:**
- Pinch to zoom into the canvas
- Drag to pan when zoomed in
- Tap to place a pixel (not drag -- drag is pan)
- Color palette scrolls horizontally if needed

**Desktop-specific:**
- Keyboard shortcuts: 1-9/0 for first 10 colors, Z for undo, X for redo, G for grid toggle, E for eraser, B for bucket fill, P for pencil
- Hover preview -- shows a ghost of the pixel before placing
- Right-click to pick color from canvas (eyedropper)

**What happens next:**
- Timer reaches 0 -> canvases lock, transition to reveal phase
- Player cannot submit early -- must wait for timer (prevents meta-gaming of rushing)

**Design notes:**
- The canvas must be the star -- everything else is secondary UI
- Timer should create tension without causing panic (visual + optional audio cues)
- Tool icons should be pixel-art styled to match the aesthetic

---

### Screen 5: Match -- Reveal & Voting Phase (`/play/match/[id]`)

**What the user sees:**
- Both canvases displayed side-by-side (or stacked on mobile) with a dramatic unveil animation (curtain pull, pixel dissolve, or slide-in)
- The prompt displayed above both artworks
- Player names and rank badges below each artwork
- **Vote buttons** -- "Vote Left" and "Vote Right" (or tap on the preferred artwork)
- **Vote timer** -- 15-second window for voting
- **Live vote counter** -- shows votes accumulating in real-time (bar chart or tug-of-war visual)
- **Spectators** see both artworks and can vote. Players themselves cannot vote on their own match.

**Actions:**
- Spectators and the system (AI votes at launch to pad numbers) vote for one of the two artworks
- Voters tap/click on the artwork they think better represents the prompt
- Cannot change vote once cast

**What happens next:**
- 15-second vote window closes -> transition to results

**Design notes:**
- The reveal must feel dramatic -- this is the climax of each match
- The live vote counter creates excitement as votes come in
- Side-by-side layout on desktop, stacked (swipeable) on mobile

---

### Screen 6: Match -- Results (`/play/match/[id]/results`)

**What the user sees:**
- **Winner announcement** -- large, celebratory animation for the winner (confetti, pixel explosion, rank-up glow). Loser gets a graceful "Good game" message.
- **Vote tally** -- final score (e.g., "8 - 4")
- **Both artworks** displayed with their vote counts
- **XP and rank points earned** -- animated counter showing "+25 XP", "+25 RP" (or "-15 RP" for loss)
- **Rank progress bar** -- shows progress toward next rank tier with the new points added
- **Action buttons:**
  - "Play Again" (primary) -- immediately queue for another match
  - "Save to Gallery" -- save this artwork to personal gallery
  - "Share" -- share match result to social media or as image download
  - "View Opponent Profile" -- see the opponent's profile and art

**Guest-specific:**
- After 3 matches as guest, a non-intrusive prompt appears: "Create a free account to save your rank and art"
- Account creation modal with Google/Discord/GitHub OAuth (one-tap) and email/password option
- Guest match history is preserved and linked to the new account

**What happens next:**
- "Play Again" -> back to Screen 2 (matchmaking)
- "Save to Gallery" -> artwork added to profile gallery
- Close/navigate away -> return to home

**Design notes:**
- Winner celebration should feel genuinely rewarding -- the dopamine hit is key to retention
- "Play Again" must be the most prominent action -- the goal is to chain matches
- XP/rank animations should be satisfying (number ticker, progress bar filling)

---

## Flow 2: Returning Player Session (Logged In)

### Screen: Home Dashboard (`/`)

**What the user sees (logged in):**
- **Welcome back** header with player name, rank badge, and current level
- **Quick actions row:**
  - "Quick Match" (primary CTA)
  - "Daily Challenge" (with completion status indicator)
  - "Practice" (solo mode, no opponent)
- **Daily challenge preview** -- today's prompt and constraint, with a "Start" button. Shows "Completed" badge if already done.
- **Activity feed** -- recent matches (win/loss, art thumbnails), recent gallery votes received, rank changes
- **Season progress** -- battle pass tier progress bar (if battle pass is active)
- **Navigation:**
  - Mobile: bottom tab bar with icons for Home, Play, Gallery, Profile, Shop
  - Desktop: top navigation bar with the same links, plus a search bar for finding players

**Actions:**
- Tap "Quick Match" -> matchmaking (Flow 1, Screen 2)
- Tap "Daily Challenge" -> daily challenge flow (Flow 4)
- Tap "Practice" -> solo canvas with timer but no opponent or voting
- Tap any match in activity feed -> match details/replay
- Navigate via tab bar or top nav

---

## Flow 3: Profile & Progression

### Screen: Profile Page (`/profile` or `/profile/[username]`)

**What the user sees:**
- **Profile header:**
  - Avatar (generated from player's highest-voted artwork, or default pixel art avatar)
  - Display name
  - Rank badge (large, prominent) with current tier name
  - Level and XP bar
  - Stats row: total matches, wins, losses, win rate, best streak
  - Join date
  - Equipped cosmetics: current palette name, frame style, title
- **Tabs:**
  - **Gallery** (default) -- grid of all the player's pixel art, sorted by most recent. Each piece shows prompt, vote count, and date.
  - **Match History** -- list of matches with opponent, result, art thumbnails, date
  - **Achievements** -- badges and milestones earned (first win, 10-win streak, reached Gold, etc.)
- **Actions (own profile):**
  - Edit profile (change display name, avatar)
  - Settings gear icon -> account settings
- **Actions (other player's profile):**
  - "Challenge" button -> send a duel invite
  - "Follow" -> get notified when they post new art
  - View their gallery and stats

### Screen: Settings Page (`/settings`)

**What the user sees:**
- **Account section:**
  - Change display name
  - Change email
  - Change password
  - Connected accounts (Google, Discord, GitHub) -- connect/disconnect
- **Preferences section:**
  - Sound effects: on/off
  - Music: on/off
  - Grid lines default: on/off
  - Theme: dark (default) / light
- **Privacy section:**
  - Cookie preferences (manage consent -- links to consent modal)
  - Export my data (download as JSON)
  - Delete my account (with confirmation modal explaining what will be deleted)
- **About section:**
  - Links to Privacy Policy (`/privacy`), Terms of Service (`/terms`)
  - App version

---

## Flow 4: Daily Challenge

### Screen: Daily Challenge Page (`/challenge`)

**What the user sees:**
- **Today's challenge card:**
  - Prompt (e.g., "Sunset")
  - Constraint (e.g., "Warm colors only -- use max 4 colors")
  - Time remaining in the 24-hour window
  - Number of submissions so far
  - "Start Challenge" button (or "Completed" badge if already submitted)
- **Previous challenges** -- scrollable list of past daily challenges with winning submissions shown as thumbnails
- **Streak tracker** -- current daily streak count, next milestone reward, streak calendar (last 30 days)

**Actions:**
- Tap "Start Challenge" -> canvas editor opens with the challenge constraints applied (e.g., restricted palette if the constraint limits colors)
- Player draws their submission, presses "Submit" when done (or the timer expires if there is a time constraint)
- After submission -> sees their entry in the challenge gallery with other submissions
- Can vote on other submissions (one vote per submission, cannot vote for own)

### Screen: Challenge Drawing (`/challenge/draw`)

**What the user sees:**
- Same canvas editor as the match drawing phase, but with:
  - Challenge prompt displayed prominently
  - Constraint applied (e.g., reduced palette, shorter timer)
  - No opponent -- solo drawing
  - "Submit" button (available anytime) instead of a forced timer
  - Optional timer if the challenge has a time constraint

**Actions:**
- Draw pixel art
- Tap "Submit" to finalize and submit to the challenge gallery
- Tap "Cancel" to abandon (with confirmation)

### Screen: Challenge Results (`/challenge/results/[date]`)

**What the user sees (after 24h):**
- Top 10 submissions displayed in a ranked grid
- Winner highlighted with a special frame/badge
- Community vote totals shown
- XP rewards for participation (+25) and placement (top 10: +10 bonus, winner: +50 bonus)
- Option to share results

---

## Flow 5: Gallery Browsing

### Screen: Gallery Page (`/gallery`)

**What the user sees:**
- **Gallery grid** -- masonry or uniform grid layout of pixel art pieces
- **Sort/filter bar:**
  - Sort: Trending (default), Newest, Most Voted, All Time Best
  - Filter by prompt category: All, Animals, Food, Nature, Fantasy, Abstract, etc.
  - Filter by time: Today, This Week, This Month, All Time
  - Filter by rank: All, Bronze, Silver, Gold, Platinum, Diamond, Master
- **Each art card shows:**
  - The pixel art (rendered at display size, crisp pixel scaling)
  - Prompt text
  - Artist name + rank badge
  - Vote count (upvote icon + number)
  - Timestamp (relative: "2h ago", "yesterday")
- **Infinite scroll** -- loads more as user scrolls down

**Actions:**
- Tap the upvote button on any art card to vote (+1 XP to the artist)
- Tap the art card to expand it to a detail view
- Tap the artist name to visit their profile

### Screen: Art Detail View (`/gallery/[art-id]`)

**What the user sees:**
- Large render of the pixel art (scaled up with crisp pixel rendering)
- Prompt and match context (who it was against, the vote result if from a match)
- Artist profile card (name, rank, avatar)
- Full vote count
- "Watch Replay" button (Could Have -- deferred, placeholder only in MVP)
- **Action buttons:**
  - Upvote (if not already voted)
  - Share (social media, copy link, download image)
  - Report (flag inappropriate content -- opens report modal)

---

## Navigation Structure

### Mobile (Bottom Tab Bar)

```
[Home]  [Play]  [Challenge]  [Gallery]  [Profile]
  o       o        o           o          o
```

- **Home** -- dashboard with activity feed, quick actions
- **Play** -- quick match entry point (tap = instant matchmaking)
- **Challenge** -- today's daily challenge
- **Gallery** -- community art browser
- **Profile** -- own profile, stats, settings

### Desktop (Top Navigation Bar)

```
[Logo]  Home  Play  Challenge  Gallery  Shop  |  [Search]  [Notifications]  [Avatar/Profile]
```

- Same sections as mobile, plus Shop is promoted to top nav on desktop
- Search bar for finding players by name
- Notification bell for: match invites, gallery votes received, daily challenge reminders, rank-up alerts
- Avatar dropdown: Profile, Settings, Logout

---

## Authentication Screens

### Sign Up Modal

**Triggered by:** "Sign Up" button on landing page, or guest-to-account prompt after 3 matches

**What the user sees:**
- Modal overlay (not a full page redirect -- keeps context)
- Options:
  - "Continue with Google" (OAuth, one-tap)
  - "Continue with Discord" (OAuth)
  - "Continue with GitHub" (OAuth)
  - Divider: "or"
  - Email + password form (email, password, confirm password)
  - Display name field
- Checkbox: "I agree to the Terms of Service and Privacy Policy" (links open in new tab)
- "Sign Up" button

### Log In Modal

**Triggered by:** "Log In" link (in header on desktop, in profile tab on mobile)

**What the user sees:**
- Same OAuth options as signup
- Email + password form
- "Forgot password?" link -> sends reset email via Supabase Auth
- "Don't have an account? Sign Up" link

---

## Error & Edge Case Screens

### 404 Not Found (`/*`)

- Custom pixel-art-themed 404 page with a lost pixel character illustration
- "This page doesn't exist. Maybe it was never drawn."
- Link back to home

### Connection Lost (In-Match)

- If a player's connection drops during a match, show a "Reconnecting..." overlay with a 15-second timeout
- If reconnection fails, the match is forfeited (opponent wins by default)
- The disconnected player sees: "Connection lost. Your opponent wins this round. Better luck next time!"

### No Matches Available (Edge Case)

- If the AI backfill system somehow fails, show: "Servers are busy. Try a Daily Challenge while you wait!"
- CTA to daily challenge

### Empty States

- **Empty gallery (new user):** Pixel art illustration of a blank canvas with a paint brush. "Your gallery is empty. Win some duels to fill it up!" CTA: "Play Now"
- **Empty match history:** "No matches yet. Time to start your pixel art journey!" CTA: "Quick Match"
- **No daily challenge submissions:** "Be the first to submit today's challenge!" CTA: "Start Challenge"

---

## Key UX Principles Applied

1. **Time to first match: under 60 seconds.** Landing page -> "Play Now" -> matchmaking (10s) -> prompt reveal (3s) -> drawing. Total: ~15 seconds to first interaction.

2. **No signup wall.** The game is playable immediately as a guest. Signup is prompted naturally (after 3 matches or when the user wants to save something).

3. **One primary action per screen.** Every screen has one obvious thing to do. The canvas screen is about drawing. The results screen is about playing again. The gallery is about browsing and voting.

4. **Match chaining.** "Play Again" is always the most prominent action after a match. The goal is to make it effortless to chain 5-10 matches in a row.

5. **Mobile-first, desktop-enhanced.** Every flow works on a phone first. Desktop adds keyboard shortcuts, larger canvases, and side-by-side layouts.

6. **Progressive disclosure.** New users see: Play, Gallery, Profile. Returning users see: Daily Challenge, Battle Pass, Shop, Match History. Features reveal themselves as the player engages more deeply.
