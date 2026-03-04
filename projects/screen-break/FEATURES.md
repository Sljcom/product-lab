# ScreenBreak — Feature List (MoSCoW)

## Must Have (MVP Core — delivers the primary value)

1. **Automatic Screen Time Tracking** — Background tab/window event monitoring. Tracks active time per domain, grouped into categories (work, social, entertainment, news, shopping, other). Uses chrome.tabs and chrome.windows APIs. Minimal CPU footprint.

2. **Category Auto-Detection** — Predefined site-to-category mapping for 500+ popular domains (Google Docs → work, Reddit → social, YouTube → entertainment, etc.). Unknown sites get classified by ML heuristics or default to "other." Users can reclassify any domain.

3. **Daily Summary View** — Extension popup shows today's screen time: total hours, top 5 sites with time bars, category breakdown pie/donut chart, comparison to yesterday. Clean, scannable, non-judgmental design.

4. **Break Reminders** — Configurable interval (default: 20 minutes for 20-20-20 rule). Gentle Chrome notification with dismiss/snooze. Each reminder suggests a micro-exercise (3 built-in: neck roll, eye rest, shoulder stretch). Respects "Do Not Disturb" and focus mode active sessions.

5. **Focus Mode** — User selects sites to block (up to 5 on free tier). Activates for a configurable duration (25min, 50min, 2h, or custom). Blocked sites show a branded "You're in focus mode" interstitial page with remaining time and an override option (requires typing a confirmation phrase to prevent impulse clicks). Visual indicator on extension icon when focus mode is active.

6. **Micro-Exercise Suggestions** — 3 exercises for free tier (neck roll, 20-20-20 eye rest, shoulder/arm stretch). Each has a title, brief text instruction, and estimated time (10-30 seconds). Shown in break reminder notifications and accessible from popup.

7. **Extension Popup UI** — Clean, modern React popup (400x500px). Shows: today's stats (time + chart), quick-start focus mode button, next break countdown, settings access. Dark and light mode.

8. **Settings Page** — Configurable: break interval, focus mode duration, blocked sites list, category overrides, notification preferences, theme (light/dark/system), data retention period.

9. **Privacy Policy Page** — Built into the extension options page. Clear, simple explanation: "ScreenBreak stores all data locally in your browser. Nothing is ever sent to a server. No cookies, no tracking, no analytics."

10. **Responsive Focus Interstitial** — When a user navigates to a blocked site during focus mode, show a full-page branded screen: "You're in focus mode. X minutes remaining." with a calming illustration, the option to end the session, or an override requiring typing "I want to break focus" (friction, not punishment).

11. **Dark/Light Mode** — System-preference-aware theme toggle. All UI components (popup, options, interstitial, dashboard) respect the theme.

## Should Have (Post-Launch Sprint 1)

1. **Weekly Wellness Report** — In-extension dashboard page showing 7-day trends: total screen time, category breakdown over time, break compliance rate, focus sessions completed, top sites comparison. Available in free tier with limited history (7 days), unlimited history in premium.

2. **Focus Streaks & Achievements** — Track consecutive days of completing at least one focus session. Achievements: "First Focus" (1 session), "Week Warrior" (7-day streak), "Focus Master" (30-day streak). Gamification without judgment.

3. **Scheduled Focus Sessions** — Pre-schedule recurring focus sessions (e.g., every weekday 9-11 AM). Auto-activates blocking without manual start.

4. **Data Export** — Export all tracking data as CSV or JSON. Covers the GDPR right-to-portability requirement. Accessible from settings.

5. **Custom Categories** — Users create custom categories and assign sites to them. E.g., "Client Work" (specific client portals), "Learning" (course sites).

6. **Extended Exercise Library** — 20+ animated micro-exercises: wrist stretches (RSI), back exercises, breathing techniques, eye exercises. Short animated SVG guides for each.

## Could Have (Post-Launch Sprint 2+)

1. **Monthly Trend Analytics** — Long-term patterns, month-over-month comparisons, heatmap of productive hours.
2. **Smart Break Scheduling** — AI-suggested break times based on usage patterns (e.g., "You tend to lose focus after 45 minutes — try a break then").
3. **Theme Packs** — Visual customization: "Forest Calm," "Ocean Deep," "Sunset Glow," "Midnight OLED."
4. **Cross-Browser Sync** — Optional encrypted sync between Chrome/Edge/Brave instances.
5. **Team Wellness Dashboard** — Anonymized aggregate data for company wellness programs.
6. **Integration with Calendar** — Auto-schedule focus sessions around calendar events.

## Won't Have (Not in MVP — Explicitly Out of Scope)

1. Desktop app or system-level tracking (browser extension only)
2. Mobile app (browser extensions don't exist on mobile)
3. User accounts or cloud sync (all local for MVP)
4. Social features or leaderboards (privacy conflicts)
5. AI-generated wellness advice (liability concerns)
6. Website or app blocking beyond Chrome (no system-level firewall)
7. Video/audio break content (too heavy for extension, text/SVG only)
8. Multi-language support (English only for MVP)
