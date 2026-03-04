# Feature Plan: PlotTwist

## Must Have (MVP Launch Blockers)

1. **Room creation & joining** — Host creates a room, gets a 4-letter code. Players join by entering the code on the website. No accounts required. 3-8 players per room.
2. **Game lobby** — Host can see who's joined, set player name, configure round count (3-7 rounds), start the game when ready.
3. **Story prompt selection** — Each round, the Author (rotating role) picks a story setup from a curated library OR writes their own custom prompt.
4. **Curated prompt library** — 50+ pre-written story setups across categories (everyday life, fantasy, workplace, relationships, sci-fi, historical, absurd). Each setup ends with an ellipsis or open ending.
5. **Plot twist submission** — All non-Author players type their plot twist ending (60-second timer, configurable by host). Character limit of 280 chars to keep twists punchy.
6. **Twist reveal & voting** — All submissions displayed one at a time with dramatic reveal animation. Players vote for their favorite (can't vote for own). Anonymous submissions during voting.
7. **Round scoring & leaderboard** — Points for votes received. Running leaderboard shown between rounds. Final results screen after all rounds with winner celebration.
8. **Real-time multiplayer** — WebSocket/Realtime connection for synchronized game state. All players see the same phase simultaneously. Automatic phase transitions.
9. **Mobile-first responsive UI** — The game is played on phones. Every screen must work on 375px-width minimum. Large tap targets, readable text, easy typing.
10. **Landing page** — Clear value proposition, "Create a Room" CTA, how-it-works section, example prompts preview.
11. **Cookie consent** — GDPR-compliant banner with equal Accept/Reject buttons. No tracking until consent.
12. **Privacy policy page** — Full GDPR privacy policy covering data handling, localStorage usage, and ephemeral game data.

## Should Have (Important, Not Blocking)

1. **Share results card** — Generate a shareable image/card with the winning plot twist, game stats, and PlotTwist branding. Copy-to-clipboard and share to social media.
2. **Custom prompt writing** — Author can write their own story setup instead of picking from the library. Stored per-room, not publicly.
3. **Family-friendly mode** — Host toggle that activates a basic profanity filter on submissions and limits prompts to family-safe options.
4. **Sound effects** — Subtle audio cues: countdown tick, submission received, dramatic reveal sound, winner celebration. Mutable.
5. **Reconnection handling** — If a player disconnects mid-game, allow them to rejoin within 60 seconds using their same name and room code.
6. **Spectator mode** — Additional players can join as spectators (watch and vote but don't submit twists). Useful for large groups and streaming.

## Could Have (Post-Launch)

1. **Community prompt library** — Users can submit their best custom prompts to a public library. Upvote/downvote system. Best prompts surface automatically.
2. **Themed prompt packs** — Curated collections: "Horror Night," "Office Edition," "First Dates," "Sci-Fi Adventures," "Historical Chaos" — premium content.
3. **Game history** — Save past game results for logged-in users. View previous winning twists, scores, and stats.
4. **Host Pro features** — 12+ players, custom room names, branded room themes, game analytics/stats, no ads.
5. **Streamer overlay** — Browser source URL that shows the game state for OBS/Streamlabs integration.
6. **Multiple game modes** — "Speed Round" (30-second timer), "Duel" (2 players head-to-head), "Marathon" (10+ rounds with elimination).
7. **Emoji reactions** — During reveal phase, players can react with emoji (laugh, gasp, eye-roll) shown as floating animations.

## Won't Have (Explicitly Out of Scope)

1. **User accounts for basic play** — Account creation should never be required to play. Guest play is the default.
2. **AI-generated prompts or twists** — The game's value is in human creativity. AI would undermine the fun.
3. **In-game chat** — Players are expected to be on a voice/video call or in the same room. Adding text chat would slow the game and create moderation burden.
4. **Mobile app** — Browser-only for MVP. PWA installability is fine but no native app.
5. **Matchmaking / random opponents** — This is a party game for friends, not a competitive matchmaking game. Random lobbies would have poor game quality.
6. **Multi-language support** — English only for MVP. The creative writing nature makes localization complex.
