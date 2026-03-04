# TypeRace.club — Feature List (MoSCoW)

> Phase 4 Output | Date: 2026-02-17

---

## Must Have (MVP Core — required for launch)

### Daily Challenge System
- **Daily Race:** A new themed text unlocks at midnight UTC every day; all users race the same text
- **Daily Leaderboard:** Global ranking by WPM for today's challenge; updates in real-time
- **Streak Counter:** Track consecutive days of completing the daily race; displayed on profile
- **Result Share Card:** Auto-generated card showing WPM, text title/category, streak count, typerace.club branding — shareable to Twitter/X, clipboard copy
- **Text Preview:** First 2 lines of today's text shown before starting — teases the content, builds curiosity

### Race Engine (Core Gameplay)
- **Typing Engine:** Character-by-character input validation; correct characters advance cursor; incorrect characters must be deleted before continuing (standard behavior)
- **WPM Calculation:** Live WPM during race; final WPM = net WPM (only correct words counted)
- **Accuracy Tracking:** Percentage of correctly typed characters
- **Progress Bar:** Visual bar showing completion % through the text
- **Race Timer:** Elapsed time counter; race ends when text is complete (no time limit)
- **Error Highlighting:** Incorrectly typed character highlighted red; must backspace to fix
- **Keyboard Sound Toggle:** Optional click feedback (toggle on/off)

### Multiplayer Races
- **Matchmaking:** Public lobby — up to 8 players, races start when lobby fills OR after 30-second countdown with however many joined
- **Bot Fill:** If matchmaking doesn't fill a lobby in 30 seconds, fill remaining slots with ghost bots at varied WPM speeds
- **Live Race View:** During a race, see other racers' progress bars in real-time (via Supabase Realtime)
- **Race Results:** At finish, see final standings: rank, WPM, accuracy for all racers
- **Private Lobbies:** Create a race with a shareable link; up to 8 friends/club members

### User Accounts
- **Email + Password auth:** Standard email sign-up with email verification
- **Google OAuth:** One-click sign-in
- **Profile Page:** Username, avatar (initial-based, no uploads in MVP), WPM stats, streak count, best WPM, text categories raced
- **Guest Mode:** Complete the daily challenge without an account; prompted to sign up to save streak

### Text Content System
- **Curated Text Library:** 365+ pre-curated texts across categories: Movie Quotes, Literature, Philosophy, General Knowledge
- **Category Badges:** Each text labeled with its category; shown on results and leaderboard
- **Admin Text Scheduling:** Simple internal tool (or Supabase Studio) to schedule which text appears each day
- **Text Length:** 150-350 characters (medium length — 1-2 minutes to type at 70 WPM; long enough to be meaningful, short enough not to fatigue)

### Clubs
- **Create Club:** Name, description, optional invite code
- **Join Club:** Via invite code or invite link
- **Club Leaderboard:** Weekly ranking of members by total WPM (sum of daily scores); resets every Monday
- **Club Profile Page:** Club name, member count, top members this week
- **Free Tier Limit:** 1 club per user (free), unlimited (Pro)

### Core UX Pages
- **Homepage / Landing:** Hero section with today's text preview + "Start Racing" CTA; feature explanations; live activity ticker ("1,247 people raced today")
- **Daily Race Page:** The main gameplay view
- **Multiplayer Lobby:** Matchmaking + private lobby views
- **Profile Page:** User stats, streak, recent races
- **Club Page:** Club leaderboard, member list
- **Leaderboard Page:** Global daily, weekly, all-time leaderboards
- **Auth Pages:** Sign up, Sign in, Email verification, Password reset
- **Privacy Policy:** GDPR-compliant, plainly written
- **Cookie Consent Banner:** Accept + Reject equally prominent; analytics deferred until consent

---

## Should Have (Important — target for v1.1)

- **Detailed Race Analytics (Pro):** WPM trend chart over 30/90 days; accuracy over time; breakdown by text category; personal bests by category
- **Dev Mode Text Category (Pro):** Code snippets, terminal commands, programming terms — different muscle memory challenge
- **Custom Keyboard Themes (Pro):** Visual keyboard display with different color schemes during race
- **Club Pro Features:** Custom club page, tournament hosting, weekly email digest
- **Notification System:** Email for: new personal best, someone beats you on club leaderboard, weekly digest
- **Difficulty Levels:** Filter matchmaking by WPM range (Beginner <60, Intermediate 60-90, Advanced 90+)
- **Text Suggestions:** Users can submit text suggestions; admin approval queue
- **Achievement Badges:** "100 WPM Club," "30-Day Streak," "Win 10 Races," etc. — displayed on profile

---

## Could Have (Nice-to-Have — v2.0+)

- **Seasonal Tournaments:** Bracket-style tournaments with registration; keyboard brand sponsorships
- **Mobile App (Flutter):** Dedicated mobile experience (React web is playable on mobile but not ideal)
- **Duo Mode:** 1v1 race invitation via link with async replay
- **Replay Viewer:** Watch your own race replay; see where you slowed down
- **Custom Text Import:** Pro users upload their own text to race (personal use, not shared)
- **API Access:** Public API for WPM stats (developers love exporting their data)
- **Leaderboard Embeds:** Embed your WPM widget on GitHub profile README

---

## Won't Have (Explicitly out of scope for MVP)

- Mobile app (web is responsive; native app is post-launch)
- AI-generated texts (curation is the differentiator — quality over quantity)
- Video/voice features in races (adds complexity, not core value)
- Monetization of user-submitted texts (too much legal complexity)
- Games beyond typing (not in scope — TypeRace.club is a typing game, not a gaming platform)
- Paid text packs (freemium subscription is the model, not a la carte content)
- Social profiles beyond TypeRace.club (no Twitter/Discord auth — not needed for MVP)
- Hardware integration (mechanical keyboard firmware, RGB sync — too niche for MVP)

---

## MVP Feature Count

| Priority | Count | Notes |
|----------|-------|-------|
| Must Have | ~30 features/screens | Covers full core loop |
| Should Have | ~8 features | Pro subscription value + retention |
| Could Have | ~8 features | Post-launch roadmap |
| Won't Have | ~9 explicitly excluded | Scope containment |
