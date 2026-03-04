# Features: PixelClash

> MoSCoW feature prioritization for MVP

**Date:** 2026-02-17
**Phase:** 4 -- Design & Feature Planning

---

## Must Have (MVP Core -- Launch-Blocking)

These features are required for launch. Without any one of them, the product does not deliver its core value proposition.

### 1. Pixel Art Canvas Editor

The heart of the game. A responsive, performant pixel art editor that works on both desktop (mouse/keyboard) and mobile (touch).

- **16x16 grid canvas** as the default competitive format (256 pixels total)
- **Color palette** with 16 default colors (carefully curated for pixel art -- not a random color wheel)
- **Drawing tools:** pencil (single pixel placement), eraser, fill bucket, color picker (eyedropper)
- **Undo/redo** (at least 20 steps) -- essential for the time-pressured format
- **Zoom controls** on mobile -- pinch to zoom, drag to pan
- **Canvas renders to PNG** for saving, sharing, and gallery display
- **Grid lines toggle** -- visible by default, can be hidden for preview
- **Touch-optimized** -- pixel placement must feel precise on mobile, not frustrating

### 2. Matchmaking System

The mechanism for pairing two players into a duel. Must handle the cold-start problem gracefully.

- **Quick Match** -- one-click to find an opponent. Searches for a human player first.
- **AI Backfill** -- if no human opponent is found within 10 seconds, seamlessly pair with an AI opponent. The player should not know (or care) whether they are facing a human or AI.
- **AI opponents** -- basic AI that generates pixel art in real-time. Quality can be mediocre at launch -- the point is that a match is always available. AI can use pre-built pixel art templates with slight randomization.
- **Guest play** -- players can enter a match without signing up. First 3 matches are free as a guest, then prompted to create an account.
- **Match state sync** -- both players receive the same prompt and timer simultaneously. Use Supabase Realtime channels for state synchronization.
- **Regional-agnostic** -- global matching pool at launch. No region restrictions.

### 3. Game Loop (Prompt, Timer, Drawing, Voting, Results)

The core gameplay cycle that makes PixelClash a game, not just a drawing tool.

- **Prompt system** -- curated library of 500+ drawing prompts organized by category (animals, food, objects, nature, fantasy, abstract). Prompts are revealed simultaneously to both players.
- **60-second countdown timer** -- visible, prominent, with audio/visual cues at 30s, 10s, and 5s remaining. Timer is authoritative (server-side, not client-side).
- **Drawing phase** -- both players draw on their canvas simultaneously. Neither can see the other's work during the drawing phase.
- **Reveal phase** -- after the timer expires, both artworks are displayed side-by-side with a dramatic reveal animation.
- **Voting phase** -- spectators (other users browsing the app) and/or the opponent can vote on which artwork better represents the prompt. Voting window is 15 seconds. Minimum 3 votes to count (pad with AI votes if needed at launch).
- **Results phase** -- winner announced with vote count, XP gained, rank points adjusted. Both artworks are saved to each player's profile.
- **Prompt difficulty levels** -- easy ("cat", "house"), medium ("astronaut", "volcano"), hard ("melancholy", "chaos") -- matched to player rank.

### 4. User Accounts & Authentication

Players need persistent identity for progression, gallery, and social features.

- **Supabase Auth** integration -- email/password and OAuth (Google, Discord, GitHub)
- **Guest-to-account upgrade** -- when a guest creates an account, their match history and art from the guest session are preserved
- **User profile** -- display name, avatar (generated from their best pixel art), rank, total wins/losses, join date
- **Account settings** -- change display name, email, password. Delete account. Export data.
- **Session management** -- secure auth tokens via Supabase (httpOnly cookies preferred, localStorage fallback with short expiry)

### 5. Basic Progression System (Rank & XP)

The retention mechanic that turns a fun toy into a game people come back to.

- **XP system** -- earn XP for every match played (+10 base), bonus for winning (+15), bonus for high vote margins (+5 per vote over 50%), bonus for daily challenge completion (+25)
- **Rank tiers** -- Bronze I-III, Silver I-III, Gold I-III, Platinum I-III, Diamond I-III, Master, Grandmaster
- **Rank points** -- separate from XP. Win = +25 RP, Lose = -15 RP (net positive to prevent frustration). Rank thresholds increase at higher tiers.
- **Rank display** -- visible on profile, in match lobbies, and on gallery art. Rank badge is part of the visual identity.
- **Season resets** -- ranks soft-reset at the start of each 8-week season (drop ~2 sub-tiers). This creates re-engagement.
- **Level system** -- total XP translates to a level (1-100+). Levels unlock cosmetic rewards at milestones (level 5, 10, 15, etc.)

