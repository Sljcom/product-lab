# Feature Plan: PolyDuel

## Must Have (MVP Launch Blockers)

1. **Core Puzzle Engine** — The geometric pattern-matching game mechanic itself. Players fit falling polyomino shapes onto a grid to complete rows/patterns for points. Original mechanics distinct from Tetris: shapes are polyominoes (2-5 cells), clearing is based on completing rectangular regions rather than just rows. Combo system rewards consecutive clears. This is the product — without it, nothing exists.

2. **1v1 Versus Mode** — Real-time head-to-head matches via WebSocket. Two players play simultaneously; clearing combos sends "garbage" (blocked cells) to the opponent's board. First player whose board overflows loses. Quick matchmaking (random opponent from queue). Match duration: 2-5 minutes. This is the competitive hook — the reason people come back.

3. **Daily Challenge Mode** — One new puzzle per day, same for all players. Players compete for the highest score on a time-limited board. Global leaderboard for each day. Can be played without an account (guest). This is the retention mechanic — creates a Wordle-like daily habit loop. Also serves as the entry point for casual/non-competitive players (Persona: Tomoko, Kevin).

4. **Guest Play (No Login Wall)** — Full gameplay access without creating an account. Guest session persists via sessionStorage. Account creation is optional and unlocks: persistent stats, leaderboard entries, cosmetics, ranked mode. Critical for viral growth — any shared link must lead to instant play.

5. **Responsive Mobile Controls** — Touch-optimized controls that work on phones and tablets. Swipe to move, tap to rotate, swipe down to drop. Must hit 60fps on mid-range phones. Given that browser games are played 60%+ on mobile, this is a launch blocker, not a nice-to-have.

## Should Have (Important, Not Blocking)

1. **Ranked Matchmaking (ELO)** — Skill-based rating system with tiers (Bronze → Silver → Gold → Platinum → Diamond). Requires account. Separate from casual 1v1 queue. Important for Maya-type competitive players but not needed day 1 — can launch with casual random matchmaking first.

2. **User Accounts (Supabase Auth)** — Sign up with email/password or social login. Stores stats, match history, cosmetic inventory, daily challenge streaks. Important for retention and monetization but guest play must work without it.

3. **Battle Royale Mode (10-50 players)** — Last-player-standing format where clearing combos attacks all other players. Massive hype potential for streamers (Persona: Priya). More complex to build and balance — can launch after 1v1 is solid.

4. **Basic Cosmetics** — Board skins (3-5 at launch), piece color themes (3-5), grid backgrounds. Stored per account. Free defaults plus a few premium items. Foundation for monetization.

5. **Friend Challenge Links** — Shareable URL that creates a private 1v1 room. Recipient clicks and joins instantly. Core viral mechanic for social spread. E.g., `polyduel.io/play/abc123`.

## Could Have (Post-Launch)

1. **Battle Pass System** — 8-week seasonal pass with free and premium ($4.99) tiers. 50+ cosmetic unlocks. Drives recurring revenue and engagement.

2. **Tournament Mode** — Bracket-style tournaments (8/16/32 players). Could be community-organized or weekly automated events. Great for streamers and competitive community.

3. **Replays & Sharing** — Watch replays of matches. Export as short video clips optimized for TikTok/Shorts (vertical, 15-30 seconds, auto-highlight the best moments). Viral growth multiplier.

4. **Practice Mode vs Bots** — Play against AI opponents at varying difficulty levels. Good for onboarding and letting new players improve without pressure.

5. **Spectator Mode** — Watch live matches. Useful for streamers and tournament broadcasts.

6. **Clans/Teams** — Join or create groups. Clan leaderboards, team challenges. Community-building feature.

7. **Sound Effects & Music** — Dynamic soundtrack that reacts to game state (speeds up as board fills). Satisfying clear sounds. Mute option.

## Won't Have (Explicitly Out of Scope for MVP)

1. **Native Mobile App** — Browser-first. PWA support covers home screen install. Native apps add maintenance overhead without clear benefit at this stage.

2. **In-Game Currency / Loot Boxes** — No RNG monetization. Direct purchase only. Avoids gambling regulation issues and builds trust.

3. **Chat System** — No in-game text chat at MVP. Too much moderation risk. Quick reactions (emoji) only. Discord for community.

4. **User-Generated Content** — No custom puzzle creation or sharing at launch. Adds complexity without proven demand.

5. **Multiple Game Modes Beyond 1v1/Daily** — Sprint, marathon, ultra modes, etc. Keep it focused: 1v1 + daily challenge. Battle royale is "Should Have", not MVP.

6. **Monetization / Payments** — No Stripe integration at launch. Launch free, prove engagement, add payments in month 2-3. Focus on gameplay first.
