# QuizCraft — User Flow

> Phase 4 — 2026-02-16

---

## Critical User Journey: Topic → Quiz → Play → Share

The core value proposition in one flow: enter a topic, AI generates a quiz, share a link, everyone plays.

---

## Flow 1: Host Creates & Runs a Quiz (Primary Flow)

### Screen 1: Landing Page (`/`)
- Hero: "Create live trivia in seconds — powered by AI"
- Large CTA button: "Create a Quiz" (no signup required to start)
- Secondary CTA: "Join a Game" with code input field
- Social proof: "X quizzes played this week"
- Below fold: How it works (3 steps), feature highlights, pricing

### Screen 2: Quiz Creator (`/create`)
- **Option A — AI Generate:**
  - Text input: "What topic?" (e.g., "90s movies", "World War 2")
  - Dropdowns: Number of questions (10/15/20/25/30), Difficulty (Easy/Medium/Hard)
  - Button: "Generate Quiz"
  - Loading state: "Crafting questions..." (2-3 seconds)
  - Results: List of generated questions with answers. Each editable inline.
  - Actions: "Regenerate" (whole quiz), "Regenerate" (single question), "Edit", "Delete"
- **Option B — Manual Create:**
  - "Add Question" button
  - For each question: question text, 4 answer options, mark correct answer, optional time limit override
- **Save as Deck:**
  - Prompt: "Name your quiz deck" (title + optional description + category)
  - If not logged in: "Sign up to save this deck for later" (can still play without saving)
  - Save button → deck stored in user's library

### Screen 3: Game Lobby (`/game/:code`)
- Displays join code prominently (large, copyable)
- Shareable link and QR code
- "Copy Link" and "Share" buttons
- Settings panel for host:
  - Timer per question (10/15/20/30 seconds)
  - Show correct answer after each question? (Yes/No)
  - Scoring mode: Individual or Team
  - If Team: create team names, set team count
- Player list: shows who has joined (display names, avatars if logged in)
- Players see a "Waiting for host to start..." screen
- Host button: "Start Game" (enabled when 2+ players joined)

### Screen 4: Gameplay (`/game/:code/play`)
- **Question Display:**
  - Question number and total (e.g., "Question 5 of 20")
  - Question text (large, readable)
  - Countdown timer (animated circle/bar)
  - 4 answer buttons (A/B/C/D) — large, touch-friendly, color-coded
- **After Answering:**
  - Instant feedback: green/red flash on selected answer
  - Correct answer highlighted
  - Points awarded displayed (+100, +250 for speed bonus)
  - Answer streak counter if applicable
- **Between Questions:**
  - Mini leaderboard (top 5) with animations
  - Brief pause (3 seconds) before next question
- **Host View (same screen, role-based):**
  - Sees answer distribution (how many chose A/B/C/D)
  - Can skip/next manually or let timer auto-advance

### Screen 5: Results (`/game/:code/results`)
- **Podium:** Top 3 with trophy/medal animations
- **Full Leaderboard:** All players ranked by score
  - Each row: rank, name, score, accuracy %, fastest answer
- **If Team Mode:** Team leaderboard + individual within each team
- **Stats Summary:** Total questions, average accuracy, hardest question, fastest answer
- **Actions:**
  - "Play Again" (same deck, new game)
  - "Share Results" (generates a shareable image/link)
  - "Create New Quiz"
  - "Sign up to save your stats" (if guest)

---

## Flow 2: Player Joins a Game (Guest Flow)

### Step 1: Receives link or code
- Via text message, Discord, Slack, email, or in-person QR scan

### Step 2: Join Screen (`/join` or `/game/:code`)
- If via link: lands directly on lobby
- If via code: enters 6-character code on `/join`
- Prompted: "Enter your display name" (single text field)
- Button: "Join Game"
- No email, no password, no signup. Just a name.

### Step 3: Waiting in Lobby
- Sees other players who've joined
- Sees quiz title and host name
- Waits for host to start

### Step 4: Gameplay
- Same as Flow 1, Screen 4 — answers questions, sees feedback

### Step 5: Results
- Sees full results
- CTA: "Want to save your stats and track your wins? Create a free account!"

---

## Flow 3: User Manages Quiz Decks (`/decks`)

### Deck Library Screen
- Grid/list of saved decks
- Each deck card: title, question count, category, last played date
- Actions: Play, Edit, Share, Duplicate, Delete
- "Create New Deck" button

### Deck Detail Screen (`/decks/:id`)
- Deck title, description, category
- Full list of questions with answers
- Edit any question inline
- Add/remove questions
- "Start Game" button → creates lobby with this deck

---

## Flow 4: Authentication Screens

### Sign Up (`/signup`)
- Email + password fields
- "Sign up with Google" button
- Link to login: "Already have an account?"
- Terms of service and privacy policy links

### Log In (`/login`)
- Email + password fields
- "Log in with Google" button
- "Forgot password?" link
- Link to signup: "Don't have an account?"

### Profile (`/profile`)
- Display name (editable)
- Avatar (choose from defaults or upload)
- Stats: games played, games won, accuracy, best streak
- Account management: change password, delete account, export data

---

## Flow 5: Privacy & Compliance

### Cookie Consent (Modal/Banner)
- Appears on first visit (before any tracking cookies)
- "Accept All" and "Reject All" buttons equally prominent
- "Customize" option for granular control
- Consent state stored in localStorage

### Privacy Policy (`/privacy`)
- Plain language explanation of data practices
- What data is collected, how it's used
- Cookie information
- How to delete account and export data
- Contact information

---

## Aha Moment Map

| Persona | Aha Moment | Screen |
|---------|------------|--------|
| Jake (Host) | AI generates a full quiz in 5 seconds | Screen 2 (Creator) |
| Ms. Rivera (Teacher) | Students are genuinely engaged and competitive | Screen 4 (Gameplay) |
| Marcus (Team Lead) | Creates custom company trivia, team loves it | Screen 2 → 4 |
| Sophie (Pub Quiz) | 4 hours of prep replaced by 15 minutes | Screen 2 (Creator) |
| Tyler (Player) | Joins in 5 seconds, no signup, playing instantly | Screen 3 → 4 |

---

## Navigation Structure

```
/                   Landing page
/create             Quiz creator (AI + manual)
/join               Join game by code
/game/:code         Game lobby
/game/:code/play    Active gameplay
/game/:code/results Game results
/decks              My quiz decks (auth required)
/decks/:id          Deck detail/edit
/login              Log in
/signup             Sign up
/profile            User profile & stats
/privacy            Privacy policy
/pricing            Pricing plans
```
