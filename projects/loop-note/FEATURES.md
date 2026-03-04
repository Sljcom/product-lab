# Feature Planning: LoopNote (MoSCoW)

## Must Have (MVP Core)

### Core Journaling
- **Voice recording** — press-to-record using Web Speech API (Chrome/Edge/Safari); real-time transcript appears while speaking
- **Text fallback** — type journal entries manually (essential per persona testing — Sofia's objection)
- **Entry saved automatically** — no "save" button needed; auto-saves after recording stops or typing pauses
- **Mood rating** — optional 1-5 scale emoji picker after each entry (can skip)
- **Entry list** — chronological reverse list of all entries with date, mood indicator, excerpt

### Mood Visualization (Free tier)
- **30-day mood calendar** — color-coded calendar squares (1-5 scale: red → yellow → green)
- **Entry count streak** — consecutive days with entries
- **Basic stats** — total entries, average mood this week, longest streak

### Account
- Email + password authentication (Supabase)
- Session persistence
- Password reset via email

### Privacy & GDPR
- Privacy policy page (`/privacy`)
- Cookie consent banner (Accept / Reject)
- Account deletion (removes all entries + profile)
- Data export: full journal as JSON (free) + TXT/PDF (Pro)

---

## Should Have (Pro Features / V1.1)

- **Full mood history charts** — line graph over 30/90/365 days (Pro)
- **Word cloud** — most common words across entries (Pro)
- **Pattern insights** — "Your mood tends to be higher on weekends" (Pro)
- **Audio playback** — store and replay the actual audio recording (Pro; free stores only transcript)
- **TXT/PDF export** — formatted export of all entries (Pro)
- **Unlimited export** — free tier exports only 5 entries; Pro is unlimited
- **Custom themes** — 3 visual themes (dark, light, nature) — (Pro)
- **Tag system** — add tags like #work, #health, #gratitude to entries

---

## Could Have (V2)

- **Daily reminder notifications** — browser push notifications at chosen time
- **Therapist sharing mode** — generate a shareable mood report link for 1 therapist
- **Smart prompts** — suggested questions if you're not sure what to say
- **iOS/Android app** — native voice recording with better mic access
- **Streak system with milestones** — "10 day streak!" celebrations

---

## Won't Have (MVP Scope Exclusions)

- AI analysis of entries (explicitly not an AI product)
- Social sharing of individual entries (private only)
- Group journaling / shared journals
- Video entries
- Calendar integrations
