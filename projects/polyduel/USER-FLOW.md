# User Flow: PolyDuel

## Screens Overview (8 Core Screens)

1. **Landing Page** — hero, CTA buttons, how-it-works
2. **Tutorial** — interactive 30-second onboarding
3. **Main Menu** — play modes, daily challenge, profile
4. **Matchmaking** — finding opponent, countdown
5. **Game Screen** — the actual puzzle gameplay
6. **Match Results** — score, stats, rematch option
7. **Daily Challenge** — today's puzzle + leaderboard
8. **Profile / Stats** — player stats, match history, cosmetics

---

## Primary Flow: New Visitor → First Game (3 clicks to value)

```
1. LANDING PAGE
   └─ User arrives (direct URL, shared link, or search)
   └─ Sees: "Competitive puzzle game. No download. Play now."
   └─ CTA: [Play Now] [Daily Challenge] [How It Works]
   └─ Click: [Play Now]

2. TUTORIAL (first visit only, 30 seconds)
   └─ Interactive mini-puzzle: "Fit the shapes to clear the region"
   └─ 3 guided moves → user completes a clear → satisfying animation
   └─ "Nice! Ready to compete?" → [Start Match] [Practice More]
   └─ Click: [Start Match]

3. MATCHMAKING
   └─ "Finding opponent..." (2-5 second queue)
   └─ Show: opponent's name (or "Guest"), their rank (if any)
   └─ 3-2-1 countdown → match starts

4. GAME SCREEN (1v1)
   └─ Split view: your board (large) | opponent's board (small)
   └─ Game controls: move (swipe/arrow), rotate (tap/up), drop (swipe down/space)
   └─ HUD: score, combo counter, time, lines cleared
   └─ Real-time: see opponent's board updating
   └─ Combos send garbage blocks to opponent
   └─ Match ends when one board overflows (2-5 min typical)

5. MATCH RESULTS
   └─ Winner announcement with animation
   └─ Stats: score, combos, lines cleared, match duration
   └─ Buttons: [Rematch] [New Opponent] [Main Menu]
   └─ Prompt (subtle): "Create account to save your stats"
```

**Aha moment:** Completing the first clear in the tutorial (satisfying animation + sound). Second aha: winning first 1v1 match.

**Clicks to core value:** Landing → Play Now → Tutorial auto-starts → First match = **2 clicks + 30 sec tutorial**

---

## Secondary Flow: Daily Challenge

```
1. MAIN MENU (or LANDING PAGE)
   └─ Click: [Daily Challenge]

2. DAILY CHALLENGE SCREEN
   └─ Today's date prominently displayed
   └─ "Today's Puzzle" with preview
   └─ Global leaderboard (top 50) on the right/below
   └─ Your best score today (if played)
   └─ [Play Today's Challenge] button

3. GAME SCREEN (Solo / Timed)
   └─ Same puzzle for all players
   └─ Timer counting up (or fixed time limit)
   └─ No opponent — pure score attack
   └─ Clear as many regions as possible before board fills

4. DAILY RESULTS
   └─ Your score + rank on today's leaderboard
   └─ "You placed #247 out of 3,412 players today"
   └─ Share button: auto-generates text like "PolyDuel Daily #42: 1,847 pts ⬛⬛🟦🟩🟩 polyduel.io"
   └─ Streak counter: "Day 5 🔥" (requires account)
   └─ [Play Again] (if multiple attempts allowed) | [Back to Menu]
```

---

## Secondary Flow: Friend Challenge (Viral Loop)

```
1. MAIN MENU
   └─ Click: [Challenge a Friend]

2. ROOM CREATION
   └─ Auto-generates a shareable link: polyduel.io/play/abc123
   └─ Show link + copy button + share buttons (WhatsApp, Twitter, copy)
   └─ "Waiting for opponent..."

--- Friend receives the link ---

3. FRIEND CLICKS LINK
   └─ Lands directly in the room (no landing page)
   └─ If first visit: 15-second mini-tutorial (abbreviated)
   └─ "You've been challenged by [PlayerName]!"
   └─ [Accept Challenge]

4. BOTH IN ROOM
   └─ Both players see each other
   └─ 3-2-1 countdown → match starts
   └─ (Same game flow as primary flow steps 4-5)

5. POST-MATCH
   └─ [Rematch] [Share Result] [Challenge Someone Else]
   └─ Share result: "I beat @friend in PolyDuel! 🏆 Challenge me: polyduel.io/play/xyz789"
```

---

## Secondary Flow: Account Creation (Soft Prompt)

```
Account creation is NEVER required, but prompted at natural moments:

TRIGGER 1: After first win
└─ "Nice win! Create an account to save your stats and track your rank."
└─ [Create Account] [Maybe Later]

TRIGGER 2: After 3rd daily challenge
└─ "You're on a 3-day streak! Create an account so you don't lose it."
└─ [Save My Streak] [Not Now]

TRIGGER 3: When clicking cosmetics
└─ "Create an account to unlock and equip cosmetics."
└─ [Sign Up] [Browse Anyway]

ACCOUNT CREATION SCREEN
└─ Email + password (or Google/GitHub OAuth)
└─ Username selection
└─ Auto-migrates guest session data (stats, daily streaks) to the new account
└─ Back to previous screen seamlessly
```

---

## Mobile-Specific Considerations

- **Touch controls:** Swipe left/right to move piece, tap to rotate, swipe down to soft drop, double-tap to hard drop
- **Landscape lock suggestion:** Prompt "Rotate for best experience" but work in portrait too
- **Bottom sheet navigation:** Main menu as bottom sheet on mobile for thumb-reachable buttons
- **Haptic feedback:** Vibrate on clear, combo, and win events (if supported)

---

## Error States

| Scenario | UX Response |
|----------|-------------|
| Opponent disconnects mid-match | "Opponent disconnected. You win!" + full results |
| Player loses connection | 15-second reconnection window. Resume if reconnected. Forfeit if not. |
| Matchmaking timeout (60s) | "No opponents found. Try Daily Challenge while you wait?" |
| WebSocket connection failure | "Connection lost. Retrying..." with auto-reconnect (3 attempts). Then: "Check your internet connection." |
| Daily challenge already completed (if single-attempt) | Show score + leaderboard. "Come back tomorrow for a new challenge!" |
