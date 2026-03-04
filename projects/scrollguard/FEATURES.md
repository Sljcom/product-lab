# Features: ScrollGuard MVP (MoSCoW)

## Must Have — Core Value (Launch-Blocking)

### M1: Passive Browsing Tracker (Extension Background Script)
Silently monitors the active tab and records time spent on each domain. Uses `chrome.tabs.onActivated`, `chrome.tabs.onUpdated`, and `chrome.windows.onFocusChanged` to track the active URL. Stores timestamped records in `chrome.storage.local`. Handles idle detection — if the user is AFK for 60+ seconds, stop counting time. No network requests — all data stays local.

### M2: Content Categorization Engine
Maps domains (and optionally URL paths) to content categories:
- **Social Media:** reddit.com, twitter.com/x.com, facebook.com, instagram.com, tiktok.com, threads.net, mastodon instances, bluesky
- **News:** cnn.com, bbc.com, nytimes.com, theguardian.com, news.ycombinator.com, and other major news domains
- **Entertainment:** youtube.com, twitch.tv, netflix.com, spotify.com, etc.
- **Work/Productivity:** google docs/sheets/slides, notion.so, slack.com, github.com, jira, confluence, linear.app
- **Learning:** stackoverflow.com, developer docs, medium.com (articles), udemy, coursera, edx, wikipedia
- **Shopping:** amazon.com, ebay.com, etsy.com, other major retail
- **Other:** anything not categorized above

Ships with a built-in mapping of 200+ popular domains. User can customize category assignments. For unknown domains, defaults to "Other." No AI/ML needed — simple domain + path matching is sufficient for MVP.

### M3: Extension Popup — Quick Stats View
Clicking the extension icon opens a small popup showing:
- Today's time breakdown by category (small horizontal bar chart or mini pie)
- Total tracked time today
- Current site's category
- "Open Dashboard" button

### M4: Dashboard — Daily View
Full-page dashboard (opens as extension page `chrome-extension://[id]/dashboard.html`) showing:
- **Pie chart** of today's content diet by category
- **Bar chart** of time per category
- **Top sites** list (top 10 most-visited domains today with time and category)
- **Timeline** — hourly breakdown of what categories were active (like a Gantt chart)
- Date picker to view previous days (last 7 days for free tier)

### M5: Dashboard — Weekly Summary
A weekly view showing:
- Daily totals for the past 7 days (stacked bar chart)
- Average daily breakdown by category
- Comparison to previous week ("Social media: -15% vs last week")
- "Best day" and "Worst day" highlights

### M6: Content Budgets
Users can set a daily time budget for any category (e.g., "Social Media: max 60 minutes/day"). When a budget is set:
- The popup shows progress toward the budget (colored bar: green → yellow → red)
- When the user reaches 90% of the budget, a gentle notification appears
- When the budget is exceeded, the notification is more prominent
- Budgets reset at midnight (local time)
- No blocking — just awareness and gentle nudges

### M7: Gentle Nudge Notifications
When a budget is approaching or exceeded:
- **At 90%:** Small, non-intrusive banner at the top of the current page: "You've used 54 of 60 minutes of your Social Media budget today."
- **At 100%:** Slightly more prominent notification: "You've exceeded your Social Media budget. Time to switch to something else?"
- **At 150%:** Final nudge: "You're 30 minutes over your Social Media budget."
- All nudges are dismissible with one click. No repeat nudge for 15 minutes after dismissal.
- Nudge style: subtle, supportive, never shaming.

### M8: Data Persistence & Storage Management
All data stored in `chrome.storage.local`:
- Free tier: 7 days of history retained, older data auto-purged
- Pro tier: 365 days of history
- Storage format: efficient JSON structures (daily summaries + per-domain detail)
- Storage quota management: Chrome allows 10MB for `chrome.storage.local` (unlimited with `unlimitedStorage` permission). Design data format to stay well within 10MB for a year of data.

### M9: Privacy & Data Controls
- Settings page with clear explanation of what data is collected
- "Clear All Data" button that wipes all stored browsing data
- "Pause Tracking" toggle to temporarily stop recording
- No data ever leaves the browser (free tier)
- Privacy-first messaging throughout the UI

### M10: Onboarding Flow
First-time install experience:
1. Welcome page explaining what ScrollGuard does
2. Brief privacy explainer: "All your data stays on your device"
3. Optional: set initial content budgets (can skip)
4. "Start tracking" CTA

---

## Should Have — Important but Not Launch-Blocking

### S1: Custom Categories
Allow users to override the default category for any domain. E.g., move "reddit.com" from "Social Media" to "Learning" if they only use Reddit for programming subreddits. Settings page with a simple domain → category mapping editor.

### S2: Streak Tracking
Track consecutive days of staying within all budgets. Display a streak counter on the dashboard. Losing a streak is a motivator — gamification without being preachy.

### S3: Export Data (JSON)
Users can export their full browsing data as a JSON file. Important for privacy (GDPR data portability) and for power users who want to run their own analysis.

### S4: Dark Mode
Dashboard and popup support dark mode, following system preference with a manual toggle.

### S5: Keyboard Shortcut
Global keyboard shortcut to open the popup or dashboard quickly. Default: `Ctrl+Shift+G` / `Cmd+Shift+G`.

---

## Could Have — Post-Launch Enhancements

### C1: Weekly Email Digest (Pro)
Send a weekly summary email with key metrics, trends, and encouragement. Requires account creation and email. Post-MVP feature.

### C2: Cross-Device Sync (Pro)
Sync browsing data across multiple Chrome instances (work laptop + home desktop). End-to-end encrypted. Requires Supabase backend. Post-MVP.

### C3: Focus Mode
A voluntary "focus session" that temporarily makes nudges more aggressive for selected categories. Timer-based (25min/50min/custom Pomodoro). Not blocking — just more frequent nudges.

### C4: Monthly/Yearly Trend Views (Pro)
Extended timeline views showing browsing trends over 30, 90, or 365 days. Requires longer data retention (Pro tier).

### C5: Shareable Progress Cards
Generate a beautiful image card showing weekly improvement that users can share on social media. Built-in viral loop.

### C6: Firefox Extension
Port to Firefox using WebExtension APIs. Same functionality, different browser.

---

## Won't Have (Yet) — Explicitly Out of Scope

- **Mobile app** — ScrollGuard is a browser extension. Mobile browsing is a different product.
- **Website/app blocking** — Intentionally not a blocker. This is an awareness tool.
- **AI-powered content analysis** — No reading page content. Just domain + path matching.
- **Team/workplace features** — B2B is a post-PMF expansion.
- **Social features** — No friends, leaderboards, or social comparison in MVP.
- **Browser history import** — Don't retroactively categorize past browsing. Start fresh.
- **Detailed per-page tracking** — Track at domain/path level, not individual page titles.
- **Account system** — Free tier is fully anonymous, no sign-up required. Account only needed for Pro features (post-MVP).
