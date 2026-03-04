# Feature Plan: DreamLog

## Must Have (MVP Launch Blockers)

1. **Morning sleep log** — Core input. Quick form: sleep quality (1-10 slider), bedtime, wake time, number of wake-ups, how rested you feel. Takes under 30 seconds. The entire product depends on this being fast and delightful.

2. **Habit tracking (daily factors)** — Log 4-8 daily factors that might affect sleep: caffeine (cups + time of last), exercise (yes/no + type), alcohol (drinks), screen time before bed, stress level (1-10), any custom factors. Quick-tap interface with toggles and sliders.

3. **Custom habit categories** — Users can add their own factors to track (e.g., "meditation", "late meal", "cold shower", "supplements"). Pre-populated with common ones, user adds what's relevant to them.

4. **Sleep quality timeline** — Visual chart showing sleep quality over time (7-day, 30-day, 90-day views). Simple line or bar chart. This is the first thing users see when they open the app. Shows trends immediately even before AI insights kick in.

5. **Local-first data storage** — All data stored in IndexedDB. No server, no cloud, no account required for core functionality. Data persists across browser sessions. This is the privacy-first promise and must work reliably.

6. **AI pattern analysis (premium)** — After 14+ days of data, analyze correlations between habits and sleep quality. Generate insights like "You sleep 40 min longer when you exercise" or "Caffeine after 3pm correlates with lower sleep quality." Uses statistical correlation, not just simple averages.

7. **Weekly insight report (premium)** — Automated weekly summary: average sleep quality, best/worst nights, top correlating factors, specific recommendations based on patterns found. Displayed in-app with shareable format.

8. **Onboarding flow** — First-time user experience: explain the app's value prop (30 seconds), let user pick which habits to track, set morning reminder time, first log entry. Must be under 2 minutes total.

9. **PWA manifest & offline support** — Installable as PWA on home screen. Works fully offline. Service worker caches the app shell. All functionality available without internet.

10. **Privacy policy page** — Simple, clear privacy policy explaining local-only data storage. No cookies except essential. GDPR-compliant cookie consent if any analytics are used.

## Should Have (Important, Not Launch-Blocking)

1. **Morning push notification** — Configurable reminder to log sleep. Default: 30 min after typical wake time. Gentle, not nagging. "Ready to log last night's sleep?"

2. **Streak tracking** — Visual streak counter showing consecutive days logged. Gentle — missing a day doesn't reset the streak dramatically. "You've logged 12 of the last 14 days" not "Streak broken."

3. **Data export (premium)** — Export all data as JSON or CSV. Useful for sharing with doctors, therapists, or personal analysis. Critical for Robert (retired persona) and data-conscious users.

4. **Wind-down reminder (premium)** — Configurable evening notification: "Time to start winding down." Based on user's target bedtime. Can include personalized tips based on what works for them.

5. **Dark mode** — Essential for a sleep app. Default to dark mode. Respect system preferences. Light mode available.

6. **Retroactive logging** — Allow users to log for yesterday or 2 days ago if they forgot. Important because inconsistent loggers (Jade persona) will miss days.

7. **Sleep score** — Single number (0-100) combining sleep quality, duration, consistency, and habits. Visible on the dashboard. Gives users one thing to optimize.

## Could Have (Post-Launch)

1. **Shareable insight graphics** — Instagram/TikTok-optimized images showing sleep insights. "I sleep 45 min longer when I exercise" with DreamLog branding. Viral growth mechanic for Kayla persona.
2. **Apple Health / Google Fit integration** — Import sleep data from phone's built-in tracking. Reduces manual input for users who already track duration.
3. **Mood tracking** — Add morning mood rating. Correlate mood with sleep quality. Extends into mental health territory.
4. **Sleep sounds/white noise** — Built-in sleep sounds (rain, ocean, white noise). Not core value but retention booster.
5. **Community insights** — Anonymous, aggregated insights: "Users who exercise regularly sleep 30% better on average." Social proof without sharing personal data.
6. **Doctor/therapist sharing** — Generate a formatted PDF report for medical appointments.
7. **Cloud sync (optional)** — Optional Supabase sync for users who want cross-device access. Strictly opt-in, clearly explained.

## Won't Have (Explicitly Out of Scope for MVP)

1. **Microphone-based sleep tracking** — Sleep Cycle's territory. We're a journal, not a tracker. Adding sound analysis would confuse positioning and add complexity.
2. **Wearable integration** — Core value prop is "no wearable needed." Integrations are post-launch.
3. **Social features** — No friends, no sharing, no community feed. Privacy-first means keeping it personal.
4. **AI chatbot / sleep coach** — Not a therapy tool. We show patterns and insights, we don't prescribe.
5. **Medication management** — Too much liability. We track "took medication yes/no" as a habit, not dosages or drug interactions.
