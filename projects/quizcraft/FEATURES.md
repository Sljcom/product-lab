# QuizCraft — Feature Planning (MoSCoW)

> Phase 4 — 2026-02-16

---

## Must Have (MVP Launch)

These are the features that deliver QuizCraft's core value proposition. All must be present at launch.

### 1. AI Quiz Generation
- User enters a topic (e.g., "90s movies", "World War 2", "JavaScript basics")
- AI generates 10-30 multiple-choice questions with 4 answer options each
- Adjustable difficulty (easy / medium / hard)
- User can preview, edit, or regenerate individual questions before starting
- Uses OpenAI API (GPT-4o-mini for cost efficiency)

### 2. Quiz Deck Management
- Create, name, and save quiz decks
- Each deck has a title, description, category tag, and question count
- Edit questions within saved decks (add, remove, reorder, modify)
- Free tier: up to 5 saved decks
- Pro tier: unlimited decks

### 3. Live Multiplayer Game Engine
- Host creates a game from a deck → gets a unique 6-character join code + shareable link
- Players join via code or link — display name only, no account required
- Real-time question display synced across all players
- Countdown timer per question (configurable: 10/15/20/30 seconds)
- Instant answer feedback (correct/incorrect) with point awards
- Points based on correctness + speed (faster = more points)
- Live leaderboard after each question
- Final results screen with winner, rankings, and stats

### 4. Guest Play (No Account Required)
- Players join games with just a display name — no signup, no email, no password
- Guest players can play unlimited games
- Guest progress is session-only (no persistence)
- Signup prompt after game: "Create an account to save your stats and track your wins!"

### 5. User Accounts & Authentication
- Sign up with email/password or Google OAuth via Supabase Auth
- Profile with display name and avatar
- Persistent stats: games played, wins, accuracy, average score
- Saved quiz decks tied to account

### 6. Team/Group Scoring Mode
- Host can enable team mode before starting
- Create named teams (2-10 teams)
- Players assigned to teams on join
- Team score = sum of individual scores
- Team leaderboard alongside individual leaderboard
- Critical for pub quiz hosts and corporate events

### 7. Responsive Mobile-First Design
- Full gameplay on mobile phones (primary device for players)
- Touch-friendly answer buttons (large, easy to tap)
- Desktop view for hosts (question management, leaderboard display)
- PWA: installable, works offline for deck viewing

### 8. Privacy & Compliance
- Cookie consent banner (Accept + Reject equally visible)
- Privacy policy page at /privacy
- Only essential cookies without consent (auth session)
- Analytics deferred until consent
- Account deletion with full data removal
- Data export (JSON) for user data

---

## Should Have (High Priority, Post-Launch Sprint 1)

Important features that enhance value but aren't launch-blocking.

### 9. Quiz Categories & Discovery
- Browse community-shared public quiz decks by category
- Search decks by topic, keyword, or creator
- "Featured" and "Popular" sections on homepage
- Creators can mark decks as public or private

### 10. Sound Effects & Animations
- Correct/incorrect answer sounds
- Confetti on wins and podium finishes
- Countdown tick sounds
- Answer streak animations (3, 5, 10 in a row)
- Can be muted globally

### 11. Multi-Round Quiz Format
- Host can create quizzes with multiple rounds (3-8 rounds)
- Each round can have a different topic/deck
- Running totals displayed between rounds
- Essential for pub quiz format

### 12. Analytics Dashboard (Pro)
- Hosts see per-question analytics (which questions were hardest, average time to answer)
- Player performance trends over time
- Exportable results as CSV

---

## Could Have (Post-Launch Sprint 2+)

Nice features that expand the product but aren't needed soon.

### 13. Custom Themes & Branding (Pro)
- Upload custom logo for game lobby
- Choose color scheme
- Custom victory messages

### 14. Tournament Mode (Pro)
- Multi-game tournaments with bracket or round-robin format
- Persistent tournament leaderboards
- Invite links for tournament series

### 15. Image/Media Questions
- Add images to questions (picture rounds for pub quizzes)
- Audio clip questions (music rounds)
- Requires media upload and hosting

### 16. Spectator Mode
- Non-players can watch the game live (great for projecting at events)
- Shows questions, timer, and live leaderboard
- No interaction needed

### 17. Question Import
- Import questions from CSV/JSON
- Import from other quiz formats (Kahoot export compatibility)

---

## Won't Have (Yet) — Explicitly Out of Scope

These are features we've considered and deliberately excluded from the MVP to keep scope manageable.

- **Video/audio questions in base MVP** — adds media hosting complexity
- **Chat/messaging between players** — moderation overhead, not core value
- **Native mobile apps** — PWA is sufficient for MVP
- **Multi-language UI** — English-only at launch
- **Paid API access** — no third-party developer platform yet
- **AI-generated image questions** — text-only for MVP
- **Real-time voice/video** — not a communication tool
- **Offline multiplayer** — requires local networking, out of scope
- **Integration with LMS platforms** — enterprise feature, post-PMF
