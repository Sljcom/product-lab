# User Flow: ScrollGuard

## Critical Path: Install → First Value ("Aha Moment")

The user must reach the "aha moment" (seeing their content diet breakdown) within 24 hours of install with zero required configuration.

---

## Flow 1: Installation & Onboarding

```
Chrome Web Store listing
  → "Add to Chrome" button
  → Permission dialog: "Read your browsing history"
  → Extension installed → icon appears in toolbar
  → Welcome page opens automatically (new tab)
```

### Welcome Page (Screen 1)
- **Headline:** "Welcome to ScrollGuard — A fitness tracker for your attention"
- **Subtext:** "ScrollGuard silently tracks how you spend your browsing time and shows you a beautiful content diet dashboard. No account needed. All data stays on your device."
- **Visual:** Preview screenshot of the dashboard with sample data
- **CTA:** "Set Up Your Content Budgets" (primary) / "Skip — I'll explore later" (secondary)

### Budget Setup (Screen 2 — Optional)
- **Headline:** "Set your content diet goals"
- **UI:** Category list (Social Media, News, Entertainment, Shopping) with slider for each to set daily time budget (15m / 30m / 1h / 2h / No Limit)
- **Note:** "You can change these anytime in settings"
- **CTA:** "Start Tracking" (primary)

### Tracking Started (Screen 3)
- **Headline:** "You're all set!"
- **Subtext:** "ScrollGuard is now tracking in the background. Check back tomorrow to see your first content diet report."
- **Visual:** Extension icon with a green dot indicating active tracking
- **CTA:** "Close" (the user returns to normal browsing)

---

## Flow 2: Daily Usage — Extension Popup

```
User clicks ScrollGuard extension icon in toolbar
  → Popup opens (400x500px popup window)
```

### Popup Layout
```
┌──────────────────────────────┐
│  ScrollGuard          ⚙️    │  Header + settings gear
│──────────────────────────────│
│  Today                       │
│  Total: 4h 35m              │
│                              │
│  ██████████░░  Social  1:45  │  Category bars with budget
│  ████████░░░░  Work    1:20  │  indicators (green/yellow/red)
│  ███████░░░░░  News    0:55  │
│  ████░░░░░░░░  Learn   0:25  │
│  ██░░░░░░░░░░  Other   0:10  │
│                              │
│  Currently: reddit.com       │  Current site + category
│  Category: Social Media      │
│                              │
│  [   Open Dashboard    ]     │  Full dashboard button
│  [   Pause Tracking  ⏸ ]     │  Pause toggle
└──────────────────────────────┘
```

**Key interactions:**
- Clicking a category bar opens budget editor for that category
- Bars change color based on budget progress: green (0-75%), yellow (75-90%), red (90%+)
- Settings gear opens extension options/settings page
- "Open Dashboard" opens the full dashboard in a new tab
- "Pause Tracking" temporarily stops time recording (icon dims when paused)

---

## Flow 3: Dashboard — Main Experience

```
User clicks "Open Dashboard" from popup
  OR navigates to chrome-extension://[id]/dashboard.html
  → Full-page React application loads
```

### Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🛡️ ScrollGuard                         [Settings] [Export] │
│─────────────────────────────────────────────────────────────│
│                                                             │
│  ┌─ Tab Bar ──────────────────────────────────────────────┐ │
│  │  [Today]  [This Week]  [Budgets]  [Settings]          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ═══════════════════════════════════════════════════════════ │
│                                                             │
│  TODAY (Wednesday, Feb 16)           ◀ Feb 15  |  Feb 17 ▶ │
│                                                             │
│  ┌─── Content Diet ──────┐  ┌─── Top Sites ─────────────┐  │
│  │                       │  │                            │  │
│  │    [Pie Chart]        │  │  1. reddit.com    1:15  🔴 │  │
│  │    showing %          │  │  2. github.com    0:55  🟢 │  │
│  │    per category       │  │  3. youtube.com   0:35  🟡 │  │
│  │                       │  │  4. google.com    0:25  🟢 │  │
│  │  Total: 4h 35m        │  │  5. twitter.com   0:20  🔴 │  │
│  │                       │  │  ...                       │  │
│  └───────────────────────┘  └────────────────────────────┘  │
│                                                             │
│  ┌─── Budget Progress ──────────────────────────────────┐   │
│  │  Social Media   ████████████████░░░░  45/60 min      │   │
│  │  News           ██████████░░░░░░░░░░  25/30 min  ⚠️  │   │
│  │  Entertainment  ████░░░░░░░░░░░░░░░░  15/90 min      │   │
│  │  Shopping       ██░░░░░░░░░░░░░░░░░░   5/30 min      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─── Timeline ─────────────────────────────────────────┐   │
│  │  8AM ▓▓▓▓▓▓▓▓░░░░░░░░  Work                        │   │
│  │  9AM ▓▓▓▓▓▓▓▓▓▓▓▓░░░░  Work                        │   │
│  │ 10AM ████▓▓▓▓▓▓░░░░░░░  Social → Work               │   │
│  │ 11AM ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░  Work                        │   │
│  │ 12PM ░░░░░░░░░░░░░░░░░  Lunch break                 │   │
│  │  1PM ████████░░░░░░░░░  Social Media                 │   │
│  │  ...                                                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Dashboard — Weekly Tab

```
┌─────────────────────────────────────────────────────────────┐
│  THIS WEEK (Feb 10 - Feb 16)        ◀ Prev Week | Next ▶   │
│                                                             │
│  ┌─── Daily Totals (Stacked Bar) ───────────────────────┐   │
│  │   Mon  Tue  Wed  Thu  Fri  Sat  Sun                  │   │
│  │   ▓▓▓  ▓▓▓  ▓▓▓  ▓▓▓  ▓▓▓  ▓▓   ▓                  │   │
│  │   ███  ███  ███  ███  ███  ██   █                    │   │
│  │   ░░░  ░░░  ░░░  ░░░  ░░░  ░    ░                   │   │
│  │                                                      │   │
│  │   Legend: ▓Work ██Social ░░News ▒▒Learn              │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─── Weekly Averages ──────────┐  ┌─── vs Last Week ───┐  │
│  │  Social Media:  1h 32m/day   │  │  Social:  ↓ 18%    │  │
│  │  Work:          3h 15m/day   │  │  Work:    ↑ 5%     │  │
│  │  News:          0h 45m/day   │  │  News:    ↓ 22%    │  │
│  │  Learning:      0h 20m/day   │  │  Learning: ↑ 40%   │  │
│  │  Entertainment: 0h 35m/day   │  │  Entertain: → 0%   │  │
│  │  Shopping:      0h 10m/day   │  │  Shopping: ↓ 50%   │  │
│  └──────────────────────────────┘  └─────────────────────┘  │
│                                                             │
│  ┌─── Highlights ───────────────────────────────────────┐   │
│  │  🏆 Best Day: Thursday — only 35 min social media    │   │
│  │  📈 Biggest Improvement: News down 22% from last wk  │   │
│  │  ⚠️  Most Over Budget: Tuesday — 45 min over Social  │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Flow 4: Setting / Editing Content Budgets

```
User opens Budgets tab in dashboard
  OR clicks a category bar in the popup
  → Budget editor opens
```

### Budget Editor

```
┌─── Content Budgets ─────────────────────────────────┐
│                                                      │
│  Set daily time limits for each category.            │
│  You'll get gentle reminders when approaching your   │
│  budget — never hard blocks.                         │
│                                                      │
│  Social Media     [━━━━━━━━━━━━━●━━━━━]  60 min      │
│  News             [━━━━━━━━●━━━━━━━━━━]  30 min      │
│  Entertainment    [━━━━━━━━━━━━━━━●━━━]  90 min      │
│  Shopping         [━━━━━━━━●━━━━━━━━━━]  30 min      │
│  Learning         [    No Limit Set     ]            │
│  Work             [    No Limit Set     ]            │
│                                                      │
│  Nudge Settings:                                     │
│  ☑ Show at 90% of budget                            │
│  ☑ Show at 100% of budget                           │
│  ☑ Show at 150% of budget                           │
│  Cooldown: [15 minutes ▾] between nudges             │
│                                                      │
│            [Save Changes]                            │
└──────────────────────────────────────────────────────┘
```

---

## Flow 5: Nudge Notifications (In-Page)

```
User is on reddit.com, approaching Social Media budget
  → Background script detects 90% budget threshold crossed
  → Content script injects a subtle banner at the top of the page