### 6. Daily Challenges

The "Wordle pull" -- a reason to open the app every single day.

- **One new challenge per day** -- a specific prompt + constraint (e.g., "Draw a sunset using only 4 colors," "Create a robot in under 45 seconds")
- **Asynchronous** -- players submit their entry anytime during the 24-hour window. No real-time opponent needed.
- **Community voting** -- at the end of the 24-hour period, the top 10 submissions are showcased and voted on
- **Rewards** -- completing a daily challenge grants XP (+25) and progress toward streak bonuses (7-day streak = bonus palette shard, 30-day streak = exclusive frame)
- **Daily challenge gallery** -- browse all submissions for today's challenge, sorted by votes

### 7. Community Art Gallery

A secondary engagement loop that keeps users browsing and voting even when not playing matches.

- **Gallery feed** -- browsable grid of all pixel art created on the platform, sorted by newest, most voted, or trending
- **Art cards** -- each piece shows the art, prompt, artist name, rank badge, vote count, and timestamp
- **Voting on gallery art** -- users can upvote art they like (once per piece). This contributes to the artist's XP.
- **Artist profiles** -- click an artist's name to see their profile, all their art, and their rank
- **Filtering** -- filter by prompt, by rank tier, by time period (today, this week, all time)
- **Share links** -- each art piece has a shareable URL that renders an Open Graph preview image (for social media sharing)

### 8. Responsive Design (Mobile + Desktop)

PixelClash must work flawlessly on both desktop browsers and mobile browsers. This is non-negotiable for a browser game.

- **Mobile-first layout** -- the canvas editor, matchmaking, and voting must work on screens as small as 320px wide
- **Touch controls** -- pixel placement via tap, swipe to pan (when zoomed), pinch to zoom
- **Desktop enhancements** -- keyboard shortcuts (number keys for color selection, Z for undo, X for redo, G for grid toggle), hover states, larger UI elements
- **Responsive navigation** -- bottom tab bar on mobile, sidebar or top nav on desktop
- **No horizontal scroll** -- everything fits within the viewport
- **Performance** -- canvas rendering must be smooth on mid-range mobile devices (target 60fps for drawing interactions)

---

## Should Have (Important -- Post-Launch Sprint 1)

These features significantly enhance the experience but are not required for the core game loop to function.

### 9. Battle Pass System

Seasonal content that drives recurring revenue and long-term engagement.

- **8-week seasons** with themed content (e.g., "Neon Nights," "Pixel Wilderness," "Retro Arcade")
- **Free track** -- 10 rewards (basic palette, 2 frames, badges, XP boosts) available to all players
- **Premium track** -- 30 additional rewards ($3.99/season) including exclusive palettes, rare frames, animated effects, and seasonal titles
- **Progress via XP** -- any XP earned (matches, dailies, gallery votes received) contributes to battle pass progression
- **Season timer** -- visible countdown showing how much time remains in the current season

### 10. Cosmetic Shop

The primary monetization interface.

- **Palette packs** -- additional 16-color palettes for $0.99-2.99 (Neon Night, Pastel Dream, Retro Console, Earth Tones, Vaporwave, etc.)
- **Canvas frames** -- decorative borders around art in gallery and match results ($0.49-1.99)
- **Titles and badges** -- text titles displayed under player name ($0.49-0.99)
- **Canvas effects** -- visual flair on art display: sparkle, glow, animated background ($0.99-2.99)
- **Equipped loadout** -- players select their active palette, frame, and title before each match
- **Purchase flow** -- Stripe integration for payments. Clear pricing, no hidden fees, instant delivery.
- **Free currency** -- "Pixel Shards" earned through gameplay that can buy select items (ensures free players can earn some cosmetics through play)

### 11. Custom Rooms

For streamers, friend groups, and community events.

- **Private room codes** -- create a room with a shareable 6-character code
- **Room settings** -- host can set: canvas size (16x16 or 32x32), timer duration (30/60/90/120 seconds), prompt category, number of rounds
- **Spectator mode** -- others can join the room link to watch and vote without playing
- **Room chat** -- simple text chat for room participants (with profanity filter)

