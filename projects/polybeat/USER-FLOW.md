# PolyBeat — User Flow

## Critical Path: First-Time Player → Daily Challenge → Share

This is the core journey that delivers value and triggers viral growth.

---

### Screen 1: Landing Page (`/`)

**What the user sees:**
- Dark background with animated geometric shapes pulsing subtly
- PolyBeat logo (geometric wordmark) at top
- Hero headline: "Tap the Beat. Share the Score."
- Sub-headline: "A free browser rhythm game with daily challenges. No download. No account."
- Large "Play Now" button (primary CTA, neon accent color)
- Secondary: "Today's Daily Challenge" button
- Below fold: 3-step "How It Works" section with illustrations
- Today's play count: "12,847 beats played today"
- Footer: Privacy Policy, About

**User action:** Clicks "Play Now" or "Today's Daily Challenge"

---

### Screen 2: Mode Selection (`/play`)

**What the user sees:**
- Three large cards side by side (stacked on mobile):
  1. **Quick Play** — "Random seed, play instantly" — icon: lightning bolt
  2. **Daily Challenge** — "Today's shared level. One shot. Global leaderboard." — icon: calendar with star
  3. **Enter Seed** — "Play a specific level code" — input field for seed number
- Difficulty selector below: Easy / Medium / Hard (pill buttons, Medium selected by default)
- Back button to landing page

**User action:** Selects mode and difficulty, clicks "Start"

---

### Screen 3: Pre-Game Countdown (`/play/[seed]`)

**What the user sees:**
- Dark screen with lane layout preview (2 or 4 lanes depending on difficulty)
- Seed code displayed: "Seed #4829371"
- Difficulty badge: "Medium"
- Key/tap mapping shown: "D F J K" on desktop, tap zones highlighted on mobile
- 3-2-1 countdown with pulsing animation
- "Ready?" text fades out as countdown begins

**User action:** Watches countdown, prepares hands

---

### Screen 4: Gameplay (`/play/[seed]` — active state)

**What the user sees:**
- Full-screen game canvas:
  - 4 lanes (or 2 on Easy) with notes falling from top to bottom
  - Hit zone at bottom with pulsing target line
  - Notes are geometric shapes (diamonds, circles, squares) colored by lane
  - Background pulses subtly to the beat
- HUD overlay:
  - Top-left: Score (animated number)
  - Top-center: Combo counter ("x12" with multiplier indicator)
  - Top-right: Accuracy % (live updating)
  - Bottom: Progress bar showing position in the level
- Hit feedback: Perfect/Great/Good/Miss text pops up at hit zone
- Visual effects: hit flashes, combo flame effect at high combos

**User action:** Taps/clicks/presses keys in time with falling notes

**Duration:** 60-90 seconds

---

### Screen 5: Results Screen (`/play/[seed]` — results state)

**What the user sees:**
- Score reveal animation (numbers counting up)
- Final stats card:
  - **Accuracy:** 87.3%
  - **Score:** 14,280
  - **Max Combo:** 47
  - **Perfect / Great / Good / Miss:** 82 / 23 / 12 / 8
  - **Difficulty:** Medium
  - **Seed:** #4829371
- Grade badge: S (95%+), A (85%+), B (75%+), C (65%+), D (<65%)
- If Daily Challenge: **Rank #142** on global leaderboard
- Action buttons:
  - **Share Score** (primary) — generates and copies score card to clipboard
  - **Play Again** (same seed)
  - **New Level** (random seed)
  - **Daily Challenge** (if they haven't done it yet)
  - **View Leaderboard** (daily challenge only)

**User action:** Shares score card, plays again, or tries daily challenge

---

### Screen 6: Share Card (Generated Image)

**What is generated:**
- Dark card with PolyBeat branding
- Performance visualization: geometric pattern unique to their accuracy curve
- Stats: Accuracy %, Combo, Grade, Difficulty
- If Daily: "Daily Challenge #47 — Rank #142"
- Seed code so recipients can play the same level
- URL: polybeat.app
- Designed for Twitter/X, Discord, iMessage — optimized aspect ratio

**User action:** Posts to social media or sends in group chat

---

### Screen 7: Daily Leaderboard (`/leaderboard`)

**What the user sees:**
- Today's date and seed code
- Top 100 players ranked by score
- Each entry: Rank, Player Name (or "Anonymous"), Score, Accuracy, Combo
- Player's own rank highlighted (even if outside top 100)
- Tabs: Today / Yesterday / All-Time Best
- "Play Today's Challenge" CTA if they haven't yet

**User action:** Views rankings, motivated to improve

---

### Screen 8: Privacy Policy (`/privacy`)

**What the user sees:**
- Simple, readable privacy policy
- What data is collected (minimal: game scores, optional account email)
- Cookie usage explanation
- Contact information
- Data deletion instructions

---

## Secondary Flows

### Returning Player (No Account)
1. Opens polybeat.app → Landing Page
2. Clicks "Daily Challenge" → Mode Selection (auto-selects Daily)
3. Plays the daily level → Results
4. Shares score → Score Card
5. Session complete (~3 minutes total)

### Player From Shared Link
1. Receives link: polybeat.app/play/4829371
2. Opens link → Pre-Game Countdown (seed pre-loaded)
3. Selects difficulty → Plays level → Results
4. Sees "Today's Daily Challenge" CTA → Plays daily → Shares

### Seed Sharing Flow
1. Player finishes a level they enjoyed
2. Copies seed code from results screen
3. Pastes in Discord/chat: "Try seed #4829371 on Hard, I dare you"
4. Recipients open polybeat.app/play/4829371
5. They play the exact same level and compare scores

---

## Time to Value

| Step | Time | Cumulative |
|------|------|-----------|
| Open link | 0s | 0s |
| Landing page → Click Play | 3s | 3s |
| Select mode + difficulty | 5s | 8s |
| Countdown | 3s | 11s |
| First note hit (aha moment) | 5s | **16s** |
| Complete first level | 75s | ~90s |
| Share score card | 10s | ~100s |

**Users get their first "aha moment" (hitting a note in time and seeing the visual/audio feedback) within 16 seconds of opening the link.** This is faster than any competing rhythm game.
