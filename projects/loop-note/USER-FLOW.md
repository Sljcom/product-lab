# User Flow: LoopNote

## Critical Path — New User to First Journal Entry

The "aha moment" for LoopNote: **hearing your own voice transcribed and seeing your mood tracked in under 3 minutes from landing.**

---

## Flow 1: Landing → First Voice Entry (New User)

### Screen 1: Landing Page (`/`)
- **Hero headline**: "Speak your day in 60 seconds"
- **Sub-copy**: "Voice journaling that tracks your mood over time — no typing, no app download"
- **Primary CTA**: "Start journaling free" → goes to `/signup`
- **Secondary CTA**: "See how it works" → smooth scroll to demo section
- **Demo section**: Animated demo showing voice → transcript → mood calendar
- **Social proof**: "500+ people journaling this week" (or similar light social proof)
- **Pricing preview**: "Free forever for core journaling. Pro for advanced insights."

### Screen 2: Sign Up (`/signup`)
- Email + password fields
- "Create free account" button
- Link to login for existing users
- On success: redirect to `/journal` with a welcome modal

### Screen 3: Welcome Modal (first-time only)
- Overlay on the journal page
- Title: "Welcome to LoopNote"
- 3 quick steps shown as icons: Record → Review → Track
- "Try your first entry" button dismisses modal and focuses the record button

---

## Flow 2: Record a Voice Entry

### Journal Page (`/journal`)
**Default state (no entries yet):**
- Large centered record button with microphone icon
- Helper text: "Press and speak — we'll transcribe as you go"
- Empty state below: "Your entries will appear here"

**Step 1: User taps Record button**
- Button pulses with recording animation
- Real-time transcript appears in text area below
- Timer shows elapsed time (stops auto-advancing after 3 minutes, user prompted)
- "Stop Recording" button replaces "Record"

**Step 2: User stops recording**
- Recording stops
- Transcript shown in read-only text area with option to edit
- Mood prompt appears: "How are you feeling?" with 1-5 scale
  - 1 = rough day (red)
  - 2 = below average (orange)
  - 3 = neutral (yellow)
  - 4 = good (lime)
  - 5 = great (green)
- "Skip mood" link available
- "Save Entry" button (auto-saves after 10 seconds if no interaction)

**Step 3: Entry saved**
- Brief success animation (subtle green flash)
- Entry appears at top of entry list below
- Record button resets to idle state
- If first entry: "You just journaled! Check your mood calendar." with arrow pointing to calendar view

---

## Flow 3: Browse Past Entries

### Entry List (lower portion of `/journal` or `/entries` tab)
- Reverse chronological list
- Each entry card shows:
  - Date and time (e.g., "Today, 8:34 AM")
  - Mood dot (colored circle matching 1-5 scale)
  - First 100 characters of transcript
- Click entry → expands in place (or modal) showing full transcript + mood + date

### Entry Detail (expanded card or `/entry/:id`)
- Full transcript text
- Mood indicator with label
- Recording date/time
- Edit transcript (typos happen in STT)
- Delete entry (with confirmation)

---

## Flow 4: Mood Calendar & Stats

### Stats Page (`/stats` or `/calendar` tab)
- **30-day calendar**: Each day is a colored square
  - Gray = no entry
  - Red → yellow → green (mood 1-5)
  - Multiple entries in a day: shows average mood
- **Click a day** → shows entries from that day in a sidebar/drawer
- **Stats row**:
  - Current streak (consecutive days with entries)
  - Total entries
  - Average mood this month
- **Mood over time chart** (basic 30-day line graph — free tier)
  - Locked chart for 90/365 days behind "Upgrade to Pro"

---

## Flow 5: Upgrade to Pro (`/upgrade`)

### Trigger points (contextual throughout app):
- Mood calendar: "Unlock 90-day history" CTA
- Export page: "Upgrade to export as TXT/PDF"
- After 30+ entries: "See your word cloud" teaser

### Upgrade page:
- Monthly ($3.99/mo) vs Annual ($31.99/yr — "save 33%") toggle
- Feature comparison (free vs pro)
- Stripe checkout on click

---

## Flow 6: Export Data (GDPR Compliance)

### Settings Page (`/settings`)
- Change email / password
- **Export data** → downloads JSON file with all entries and mood ratings
- **Delete account** → confirmation modal → deletes all data → redirects to landing

---

## Flow 7: Return User Session

**When user opens app after signup:**
1. Auto-login from persisted Supabase session
2. Land on `/journal` directly (no landing page shown)
3. Latest entry shown at top
4. Record button centered and ready
5. Streak indicator shows (e.g., "3-day streak — keep it going!")

---

## Navigation Structure

```
/                       → Landing page (public)
/signup                 → Create account
/login                  → Sign in
/journal                → Main journaling interface (protected)
  └── /journal/:id      → Single entry view (optional; could be inline)
/stats                  → Mood calendar + statistics (protected)
/settings               → Account settings + export + delete (protected)
/upgrade                → Pricing and upgrade (public)
/privacy                → Privacy policy (public)
```

---

## Aha Moment Timing

| Step | Target Time |
|------|-------------|
| Land on homepage | 0:00 |
| Click "Start journaling free" | 0:10 |
| Complete signup | 0:45 |
| See welcome modal | 0:50 |
| Press record, speak 30-45 seconds | 1:35 |
| See transcript appear live | 1:05 (during recording) |
| Tap mood 4/5 | 1:40 |
| Entry saved | 1:45 |
| **AHA MOMENT: See first entry in calendar** | 1:50 |

Total time from first visit to aha moment: **under 2 minutes.**

---

## Error States

| Scenario | Handling |
|----------|----------|
| Microphone permission denied | Inline warning: "Allow microphone access to use voice recording — or type below" — text fallback unlocks |
| Browser doesn't support Web Speech API | Graceful degradation: text input only shown, voice button disabled with tooltip |
| Network offline | "You're offline — your entry will save when you reconnect" (optimistic UI) |
| Recording too long (3+ min) | Auto-pause with message: "Entry paused at 3 minutes — save this and continue in a new entry" |
| Mood not selected | Auto-skip allowed; no forced interaction |
