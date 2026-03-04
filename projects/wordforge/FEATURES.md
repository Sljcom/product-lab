# WordForge — Feature Planning (MoSCoW)

**Phase 4 completed:** 2026-02-17

---

## Must Have (MVP — Required for Launch)

### Core Gameplay
- **Letter Forge grid** — 12 random letters (seeded by date) displayed as tappable tiles
- **90-second countdown timer** — visible countdown with urgency color shift (yellow → red at 15s)
- **Word submission** — tap letters to form word, submit or hit Enter to validate
- **Dictionary validation** — validate submitted words against an English word list (~170K words)
- **Word length scoring** — 3-letter: 100pts, 4-letter: 200pts, 5-letter: 400pts, 6-letter: 800pts, 7+: 1,600pts
- **Combo multiplier** — if submitted word uses letters from previous submitted word: 1.5× multiplier
- **Real-time score display** — score updates with each valid word, animated "+N" float
- **Used word list** — list of accepted words shown during gameplay
- **Duplicate word rejection** — same word can't be submitted twice

### Daily Puzzle System
- **Date-seeded puzzle generation** — same 12 letters for all players on a given day (seeded by `YYYY-MM-DD` string)
- **1 puzzle per day** — game disabled after completing today's puzzle ("Come back tomorrow!")
- **Puzzle counter** — "WordForge #42" tracks which daily puzzle it is (day since launch)
- **Local puzzle state** — completed puzzle state saved in localStorage (prevent re-playing today)

### Results & Sharing
- **Results screen** — final score, word count, longest word, best combo
- **Score percentile** — "You beat 73% of players today" (requires leaderboard)
- **Share button** — one-click copy of results as text art to clipboard
  - Format: "WordForge #42 | 3,840pts | 🟩🟩🟨⬛⬛ | Beat 73%"
- **Word breakdown** — results screen shows all submitted words with individual scores

### Leaderboard
- **Daily leaderboard** — top 100 players for today's puzzle (by score)
- **Score submission** — anonymous leaderboard (display name only, no account required)
- **Player ranking** — show player's rank vs. total submissions

### Core UX
- **Mobile-first tap interface** — large letter tiles (min 44×44px), no keyboard required
- **Desktop keyboard support** — type letters to build words (keyboard accessibility)
- **Timer visual progress bar** — bar depletes over 90s alongside numeric countdown
- **Letter tile used state** — tiles visually dim when used in current word, reset after submit
- **Invalid word feedback** — brief shake animation + "Not a valid word" message
- **Cookie consent banner** — GDPR compliant Accept/Reject with equal prominence
- **Privacy policy page** — at /privacy
- **No account required** — core game playable without registration

### Technical Requirements
- **Word dictionary** — MIT-licensed English dictionary (TWL06 or SOWPODS) bundled as static JSON
- **Supabase leaderboard** — anonymous score submission (name + score + timestamp + puzzle day)
- **localStorage persistence** — today's completed state, personal best scores, streak

---

## Should Have (Important, Adds Value)

- **Streak counter** — "7 day streak 🔥" shown on results and persistent display
- **Personal best** — track user's best score ever (localStorage)
- **Tutorial overlay** — first-time visitor sees a 3-step animated tutorial (dismissible)
- **Hard mode** — no letter highlighting (which letters remain available not shown) — togglable setting
- **Keyboard shortcut help** — tooltip showing keyboard controls on desktop
- **About page** — /about with game mechanics explanation and tip jar link
- **Share as image** — generate a PNG of results card (vs. text-only share)

---

## Could Have (Post-MVP Nice-to-Haves)

- **WordForge+ subscription** — $2.99/mo, ad-free + streak protection + archive access
- **Google AdSense** — tasteful banner ads on results/share page for free users
- **Archive mode** — replay past WordForge puzzles (Plus tier feature)
- **Stats dashboard** — 30/90-day score trend graph, letter frequency analysis (Plus tier)
- **Leaderboard badge** — Plus subscribers get gold "+" on leaderboard
- **Dark mode** — CSS theme toggle (system preference respected)
- **Sound effects** — satisfying "ping" on valid word, "buzz" on invalid, combo "whoosh"
- **Challenge mode** — non-daily puzzles that can be played any time

---

## Won't Have (Explicitly Out of Scope for MVP)

- Multiplayer / real-time competition (adds backend complexity, kills viral simplicity)
- User accounts / authentication (adds friction, against the "no signup" UX philosophy)
- Mobile app (React web is sufficient; native app is post-MVP if warranted)
- AI-generated hints (latency and cost not justified at MVP)
- Push notifications (requires service worker complexity, app store presence)
- Custom puzzle creation (out of scope — daily puzzle is the format)
- Paid advertising / user acquisition campaigns (viral only for MVP)

---

## GDPR / Privacy Checklist

- [x] Cookie consent banner (Accept/Reject equally prominent)
- [x] No analytics cookies without consent
- [x] localStorage used only for functional game state (streak, score, completion) — not tracking
- [x] Leaderboard submissions: name is user-provided display name, no email required
- [x] Privacy policy page at /privacy
- [x] No third-party tracking or ad scripts loaded without consent
- [x] No user accounts = minimal PII collected
- [x] Supabase leaderboard: stores display_name, score, puzzle_day only — no email, no IP stored