### 12. Match History

Players want to see their journey and improvement over time.

- **Match log** -- list of all matches played, showing: opponent name, prompt, both artworks, vote result, RP gained/lost, date
- **Win/loss stats** -- total wins, losses, win rate, current win streak, best streak
- **Art timeline** -- visual timeline of all art created, showing skill progression over time
- **Filterable** -- filter by wins/losses, by prompt, by date range

### 13. Social Sharing

Built-in viral mechanics that turn every match into potential social content.

- **Share match result** -- one-click share of the match result image (both artworks side by side with vote count) to Twitter/X, Reddit, Discord, or as a direct image download
- **Share gallery art** -- individual art pieces get Open Graph meta tags for rich previews when shared on social media
- **Share rank milestone** -- when a player reaches a new rank tier, generate a shareable "I just reached Gold!" graphic
- **Embed code** -- for blogs/forums, provide an embed snippet that shows a player's latest match or gallery art

---

## Could Have (Nice to Have -- Future Roadmap)

These features are desirable and could significantly boost engagement, but they are explicitly deferred until after launch and initial traction.

### 14. Tournaments

Structured competitive events with brackets and prizes.

- Weekly automated tournaments (8-player single elimination)
- Custom tournaments hosted by streamers or communities
- Tournament leaderboards and prize pools (cosmetic rewards)
- Spectator mode for tournament matches

### 15. Twitch Integration

Direct integration with Twitch for streamers.

- Twitch chat voting -- viewers vote via chat commands (!vote1 / !vote2) and votes count in the spectator tally
- Twitch extension overlay -- displays match info, timer, and vote counts as a stream overlay
- Challenge-from-chat -- viewers can challenge the streamer to a duel

### 16. 32x32 Canvas Option

Larger canvas for more detailed artwork.

- 32x32 grid (1,024 pixels) with 90-120 second timer
- Separate matchmaking queue for 32x32 matches
- Separate rank ladder for 32x32 (or unified with weighted scoring)

### 17. Teams & Clans

Social grouping for community building.

- Create or join a clan (5-20 members)
- Clan rankings (aggregate member performance)
- Clan challenges (compete as a team against another clan)
- Clan chat and shared gallery

### 18. Match Replays

Watch matches back in real-time speed or accelerated.

- Record every pixel placement with timestamp during a match
- Replay viewer that shows the art being built pixel-by-pixel
- Export replay as GIF or video (for social sharing)
- Gallery integration -- click "watch replay" on any gallery piece

---

## Won't Have Yet (Explicitly Out of Scope)

These are features that have been considered and explicitly rejected for the foreseeable future. They are documented here to prevent scope creep.

| Feature | Reason for Exclusion |
|---------|---------------------|
| **Native mobile app (iOS/Android)** | Browser-first strategy. The web app works on mobile browsers. Native app only if web reaches 100K+ MAU and browser limitations become a real issue. |
| **Video/voice chat during duels** | Adds significant complexity (WebRTC), moderation burden, and bandwidth costs. The game is about art, not chat. Text chat in custom rooms is sufficient. |
| **NFT art / blockchain integration** | No alignment with core product values. NFTs add technical complexity, environmental concerns, and potential community backlash. The gallery is the art showcase. |
| **Real-money wagering** | Legal complexity (gambling regulations per jurisdiction), age verification requirements (target audience includes minors), and ethical concerns. Cosmetic stakes only. |
| **AI art generation as a feature** | Using AI to generate art for the player defeats the purpose of the game. AI is only used for opponent backfill, not as a creative tool for players. |
| **User-generated prompts** | Moderation nightmare. All prompts are curated at launch to ensure quality and appropriateness. Community prompt submissions may be considered post-launch with a moderation pipeline. |

---

## Safety, Privacy & GDPR Checklist

Every item below must be addressed in the MVP design and implementation.

### Data Collection & Privacy

- [ ] **Minimal data collection** -- only collect what is essential: email (for auth), display name, game data (art, match history, rank). No phone numbers, no real names required, no location tracking.
- [ ] **Privacy policy page** planned at `/privacy` -- explains what data is collected, how it is stored, how to delete, how to export, and contact info.
- [ ] **No third-party data selling** -- user data is never sold or shared with third parties beyond essential service providers (Supabase for hosting, Stripe for payments).

