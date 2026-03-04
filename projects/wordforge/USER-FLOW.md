# WordForge — User Flow

**Phase 4 completed:** 2026-02-17

---

## Critical User Journey: First-Time Player to Daily Habit

### Flow 1: Discovery → First Game (New Player)

```
[External link / social share / search result]
    ↓
[Homepage / wordforge.io]
    - Cookie consent banner (Accept/Reject — bottom bar, no blocking)
    - Today's puzzle: "WordForge #42"
    - 12-letter forge grid visible immediately (no login wall)
    - If first visit: tutorial overlay (3 steps, dismissible with X)
      Step 1: "Tap letters to build a word"
      Step 2: "Submit to score points — longer words score more!"
      Step 3: "Build from letters in your last word for a combo!"
    ↓
[Game screen — active puzzle]
    - Timer: 90:00
    - Forge: 12 letter tiles
    - Current word display: empty
    - Score: 0
    - Used words: empty
    ↓
[Player taps letters → forms word → submits]
    → Valid word: tile animates, "+N pts" floats, word added to list
    → Invalid word: brief shake, "Not a valid word" toast (fades 1.5s)
    → Duplicate word: "Already used!" toast
    → Combo detected: "+N pts COMBO x1.5" in different color
    ↓
[Timer reaches 0:00]
    - Pulse animation, "Time's up!"
    - Transition to results screen
```

### Flow 2: Results & Sharing

```
[Results screen]
    - Final score (large, animated count-up)
    - "You beat X% of players today" (once leaderboard has enough data)
    - Word count: "You found 9 words"
    - Best word: "LONGEST: HELPER (6 letters, 1,200 pts)"
    - Best combo: "Best combo: 2× (580 pts)"
    - Word breakdown: list of all words + individual scores
    - [Share results] button → copies text to clipboard with success toast
    - [Submit to leaderboard] button → input for display name → submit
    - [Leaderboard] link → today's top 100 scores
    ↓
[Share mechanic]
    - Player copies: "WordForge #42 | 3,840pts | 🟩🟩🟨⬛⬛ | Beat 73% · wordforge.io"
    - Posts to Twitter/X, Discord, iMessage
    - Friend sees it, clicks link → starts at Flow 1
```

### Flow 3: Returning Player (Daily Habit Loop)

```
[Returns to wordforge.io next day]
    - If today's puzzle already completed: "Come back tomorrow! WordForge #43 starts at midnight"
      → Shows countdown timer to next puzzle
      → Shows leaderboard for yesterday's completed puzzle
    - If new day: new puzzle ready
    ↓
[Streak display]
    - "🔥 8 day streak" shown prominently
    - Motivates return visit
    ↓
[Today's puzzle]
    - Same flow as Flow 1 but without tutorial
    - Personal best shown: "Your best: 4,120"
```

### Flow 4: Leaderboard

```
[Leaderboard page at /leaderboard or modal]
    - Today's top 100 scores
    - Player's own rank highlighted (if submitted)
    - Display name + score + word count shown
    - Tab for: Today / Yesterday / All Time top scores
    ↓
[Submit score]
    - Input: "Enter your name for the leaderboard"
    - Submit → name + score stored in Supabase
    - Anonymous: no email/account required
```

### Flow 5: About / Support

```
[/about page]
    - How the game works (full mechanic explanation)
    - FAQ: "Why is [word] not accepted?", "How is the puzzle generated?"
    - "Support WordForge" link → Ko-fi or Stripe payment page
    - Cookie preferences link → re-opens consent modal
```

---

## Key UX Principles

1. **Under 5 seconds to first interaction** — no login, no tutorial skip needed, puzzle is immediately visible
2. **Mobile tap-first** — all primary interactions are tap-based (not keyboard-dependent on mobile)
3. **Feedback every action** — every word submit has immediate visual + score feedback
4. **Tension arc** — timer color shifts (green → yellow → red) builds urgency naturally
5. **The share is the growth** — results screen design prioritizes making the share text look impressive
6. **Streak = retention hook** — streak counter shown prominently, protection sold as value

---

## Screen Inventory

| Screen | Route | Type | Notes |
|--------|-------|------|-------|
| Home / Game | `/` | React SPA (dynamic) | Main game UI |
| Results | `/` (modal/state) | React state | After game completes |
| Leaderboard | `/leaderboard` | React + Supabase | Today/Yesterday tabs |
| About | `/about` | Static page | Game explanation |
| Privacy | `/privacy` | Static page | GDPR required |
| 404 | `*` | Static | Custom illustration |
