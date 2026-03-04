# Feature Planning: MoodMap (MoSCoW)

## Must Have (MVP Core)

### Mood Logging
- **Quick log panel** — floating action button always visible; tap opens a bottom sheet or modal
- **Mood scale** — 5-point scale: Very Low / Low / Neutral / Good / Excellent (soft label names, no clinical terms)
- **Color coding** — each mood level has a distinctive color (5-color spectrum from warm red to deep green — soft, not alarming)
- **Location capture** — auto-captures GPS coordinates via browser Geolocation API when log button is tapped (one-time permission prompt with clear privacy messaging)
- **Manual location** — option to type a place name manually if GPS is unavailable or declined
- **Quick note** — optional text field (100 chars max) — "had a tough meeting", "great walk", "exhausted"
- **Timestamp** — auto-captured (date + time)
- **Entries stored locally** — IndexedDB / localStorage; works offline immediately

### Mood Map View
- **Interactive map** — Leaflet.js with OpenStreetMap tiles (free, no API key needed)
- **Mood pins** — each logged entry appears as a colored circle pin on the map at its GPS coordinates
- **Pin tooltip** — hover/tap a pin shows: mood level, date, time, optional note, place name
- **Time filter** — filter pins by Last 7 days / Last 30 days / Last 90 days / All time (All time = Pro)
- **Mood filter** — show only certain mood levels (e.g., show only "Very Low" and "Low" entries to find stress hotspots)
- **Cluster view** — nearby pins cluster into a count bubble at high zoom-out; reveal individual pins on zoom-in

### Place Insights
- **Top places** — sidebar panel showing the user's most-visited logged locations, ranked by average mood score
- **My Places list** — deduplicated list of locations (grouped by within ~100m radius), each showing average mood and log count
- **Best place / Worst place** — highlighted cards at the top of My Places showing the single location with highest/lowest average mood

### History & Timeline
- **Log history view** — chronological list of all entries (date, mood level, place name, note)
- **Delete entry** — swipe-to-delete or long-press on a log entry
- **Weekly summary** — auto-generated summary at week end: average mood, most visited place, best day of week

### User Accounts & Auth
- **Email/password signup** — Supabase Auth
- **Google OAuth** — for quick onboarding
- **Guest mode** — app is fully functional without an account (localStorage only); account required only for cloud sync

### GDPR & Privacy Compliance
- **Cookie consent banner** — shown before any analytics or non-essential storage; Accept/Reject equally prominent
- **Privacy policy page** (/privacy) — written in plain English; covers location data, account data, cookie types
- **Location consent** — explicit UI prompt explaining what GPS is used for and that it stays on device (by default)
- **Data export** — JSON download of all mood entries with coordinates, timestamps, notes
- **Delete account** — two-step confirmation; deletes all Supabase data; localStorage cleared
- **No passive tracking** — location is only captured when user explicitly taps "Log Mood" — never background-tracked

---

## Should Have

- **Daily reminder** — optional push notification or browser notification at user-configured time: "Time to log your mood"
- **Mood streak** — show how many consecutive days the user has logged at least once
- **Entry edit** — tap an existing entry to edit the note or mood level (not the timestamp/location — those are immutable for data integrity)
- **Named places** — let user label a GPS cluster as "Home", "Office", "Gym" (shows label instead of raw coordinates on map and in My Places)
- **Dark mode** — full dark mode with map tiles that match (dark CartoDB tiles)
- **PWA install** — "Add to Home Screen" so it feels like a native app on mobile
- **Keyboard shortcuts** — log via numeric keys (1-5 for mood level) on desktop

---

## Could Have (Post-launch / Pro Features)

- **Correlation charts** (Pro) — mood vs. location type, vs. day of week, vs. time of day — trend analysis
- **Cloud sync** (Pro) — sync to Supabase for multi-device access; encrypted at rest
- **Full history** (Pro) — entries older than 90 days archived locally but accessible via Pro cloud
- **CSV export** (Pro) — alongside JSON, export compatible with Excel/Python analysis
- **Weather correlation** (Pro) — fetch weather data for the time/location of each log entry (OpenWeatherMap API) and show "mood vs. weather" chart
- **Shareable mood map card** — generate a beautiful image of your mood map for a time period to share on social media (viral growth mechanic)
- **Heatmap view** — overlay of mood density as a heat map (red = stress zones, green = happy zones) — alternative map visualization

---

## Won't Have (Yet)

- **AI mood analysis** — no ML/AI features at MVP
- **Native mobile apps** — PWA covers mobile; native comes post-revenue
- **Social sharing within the app** — MoodMap is private; no public profiles or community feed
- **Third-party integrations** — no Daylio import, no Apple Health sync at MVP
- **Team/organizational features** — single user only
- **Medication or therapy tracking** — not a clinical tool; not the right liability exposure for MVP
- **Biometric data** — no heart rate, no sleep integration at MVP

---

## Privacy & GDPR Checklist

- [x] No unnecessary data collection — only: email (auth), mood entries (user-generated), GPS coordinates (user-triggered)
- [x] Cookie consent banner — GDPR-compliant (Accept + Reject equally visible, no pre-checked boxes)
- [x] Analytics loaded only after consent
- [x] GPS is user-triggered (never background/passive) — explicit consent prompt on first log
- [x] Data stored locally by default — no location data goes to Supabase until user creates account AND opts into sync
- [x] Clear privacy policy page planned (/privacy)
- [x] Data export (JSON) planned — GDPR right to portability
- [x] Delete account + all data planned — GDPR right to erasure
- [x] Input sanitization on note text field (prevent XSS)
- [x] Rate limiting on auth endpoints (Supabase rate limiting)
- [x] HTTPS enforced (Vercel)
- [x] RLS on all Supabase tables (user sees only their data)
- [x] No secrets in client code
- [x] Consent state stored locally — what the user consented to and when