### Cookie & Consent

- [ ] **Cookie consent banner** -- displayed before setting any non-essential cookies. Accept and Reject buttons must be equally visible (no dark patterns).
- [ ] **Essential cookies only without consent** -- auth session tokens (Supabase session) and CSRF protection only.
- [ ] **Analytics deferred until consent** -- if analytics are added (Plausible or similar), they only load after explicit opt-in.
- [ ] **Consent state stored** -- record what the user consented to and when, in localStorage under a `cookie-consent` key.
- [ ] **Consent is revocable** -- users can change cookie preferences at any time from the Settings page.

### localStorage & sessionStorage

- [ ] **Functional storage without consent** -- game state (canvas autosave), user preferences (theme, sound settings), and auth tokens are stored as essential.
- [ ] **No tracking in storage** -- no analytics IDs, behavior tracking, or ad identifiers stored without consent.
- [ ] **No sensitive data in browser storage** -- no passwords, no payment information, no combined PII.
- [ ] **Clear auth storage on logout** -- remove auth tokens from localStorage/sessionStorage when the user logs out.

### Authentication & Accounts

- [ ] **Supabase Auth** -- established library, not custom auth. Supports email/password and OAuth.
- [ ] **Delete account feature** -- users can delete their account and all associated data (art, match history, profile, rank) from the Settings page. Deletion is permanent and irreversible.
- [ ] **Export data feature** -- users can download all their data (profile, art, match history, rank, purchases) as a JSON file from the Settings page.
- [ ] **Password security** -- minimum 8 characters, hashing handled by Supabase Auth (bcrypt). No maximum length restriction.
- [ ] **Rate limiting on auth endpoints** -- prevent brute force login attempts. Use Supabase's built-in rate limiting.

### Input Validation & Security

- [ ] **All user input validated** -- display names, chat messages (in custom rooms), and any text input are validated for length, format, and content.
- [ ] **Profanity filter** -- display names and custom room chat are filtered for offensive language.
- [ ] **Canvas content moderation** -- the 16x16 canvas inherently limits explicit content, but a community reporting system is included (report button on gallery art and match results). Reported content is flagged for review.
- [ ] **No dangerouslySetInnerHTML** -- all user-generated content is rendered through React's built-in escaping.
- [ ] **Zod validation** at API boundaries -- all data flowing into Supabase functions is validated with Zod schemas.

### Infrastructure Security

- [ ] **HTTPS enforced** -- Vercel provides HTTPS by default. No HTTP fallback.
- [ ] **Environment variables** for all secrets -- Supabase keys, Stripe keys, and any API keys stored as env vars, never committed to code.
- [ ] **`.env` in `.gitignore`** -- only `.env.example` with placeholder values is committed.
- [ ] **CORS configured** -- Supabase client initialized with the correct project URL. No wildcard CORS in production.
- [ ] **Security headers** -- X-Content-Type-Options, X-Frame-Options, Referrer-Policy configured via Vercel headers config.
- [ ] **Dependency auditing** -- `npm audit` run before each release. No known high-severity vulnerabilities shipped.

### Content Safety

- [ ] **Age-appropriate content** -- all curated prompts are reviewed for appropriateness. No prompts that could lead to NSFW or violent imagery.
- [ ] **Report system** -- every piece of user-generated content (gallery art, display names) has a report button.
- [ ] **Moderation queue** -- reported content is flagged and can be reviewed (manual process at launch, automated when scale demands it).
- [ ] **Terms of service** -- `/terms` page defining acceptable use, content guidelines, and consequences for violations.

---

## Feature Summary

| Priority | Count | Description |
|----------|-------|-------------|
| **Must Have** | 8 features | Core game loop, accounts, progression, daily challenges, gallery, responsive design |
| **Should Have** | 5 features | Battle pass, shop, custom rooms, match history, social sharing |
| **Could Have** | 5 features | Tournaments, Twitch integration, 32x32 canvas, teams, replays |
| **Won't Have** | 6 items | Native app, video chat, NFTs, wagering, AI art gen, user prompts |

**Estimated development sessions for Must Have features:** 6-8 sessions
**Estimated development sessions for Should Have features:** 3-5 sessions
