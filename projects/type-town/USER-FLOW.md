# User Flow: TypeTown

## Critical Paths (Landing → Aha Moment)

TypeTown has three entry points: direct visit, viral speed card link, and private room invite link. Each must reach the aha moment (completing a race) in under 60 seconds.

---

## Flow 1: New Visitor (Direct or Speed Card Link)

### Screen 1: Landing Page (/)
- **Hero:** Large headline — "Race the World. One Word at a Time."
- **Subheading:** "A beautiful typing speed game for people who actually care about their WPM."
- **CTA:** "Play Now — No Account Needed" (large, prominent button)
- **Secondary CTA:** Today's daily challenge WPM leaderboard snippet (top 5 names and WPMs)
- **Below fold:** 3 feature icons — Real-time races / Daily challenge / Share your speed

**User action:** Clicks "Play Now"

### Screen 2: Choose Mode (pre-race lobby)
- **Option A: Quick Race** — "Join the next public room" (auto-joins next available room with 1-7 other players, OR creates a room and waits for up to 8 players)
- **Option B: Daily Challenge** — "Race today's text against everyone" (link to today's challenge room — solo, but compared to leaderboard)
- **Guest username prompt:** "What should we call you?" — simple input, pre-filled with a funny random name (e.g., "FastFingersGoose") — no email required
- Takes 5 seconds to fill out

**User action:** Enters username, clicks "Quick Race"

### Screen 3: Race Lobby (Waiting Room)
- Shows: number of players joined / 8 max ("3 players — waiting for more…")
- Preview of the text they're about to type (dimmed/blurred until race starts)
- Countdown: "Race starts in 10s" (auto-starts if at least 2 players, or after 15s solo)
- Player avatars (color-coded circles with usernames)
- Cancel / Back button

**User action:** Waits (3-10 seconds typical)

### Screen 4: Active Race
- Full-screen typing interface:
  - Text displayed at top (properly formatted with word wrap)
  - Current word highlighted
  - Typed characters shown in green, errors in red
  - Progress bars for all players shown below — animated, color-coded by player
  - Live WPM counter in corner
  - Timer counting up
- No distractions — header collapses, only the race matters

**User action:** Types the passage

### Screen 5: Race Results
- **Aha moment delivery:** Finisher screen with:
  - Place: "1st Place!" or "3rd of 6" with medal/trophy icon (SVG illustration)
  - Stats: WPM (large, prominent), Accuracy %, Time
  - Comparison to all racers (mini leaderboard with all 8 results)
  - Speed card preview (beautiful shareable card with WPM + TypeTown branding)
  - **"Copy Speed Card"** button → copies as PNG to clipboard
  - **"Share on X/Twitter"** button → opens tweet with speed card image
  - Actions: "Rematch" / "New Race" / "Try Daily Challenge" / "Create Account to Save Stats"

**User action:** Shares speed card (viral loop activates) OR creates account

---

## Flow 2: Account Creation (from Results Screen)

### Trigger: "Save Your Stats" prompt on results screen

### Screen 6: Sign Up
- Minimal: Email + Password OR "Continue with Google"
- Pre-filled username from their guest session
- "No spam. No credit card. Cancel anytime."
- After signup → redirects to dashboard (not back to landing page)

### Screen 7: Dashboard (/)
- **Welcome state:** "Welcome, [Username]! Here's your race history."
- Recent races list (last 3 races imported from guest session)
- WPM trend chart (starts sparse — motivates more racing)
- "Play Again" large CTA
- Sidebar: profile, stats, settings, upgrade to Pro

---

## Flow 3: Private Room Invite Link

### Entry: User clicks an invite link → `/room/[room-id]`

### Screen: Room Join
- Shows: "You've been invited to race with [Creator's Name]"
- Room status: "Waiting for [X] more players" or "Race in progress — join as spectator"
- Username prompt (same as Flow 1 Step 2 — guest mode)
- "Join Race" button
- If race started: "Watch Live" option

**Continues to Race Lobby → Active Race → Results (same as Flow 1)**

---

## Flow 4: Daily Challenge

### Entry: Click "Daily Challenge" from landing or dashboard

### Screen: Daily Challenge Room
- Today's text shown (no blurring — they're racing the leaderboard, not others live)
- Shows today's leaderboard (top 20, real-time updated)
- "Your best today:" personal record
- Start Race button → launches single-player race with today's text
- After completion: results show placement in daily leaderboard + speed card for today's challenge

---

## Flow 5: Pro Upgrade

### Trigger: Hitting a Pro-only feature (private room creation, custom text, full history)

### Screen: Upgrade Page
- Feature comparison (Free vs Pro)
- Monthly ($4.99) and Annual ($39/yr — "35% savings") pricing options
- "Start with Pro" → Stripe Checkout (hosted)
- After payment: redirected to dashboard with Pro badge active
- Pro features unlock immediately

---

## Navigation Structure

```
/ (Landing or Dashboard if logged in)
├── /race (Quick race lobby — choose mode)
├── /daily (Daily challenge)
├── /room/[id] (Specific race room)
├── /results/[id] (Race result + speed card)
├── /dashboard (User dashboard — stats, history)
├── /leaderboard (Global all-time leaderboard)
├── /upgrade (Pro pricing page)
├── /settings (Account settings, export, delete)
├── /privacy (Privacy policy)
└── /auth/login + /auth/signup
```

---

## Key UX Principles

1. **30-second rule:** User goes from landing → racing in under 30 seconds (guest mode, no friction)
2. **Speed card first:** The viral share mechanism is on EVERY results screen — can't miss it
3. **No auth wall on play:** Never block racing behind signup — guest mode is always available
4. **Feedback loop:** Every race ends with a result + improvement data + share option
5. **Daily habit hooks:** Daily challenge + daily leaderboard creates a reason to return every day
