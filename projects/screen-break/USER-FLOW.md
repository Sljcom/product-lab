# ScreenBreak — User Flow

## Critical User Journey: Install to First Value

### Step 1: Discovery & Install
- User finds ScreenBreak on Chrome Web Store (search "screen time tracker," "break reminder," or "digital wellness")
- Reads listing: "Free, privacy-first screen time tracker with break reminders and focus mode. All data stays local."
- Clicks "Add to Chrome" → permissions prompt (tabs, notifications, alarms)
- Extension icon appears in toolbar

### Step 2: First-Run Welcome (Inline Popup)
- On first click of the extension icon, a welcome screen replaces the normal popup:
  - ScreenBreak logo + sprout illustration
  - "Welcome to ScreenBreak" heading
  - Three key promises (with Lucide icons): "Your data stays local" (Lock), "Gentle break reminders" (Clock), "Focus when you need it" (Shield)
  - "Quick Setup" button → settings (optional)
  - "Start Tracking" button (primary CTA) → immediately starts tracking, shows normal popup
- No mandatory onboarding — "Start Tracking" skips everything

### Step 3: First Day — Passive Tracking
- Extension silently tracks time per domain as the user browses
- After 20 minutes (default break interval), first break notification appears:
  - Chrome notification: "Time for a quick break! Try: Look at something 20 feet away for 20 seconds (20-20-20 rule)."
  - Actions: "I'll take it" (dismisses and logs compliance), "Snooze 5 min"
- **Aha Moment #1:** The break reminder is genuinely helpful — not annoying

### Step 4: End of First Day — Daily Summary
- User clicks the extension icon out of curiosity
- Popup shows:
  - Total screen time today: "4h 23m"
  - Category donut: Work 58%, Entertainment 22%, Social 14%, Other 6%
  - Top 5 sites with time bars
  - Break compliance: "You took 4 of 12 suggested breaks"
- **Aha Moment #2:** "I had no idea I spent that much time on Reddit" — the data creates self-awareness

### Step 5: Focus Mode (Day 2-3)
- User notices "Start Focus" button in popup
- Taps it → Focus mode setup:
  - Duration selector: 25 min / 50 min / 2 hours / Custom
  - Blocked sites: dropdown of most-visited entertainment/social sites + manual URL entry
  - "Start Focus Session" button
- Focus mode activates:
  - Extension icon changes to show focus indicator (colored badge)
  - Navigating to a blocked site shows the Focus Interstitial page:
    - Calming illustration + "You're in focus mode"
    - Countdown ring showing remaining time
    - "End Session" small link at bottom
    - Override: "Type 'break focus' to override" (friction, not lockout)
- Focus session completes → gentle notification: "Focus session complete! 50 minutes of focused work."
- **Aha Moment #3:** "I got so much done without checking Twitter"

### Step 6: Settings Customization (Day 3-7)
- User opens settings (gear icon in popup):
  - **Break interval:** Change from 20 min to 30 min (or custom)
  - **Blocked sites:** Add/remove sites for focus mode
  - **Category overrides:** Move "YouTube" from Entertainment to Work if they use it for tutorials
  - **Theme:** Switch to dark mode
  - **Notifications:** Enable/disable break reminders, customize sound
  - **Data retention:** Choose how long to keep history (7 days, 30 days, 90 days, forever)
  - **Privacy:** Link to privacy policy, "Delete all data" button

### Step 7: Weekly Pattern Recognition (Week 2+)
- After 7 days, the "Weekly" tab unlocks in the dashboard:
  - Stacked bar chart: daily screen time by category over the past week
  - Average daily screen time with trend arrow
  - Break compliance percentage
  - Focus sessions completed
  - Most improved day / worst day
- **Aha Moment #4:** "My screen time is consistently lower on days I use focus mode"

### Step 8: Premium Discovery (Week 2-4)
- User encounters premium features naturally:
  - Tries to add a 6th blocked site → "Upgrade to premium for unlimited blocked sites ($9.99 one-time)"
  - Tries to view monthly trends → "Unlock full analytics with ScreenBreak Premium"
  - Discovers exercise library preview → "20+ animated exercises available with Premium"
- Premium pitch: "One-time $9.99 — less than one month of RescueTime. Yours forever."
- Payment: Stripe checkout (opens in new tab), license key returned, entered in settings

---

## Secondary Flows

### Flow: Exercise During Break
1. Break reminder notification appears
2. User clicks "I'll take it" or clicks extension icon
3. Exercise card shows in popup: title, text instruction, duration
4. User does the exercise
5. Popup shows "Break completed!" with a small celebration animation
6. Returns to normal tracking view

### Flow: Override Focus Mode
1. User navigates to blocked site during focus mode
2. Interstitial page shows with countdown
3. User types "break focus" in the text input
4. Confirmation dialog: "End your focus session? You had 12 minutes remaining."
5. User confirms → focus mode deactivates, site loads normally
6. Session logged as "ended early" in stats

### Flow: Data Export (Premium)
1. User goes to Settings → Data & Privacy
2. Clicks "Export My Data"
3. Chooses format: CSV or JSON
4. Browser downloads a file: `screenbreak-export-2026-02-20.csv`
5. File contains: date, domain, category, time_seconds

### Flow: Delete All Data
1. User goes to Settings → Data & Privacy
2. Clicks "Delete All My Data"
3. Confirmation dialog: "This will permanently delete all your screen time history, settings, and focus session data. This cannot be undone."
4. User types "delete" to confirm
5. All chrome.storage.local data wiped
6. Extension resets to first-run state

---

## Screen Inventory

| Screen | Type | Key Components |
|--------|------|---------------|
| Extension Popup | Popup (400x500) | Daily stats, category chart, top sites, focus button, break timer |
| Welcome Screen | Popup (first-run) | Logo, welcome message, quick setup, start tracking |
| Focus Setup | Popup sub-view | Duration picker, site blocklist, start button |
| Focus Active | Popup sub-view | Countdown, active badge, end session |
| Focus Interstitial | Full page (content script) | Illustration, countdown ring, override input |
| Settings/Options | Options page (new tab) | All configurable options, privacy, data management |
| Dashboard | Options page tab | Weekly charts, site rankings, break compliance, focus calendar |
| Privacy Policy | Options page tab | Full privacy policy text |
| Premium Upsell | Modal overlay | Feature comparison, pricing, Stripe checkout button |
