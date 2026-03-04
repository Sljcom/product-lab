# User Flow: BoardBuddy

---

## Primary Flow: Host Creates Room → Players Join → Score Game → See Results

### Step 1: Landing Page
- **Screen:** Homepage with game-night themed hero section
- **User sees:** "Create a Game Room" button (primary CTA), "Join a Room" (secondary), brief explanation of what BoardBuddy is
- **Action:** Host clicks "Create a Game Room"

### Step 2: Room Setup (Host)
- **Screen:** Room creation form (single page, 3-4 fields)
- **Fields:**
  - Game name (text input, e.g., "Catan", "Poker Night")
  - Scoring format (select: Points Up, Points Down, Rounds, Categories)
  - If Categories: add category names (e.g., "Cities", "Greenery", "Awards")
  - Point increment (default 1, options: 1, 5, 10, custom)
- **Host enters their display name and picks an avatar color**
- **Action:** Click "Create Room"

### Step 3: Share Room
- **Screen:** Room lobby showing the room code, shareable link, and QR code
- **User sees:**
  - Room code (e.g., "CATAN-7821") — large, readable
  - QR code — scannable from across a table
  - Shareable link — tap to copy
  - "Share" button — native share sheet (SMS, WhatsApp, etc.)
  - Player list showing host as first player
- **Action:** Host shares the link/QR/code with players

### Step 4: Join Room (Guest Players)
- **Screen:** Join page (accessible via link, QR scan, or entering code on homepage)
- **Fields:** Display name, avatar color
- **No signup, no download, no email** — just name and color
- **User sees:** Room name, game being played, current players
- **Action:** Click "Join Game"

### Step 5: Game Room — Live Scoring (Core Experience)
- **Screen:** The main scoring interface (fullscreen on mobile)
- **Layout:**
  - **Top bar:** Game name, room code, settings gear icon
  - **Scoreboard:** All players listed with current scores. Real-time updates.
  - **Turn indicator:** Highlighted player whose turn it is. "Next Turn" button.
  - **Score controls:** +/- buttons with configurable increment. Players tap to update their own score (or host can update anyone's).
  - **Bottom bar:** "Undo" button, "End Game" button
- **Real-time behavior:** All score changes, turn advances, and player joins appear instantly on all devices.
- **Aha moment:** The first time a player adds a point on their phone and it appears on everyone else's screen — that's the magic.

### Step 6: End Game
- **Trigger:** Host taps "End Game" (or a pre-set score/round limit is reached)
- **Screen:** Game summary overlay
  - Final rankings (1st, 2nd, 3rd...)
  - Winner announcement with confetti animation
  - Score breakdown (per-round or per-category if applicable)
  - "Play Again" button (same players, reset scores)
  - "New Game" button (same room, new game setup)
  - "Share Results" button (copy text summary for group chat)
- **If logged in:** Game saved to history automatically.
- **If not logged in:** Prompt: "Sign up to save your game history" (non-intrusive, dismissable).

---

## Secondary Flows

### Join via Code (No Link)
1. User opens boardbuddy.app on their phone
2. Sees "Join a Room" on the homepage
3. Enters room code (e.g., "CATAN-7821")
4. Enters display name and color
5. Joins the game room → Step 5

### View Game History (Logged-In Users)
1. User navigates to "My Games" (accessible from header/menu)
2. Sees a list of past games: game name, date, players, winner
3. Taps a game to see detailed results: full scoreboard, per-round/category breakdown
4. Can filter by game type, player, date range

### Create an Account
1. From "Sign Up" in header or post-game prompt
2. Enter email + password (or Google OAuth)
3. Account created → game history starts saving
4. Previous anonymous games from this session are retroactively saved

### View Player Stats (Logged-In Users)
1. Navigate to "Stats" from menu
2. See: total games played, win rate, favorite game, best game performance
3. Per-game stats: win rate in Catan vs Wingspan vs Poker
4. All-time leaderboard across frequent playing partners

### Host Adjusts Settings Mid-Game
1. Host taps the gear icon in the game room
2. Can: change point increment, add/remove a player, switch scoring format, enable/disable timer
3. Changes apply to all players in real-time

---

## Error & Edge Case Flows

### Player Disconnects
- **Behavior:** Player's avatar shows a "disconnected" indicator
- **Their score is preserved** — not lost
- **They can rejoin** by tapping the same link/QR — reconnects to the same room with their scores intact
- **Host can remove** a disconnected player if they're not coming back

### Room Expires
- **Active rooms expire after 4 hours of inactivity** (no score changes)
- **Completed games are preserved** if any player was logged in
- **Expired rooms can't be rejoined** — a new room must be created

### Max Player Limit
- **Free tier:** 4 players. If a 5th tries to join, they see: "This room is full (4/4 players). The host can upgrade to Premium for up to 12 players."
- **Premium:** 12 players max. If a 13th tries to join, they see a "room full" message.

### Concurrent Scoring
- **If two players update scores at the same time:** Supabase Realtime handles this via optimistic updates. Both changes apply in the order received. No data loss.

---

## Screen Inventory (MVP)

| Screen | Route | Auth Required? |
|--------|-------|---------------|
| Landing Page | `/` | No |
| Create Room | `/create` | No |
| Room Lobby (share link/QR) | `/room/:code/lobby` | No (host) |
| Join Room | `/join/:code` or `/join` | No |
| Game Room (live scoring) | `/room/:code` | No |
| Game Summary | `/room/:code/results` | No |
| Sign Up | `/signup` | No |
| Sign In | `/signin` | No |
| My Games (History) | `/games` | Yes |
| Game Detail | `/games/:id` | Yes |
| Player Stats | `/stats` | Yes |
| Privacy Policy | `/privacy` | No |
| Settings/Profile | `/settings` | Yes |

**Total screens: 13** — lean MVP with full core flow.