```

### Nudge Banner (Injected into Page)

```
┌──────────────────────────────────────────────────────────────┐
│  🛡️ You've used 54 of 60 minutes of your Social Media       │
│     budget today.                                [Dismiss ✕] │
└──────────────────────────────────────────────────────────────┘
```

**Design rules:**
- Fixed position at top of page, above all other content
- Semi-transparent background (white 95% opacity with subtle shadow)
- Dismissible with single click
- After dismissal, no repeat nudge for 15 minutes
- Different urgency levels change the color accent:
  - 90%: blue/neutral
  - 100%: amber/yellow
  - 150%: soft red (still not alarming)

---

## Flow 6: Settings Page

```
User clicks gear icon in popup or Settings tab in dashboard
  → Settings page opens
```

### Settings Sections

1. **Tracking**
   - Pause/Resume tracking toggle
   - Excluded sites (never track: e.g., bank websites, email)
   - Tracking hours (optional: only track 9 AM - 11 PM)

2. **Categories**
   - View default category mappings
   - Override: move a domain to a different category
   - Add custom domains to categories

3. **Budgets**
   - Same as Flow 4 above

4. **Notifications**
   - Enable/disable nudge notifications
   - Budget threshold settings (90%, 100%, 150%)
   - Cooldown period between nudges

5. **Data & Privacy**
   - Clear all data button (with confirmation)
   - Export data as JSON
   - Data retention period (7 days free / 365 days Pro)
   - Link to privacy policy

6. **About**
   - Version number
   - Privacy policy link
   - Website link
   - Rate on Chrome Web Store link

---

## Flow 7: First-Day Return (The "Aha Moment")

This is the most critical flow — it determines whether the user keeps or removes the extension.

```
Day 2 morning: User opens Chrome
  → ScrollGuard has been tracking silently for ~24 hours
  → User clicks extension icon (or sees a reminder notification)
```

### Notification (Day 2 Morning)
- "Your first content diet report is ready! Click to see your breakdown."
- Small badge on the extension icon showing "1" (one new report)

### First Report Experience
- Dashboard opens showing yesterday's full breakdown
- The data tells a story: "You spent 2h 10m on Social Media, 45m on News..."
- The pie chart makes the distribution visually obvious
- Key insight: most users are surprised by how much time goes to social media
- **This is when they set their first budget** — "I want to spend less on social media"
- CTA at the bottom: "Want to set a daily budget for Social Media?" → Opens budget editor

---

## User Journey Summary

| Step | Time After Install | User Action | Product Response |
|------|-------------------|-------------|-----------------|
| 1 | 0 min | Installs from Chrome Web Store | Welcome page + optional budget setup |
| 2 | 0-24 hrs | Browses normally | Silent tracking in background |
| 3 | ~24 hrs | Clicks extension icon | Shows first day's content breakdown |
| 4 | Day 2 | Views dashboard | Full pie chart, timeline, top sites |
| 5 | Day 2 | Sets first budget | "Social Media: 60 min/day" |
| 6 | Day 3+ | Hits budget threshold | Gentle nudge notification appears |
| 7 | Day 3+ | Dismisses nudge, reduces browsing | Feels awareness, not punishment |
| 8 | Week 1 | Checks weekly summary | Sees improvement trends |
| 9 | Week 2-3 | Habits improving | Screenshots progress, shares socially |
| 10 | Month 1 | Considers Pro | Wants 30-day trends + data export |
