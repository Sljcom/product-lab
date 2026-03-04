# User Flow: PlotTwist

## Primary Flow: Create Room → Play a Full Game

### 1. Landing Page
- Hero section with tagline: "Write the twist. Vote the best. Laugh forever."
- Example story setup + twist preview (animated)
- Big "Create a Room" button + "Join a Room" input field
- How It Works section (3 steps: Write, Twist, Vote)
- Footer with privacy policy link

### 2. Create Room (Host)
- Enter your display name (max 20 chars)
- Configure game settings:
  - Number of rounds (3-7, default 5)
  - Submission timer (30s, 60s, 90s — default 60s)
  - Family-friendly mode toggle (off by default)
- Click "Create Room" → generates 4-letter room code
- Redirected to Game Lobby

### 3. Join Room (Player)
- Enter 4-letter room code
- Enter display name
- Click "Join" → redirected to Game Lobby
- If code invalid: inline error "Room not found"
- If game already started: inline error "Game in progress — wait for next round or ask host"

### 4. Game Lobby
- Shows room code prominently (shareable)
- List of joined players with their names
- "Waiting for host to start..." message for non-hosts
- Host sees "Start Game" button (enabled when 3+ players)
- Host sees settings summary (rounds, timer, mode)
- Players can leave at any time

### 5. Round Start — Author Selection
- Rotating Author role (each player gets a turn, cycling)
- Screen announces: "[PlayerName] is the Author this round!"
- Brief 3-second transition animation

### 6. Author Picks a Prompt
- **Author's screen:** Grid of 6 random story setups from the curated library (category-filtered)
  - "You're on a blind date and the person across from you..."
  - "The CEO walks into the all-hands meeting and announces..."
  - Can shuffle for 6 new options
  - "Write my own" option to create a custom prompt
- **Other players' screen:** "Waiting for [Author] to pick a story setup..." with idle animation
- Author taps a setup → it's sent to all players

### 7. Story Setup Reveal
- Full-screen display of the story setup with dramatic typewriter animation
- 3-second reading time before submissions open
- "Write your plot twist!" appears below

### 8. Plot Twist Submission Phase
- Story setup visible at the top for reference
- Large text input field: "What happens next?"
- Character counter (280 max)
- Countdown timer (30/60/90 seconds)
- "Submit" button
- After submitting: "Twist submitted! Waiting for others..." with count of submissions received
- Author can also submit their own twist (optional)
- When timer expires or all players submitted → advance to reveal

### 9. Twist Reveal Phase
- Story setup shown at top
- Each submission revealed one at a time with:
  - 2-second dramatic pause
  - Slide-in animation
  - Anonymous attribution (not shown who wrote it yet)
- After all twists revealed → voting opens

### 10. Voting Phase
- All twists displayed as cards
- Players tap/click to vote for their favorite (can't vote for own)
- 15-second voting timer
- Once all votes in or timer expires → results

### 11. Round Results
- Twists re-displayed with:
  - Vote counts
  - Author attribution (who wrote each one)
  - Winner highlighted with celebration animation
- Points awarded: 1 point per vote received
- Running leaderboard shown
- "Next Round" auto-advances after 8 seconds (host can skip)

### 12. Final Results (After Last Round)
- Final leaderboard with rankings
- MVP (most votes total) highlighted with crown
- Stats summary:
  - Total twists written
  - Total votes cast
  - Funniest twist (most votes on a single submission)
- "Share Results" button → generates shareable card
- "Play Again" button → returns to lobby with same players
- "New Room" button → create a fresh room

---

## Secondary Flows

### Join via Direct Link
1. User receives a link like `plottwist.game/room/ABCD`
2. Opens in browser → prompted for display name only
3. Joins the lobby automatically (room code pre-filled)

### Share Results
1. After final results, player taps "Share Results"
2. Modal shows a preview of the results card:
   - PlotTwist logo
   - Winning twist (text)
   - "Played with [N] friends"
   - Game stats (rounds, total twists)
3. "Copy Image" or "Share" (native share API on mobile)
4. Card includes small PlotTwist URL for organic discovery

### Reconnection
1. Player loses connection (wifi, tab closed)
2. Returns to the room URL within 60 seconds
3. Prompted: "Rejoin game as [PlayerName]?"
4. If yes: rejoins at current game state (may miss a submission phase)
5. If game has ended or 60s elapsed: shown "This game has ended" with option to create new room

### Host Leaves Mid-Game
1. Host disconnects
2. After 30 seconds without host reconnection: oldest player becomes new host
3. Game continues. New host gets host controls (skip round, end game).
