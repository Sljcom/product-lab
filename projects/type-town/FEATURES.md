# Feature Planning: TypeTown (MoSCoW)

## Must Have (MVP Core — delivers the primary value proposition)

### Race Engine
- **Real-time multiplayer race rooms** — up to 8 players race the same text simultaneously; progress bars show everyone's position in real-time
- **Guest join (no account required)** — enter a room with just a username/handle; critical for viral link sharing and classroom use
- **Public lobby** — join any open room in the public lobby; matchmaking fills rooms as players join
- **Private rooms with invite link** — create a room and share a URL; anyone with the link can join (Pro feature)
- **Race countdown** — 3-2-1-GO! countdown before race starts; late joiners get a grace period
- **Real-time progress bars** — animated WPM-rate progress bar for all racers; shows who's winning live
- **Error highlighting** — incorrect characters highlighted in red; must fix before advancing (standard typing game behavior)
- **Race results screen** — WPM, accuracy %, time to finish, position (1st/2nd/etc.) displayed at end

### Text Library
- **Project Gutenberg collection** — curated 500-word passages from 50+ public domain books (Pride & Prejudice, Sherlock Holmes, etc.)
- **Code snippets library** — 30+ real code snippets in Python, JavaScript, TypeScript, and SQL; properly formatted with indentation
- **Quote pack** — 100 famous quotes and short passages (30-60 words each) for quick races
- **Daily challenge text** — one fixed passage per day, same for all players; global leaderboard for that day's text

### Daily Challenge
- **Daily text** — one passage per day, resets at midnight UTC
- **Daily leaderboard** — top 20 players for that day's challenge, publicly visible without account
- **Personal daily record** — logged automatically after completing the challenge (requires account)

### Speed Card (Viral Sharing)
- **Auto-generated speed card** — after every race, generates a shareable card: WPM, accuracy, rank, text excerpt, TypeTown branding
- **One-click copy image** — copies the speed card as PNG to clipboard; paste anywhere
- **Share link** — generates a URL to view the race result and join TypeTown

### User Accounts & Stats
- **Auth** — sign up with email/password or Google OAuth (Supabase Auth)
- **Personal stats dashboard** — last 10 races, personal best WPM, average WPM, average accuracy
- **30-day WPM trend chart** — simple line graph showing WPM over last 30 days
- **Leaderboard** — global top 100 all-time WPM leaderboard (public)

### Core UX
- **Mobile-responsive** — works on iOS/Android browsers (touch keyboard support)
- **Keyboard-accessible** — all core actions accessible via keyboard
- **Cookie consent banner** — GDPR-compliant, shows before any analytics
- **Privacy policy page** — /privacy with data handling details

---

## Should Have (Important but not launch-blocking)

- **Rematch button** — start a new race with the same players immediately after finishing
- **Spectator mode** — watch a race without participating (linked from race URL after race starts)
- **Race history** — full list of past races with WPM, text excerpt, and date (requires account; 30 days for free)
- **Keyboard language toggle** — switch between US QWERTY and UK QWERTY layouts (affects backspace behavior)
- **Text difficulty filter** — filter text library by "easy / medium / hard" (word complexity)
- **Sound effects** — subtle keyclick sounds and a finish bell (toggleable, off by default)
- **Progressive WPM display** — show live WPM during race (not just final WPM)

---

## Could Have (Nice to have, post-launch)

- **Custom text upload** — paste any text to race against; save as a private custom passage (Pro tier)
- **Achievement badges** — "100 WPM Club," "Speed Demon," "Accuracy King" unlockable badges on profile
- **Weekly tournament** — bracket-style weekly tournament with signup; automated scheduling
- **Text-to-room sharing** — highlight any webpage text, right-click "Race this in TypeTown" (browser extension)
- **Language packs** — French, Spanish, German text libraries
- **Profile page** — public profile page with race history and stats (opt-in)
- **Embed widget** — embed a race room in any website (for communities, bootcamps)
- **Slack/Discord bot** — start a TypeTown race from a Slack or Discord channel

---

## Won't Have (yet — explicitly out of scope for MVP)

- **Native mobile apps** — web only for MVP; browser works on mobile
- **Voice typing mode** — out of scope
- **Custom keyboard remapping** — not a keyboard configuration tool
- **Video/streaming integration** — no Twitch-connected race rooms at MVP
- **Team accounts / org billing** — no multi-seat Pro plans at MVP
- **API for third-party integrations** — no public API at MVP
- **AI-generated text** — no AI at MVP; public domain and curated text only
- **Paid tournament prize pools with cash prizes** — liability and compliance complexity; post-launch

---

## Privacy & GDPR Checklist

- [x] No unnecessary data collection — only email (auth), username, and race history
- [x] Cookie consent banner planned (/layout — shows before analytics loads)
- [x] Analytics only loaded after consent (PostHog or Plausible — privacy-first option preferred)
- [x] localStorage usage: race-in-progress state (no tracking)
- [x] Delete account and data export features planned (settings page)
- [x] Clear privacy policy page planned (/privacy)
- [x] Guest mode: no data stored — session only, cleared on browser close
- [x] Rate limiting on all API endpoints (race creation, account creation)
- [x] No secrets in client code (Supabase anon key in client — correct pattern)
- [x] HTTPS enforced (Vercel default)
- [x] Input sanitization on text library content and username fields
- [x] SQL injection protection (Supabase parameterized queries via client SDK)
- [x] RLS (Row Level Security) on all user tables
