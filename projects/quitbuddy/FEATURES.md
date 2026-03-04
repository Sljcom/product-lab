# QuitBuddy — Feature List (MoSCoW)

## Must Have (MVP — Launch Blockers)

### Core Habit Tracking
- [ ] **Add a habit to quit** — free-text input ("vaping," "social media," "sugar"); no preset list
- [ ] **Quit date / start date** — pick when you started; streak counter begins
- [ ] **Streak counter** — consecutive days without the habit; updates at midnight
- [ ] **Slip logging** — "I slipped today" button; streak resets but total progress isn't lost; slip counted, not punished
- [ ] **Money saved calculator** — optional: enter daily cost of habit; app shows total saved
- [ ] **Milestone badges** — 1 day, 3 days, 1 week, 2 weeks, 1 month, 90 days, 6 months, 1 year

### Anonymous Peer Groups
- [ ] **Join a group** — browse public groups by habit category (Smoking, Alcohol, Social Media, Sugar, Gambling, Other)
- [ ] **Group size limit** — max 10 members per group; keeps it intimate
- [ ] **Daily check-in posts** — post a short text update (280 chars max) to your group each day
- [ ] **React/respond to group posts** — emoji reactions (thumbs up, heart, fist bump) + text reply
- [ ] **Anonymous usernames** — no real name displayed; username is all peers see
- [ ] **No account required to browse** — can see groups without signing up; must join to post

### Crisis Button
- [ ] **SOS / Crisis button** — single tap sends alert to all group members: "⚠️ [Username] needs support right now"
- [ ] **Push notification to group** — immediately notifies active members when SOS fires
- [ ] **Crisis resources footer** — every crisis alert includes: SAMHSA: 1-800-662-4357, Crisis Text Line: Text HOME to 741741
- [ ] **Clear disclaimer** — "QuitBuddy provides peer support, not clinical care"

### Account & Auth
- [ ] **Anonymous start** — track one habit and join one group with just a username (no email)
- [ ] **Email signup** — optional: add email to save progress across devices + receive milestone notifications
- [ ] **Google SSO** — one-click account creation for easier retention
- [ ] **Data persistence** — anonymous progress stored in localStorage; email account stores in Supabase

### GDPR & Privacy
- [ ] **Cookie consent banner** — Accept / Reject equally visible before any analytics load
- [ ] **Privacy policy** (`/privacy`) — what data we collect, how long we keep it
- [ ] **No real name required** — anonymous by design
- [ ] **Delete account** — one-click account deletion removes all data from Supabase
- [ ] **Export data** — download your check-in history as CSV

### Monetization Foundation
- [ ] **Free tier limits** — 1 habit, 1 group, basic check-ins
- [ ] **QuitBuddy Pro gating** — visible Pro features locked behind subscription; clear upgrade prompt
- [ ] **Stripe integration** — $4.99/month and $39.99/year subscriptions

---

## Should Have (High Priority, Not Launch-Blocking)

- [ ] **Group creation** — Pro feature: create your own group, set it as public or private (invite-only)
- [ ] **Multiple habit tracking** — Pro: track up to 5 habits simultaneously with separate streaks
- [ ] **Group notifications** — daily "someone in your group checked in" nudge (opt-in)
- [ ] **Milestone celebrations** — milestone badge triggers a group "celebration" post auto-generated
- [ ] **Progress dashboard** — streak history graph, check-in calendar (GitHub-style heatmap), milestone timeline
- [ ] **Group activity feed** — see all group check-ins in a scrollable feed sorted by recent
- [ ] **Invite a friend** — generate a private group invite link to share via text/WhatsApp

---

## Could Have (Post-Launch)

- [ ] **Habit insights** — weekly summary: "You checked in 6/7 days. Your longest streak is 14 days."
- [ ] **Custom milestone names** — rename "1 Week Free" to something personal
- [ ] **Video check-ins** — 30-second video post to group (privacy-sensitive feature)
- [ ] **Anonymous "buddy" matching** — 1:1 accountability partner matching for extra support
- [ ] **Mental health resource library** — curated articles and tips for each habit category
- [ ] **Dark mode** — toggle for users who prefer it

---

## Won't Have (Yet)

- **Clinical content** — no therapy, no professional advice, no AI therapy chat
- **Real names** — privacy first; never require real name
- **Public leaderboards** — group shame dynamics would harm vulnerable users
- **Ads** — no advertising; ever. Would feel predatory to a vulnerable population.
- **SMS notifications** — push notifications only; phone number never required
- **Group size over 10** — intimacy is the differentiator; bigger groups = broadcast feed

---

## GDPR Checklist

- [x] No unnecessary data collection — anonymous users: just username + habit data locally
- [x] Privacy policy planned (`/privacy`)
- [x] Cookie consent banner planned — Plausible Analytics (privacy-first, cookieless by default)
- [x] Analytics only loaded after consent
- [x] localStorage for anonymous progress — functional, not tracking
- [x] Delete account & data export planned for authenticated users
- [x] Input sanitization on all user-generated content (check-in posts, group names)
- [x] Supabase Auth for authentication (established library)
- [x] Supabase Row Level Security (RLS) — users can only read their own group data
- [x] Content moderation — user reporting for harmful content in group posts
- [x] Crisis resources always displayed — SAMHSA, Crisis Text Line
