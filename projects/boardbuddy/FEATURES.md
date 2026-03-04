# Feature Plan: BoardBuddy

## Must Have (MVP Launch Blockers)

1. **Create Game Room** — Host creates a room with a game name and scoring format (points up, points down, rounds, custom categories). Generates a unique room code and shareable link/QR code.

2. **Join Room via Link/QR** — Guests tap a link or scan a QR code to instantly join. No download, no signup. Enter a display name and color, that's it. Must work in under 10 seconds.

3. **Real-Time Score Sync** — All players see the same live scoreboard on their own devices. When any player updates a score, it appears for everyone instantly via Supabase Realtime subscriptions.

4. **Multiple Scoring Formats** — Support common scoring patterns:
   - **Point tracker:** +/- buttons with custom increment (default 1, 5, 10)
   - **Round-based:** Track scores per round with running totals
   - **Category scoring:** Multiple score categories per player (e.g., Terraforming Mars: TR, Awards, Milestones, Cities, Greenery)

5. **Turn Indicator** — Visual indicator of whose turn it is. Tap to advance the turn. Settles "whose turn is it?" arguments — the #2 game night pain point after score tracking.

6. **Game Summary & Winner** — End-game summary screen with final scores, rankings, and winner announcement. Confetti/celebration animation.

7. **Player Management** — Add/remove players mid-game. Support for player avatars (emoji or color). Reorder player sequence for turn tracking.

8. **Landing Page** — Simple, game-night-themed homepage explaining the product. "Create a Room" CTA. No signup required to start.

9. **PWA / Responsive Design** — Fully responsive (mobile-first). Installable as PWA with offline capability once loaded. Works on any device with a browser.

10. **Cookie Consent Banner** — GDPR-compliant consent for any analytics. Accept/Reject equally visible. No non-essential cookies until consent.

11. **Privacy Policy Page** — Clear, simple privacy policy at `/privacy`. Explains data collection, storage, and deletion.

---

## Should Have (Important, Not Blocking)

1. **Game History** — Saved list of completed games with scores, players, and dates. Requires account creation (optional — can use without account but history won't persist). View past games and who won.

2. **Player Accounts (Optional)** — Sign up with email/Google to save game history, track stats, and create custom game templates. Game rooms work WITHOUT accounts — this is purely optional.

3. **Player Statistics** — Win/loss record per player, per game type. All-time leaderboard across game nights. Favorite games, average scores.

4. **Custom Game Templates** — Create reusable scoring templates for specific games (e.g., "Settlers of Catan" with resource tracking, "Yahtzee" with category scoring). Save and reuse at future game nights.

5. **Timer** — Optional turn timer with configurable duration. Audible alert when time's up. Useful for timed games or to keep games moving.

6. **Sound Effects** — Pleasant sounds for score changes, turn advances, and game completion. Mutable per player.

7. **Undo/Redo** — Undo the last score change (common request — fat fingers happen). Redo if undone by mistake.

---

## Could Have (Post-Launch)

1. **Tournament Brackets** — Create single-elimination, double-elimination, or round-robin tournament structures. Assign players/teams, track progression, auto-advance winners.

2. **Team/Partner Scoring** — Support team-based games (e.g., Bridge, team trivia). Combined scoring for paired/grouped players.

3. **Group Pass (B2B)** — Branded experience for board game cafes. Custom logo/colors, multiple simultaneous rooms, analytics dashboard, QR code signage generator.

4. **Achievement Badges** — Fun achievements for milestones: "First Win," "Hat Trick" (3 wins in a row), "Perfect Score," "Comeback King," etc. Shareable.

5. **Photo Memories** — Take a group photo at game night, attached to the game history. Creates a timeline of game night memories.

6. **Export/Share Results** — Share game results as an image card (Instagram-story-sized) or copy a text summary for group chat.

7. **Dark Mode** — Full dark theme for evening game nights.

---

## Won't Have (Explicitly Out of Scope)

1. **Actual game logic** — BoardBuddy is a scoreboard, not a game engine. We don't implement rules, card draws, or game mechanics. That's what the physical game is for.

2. **In-game chat** — Players are sitting at the same table. Chat would be phone-distraction bloat. Out of scope.

3. **Social feed / public profiles** — This is not a social network. No following, no news feed, no public-facing profiles. Game history is private.

4. **AI features** — No AI question generation, no AI suggestions. Keep it simple, no API costs.

5. **Native mobile apps** — PWA-only for MVP. Native apps are out of scope until proven traction.

6. **Monetization/payments** — Free-only for MVP. Stripe integration for Premium/Group Pass comes post-launch.

7. **Board game database integration** — No BGG API integration for MVP. Game names are free-text, not from a database.
