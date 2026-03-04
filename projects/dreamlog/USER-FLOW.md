# User Flow: DreamLog

## Primary Flow: Open App → Log Sleep (< 60 seconds)

```
Open App → Morning Log → View Timeline → (after 14 days) See Insights → Share/Export
```

### Step-by-Step

1. **First Launch / Onboarding** (one-time, <2 minutes)
   - Welcome screen: "Understand why you sleep well — or don't."
   - Quick explainer: 3 slides (1. Log each morning, 2. AI finds patterns, 3. Sleep better)
   - "Choose habits to track" — pre-selected common ones (caffeine, exercise, alcohol, stress, screen time). User adds/removes. Can always change later.
   - Set morning reminder time (default: 8:00 AM)
   - "Start your first log" → goes to morning log form

2. **Morning Log** (`/log` — the core daily interaction)
   - **Sleep Quality:** Slider 1-10 with face icons (terrible → amazing)
   - **Bedtime / Wake Time:** Quick time pickers
   - **Wake-ups:** 0-5+ counter
   - **How rested:** Slider 1-10
   - **Yesterday's Habits:** Quick-tap toggles and sliders
     - Caffeine: cups (0-5+), last cup time
     - Exercise: yes/no, type (tap to select from list)
     - Alcohol: drinks (0-5+)
     - Screen time before bed: slider (0-3+ hours)
     - Stress level: 1-10 slider
     - Custom habits: toggles
   - **Notes (optional):** Free text for anything else
   - **Save** → animation confirming entry, streak count update
   - Total time: 30-60 seconds

3. **Dashboard / Timeline** (`/` — home screen)
   - Sleep quality chart (last 7 days default, toggle to 30/90 days)
   - Today's streak count
   - Quick stats: average quality this week, best night, worst night
   - "Log Today" button if not yet logged
   - Scroll down: list view of recent entries with summary

4. **Insights** (`/insights` — premium, unlocks after 14+ days)
   - Top correlations: "Exercise → +1.8 sleep quality" with confidence bar
   - Negative correlations: "Caffeine after 3pm → -2.1 quality" 
   - Weekly summary card: best habits this week, areas to improve
   - Specific recommendations: "Try cutting screen time to under 1hr before bed"
   - "Share insight" button → generates shareable image

5. **Settings** (`/settings`)
   - Edit tracked habits (add/remove categories)
   - Morning reminder time
   - Theme (dark/light/system)
   - Data export (CSV/JSON) — premium
   - Delete all data (with confirmation)
   - Privacy policy link
   - About & version info

## Secondary Flows

### Returning User: Daily Log
1. Open app (or tap morning notification)
2. See dashboard → "Log Today" prompt
3. Complete 30-second log
4. See updated chart + streak
5. (If 14+ days and Pro) See new insight if one was discovered

### Viewing Insights (Pro)
1. Tap "Insights" tab
2. See top positive and negative correlations
3. Tap a correlation for detail view (chart showing days with/without the factor)
4. Share insight as image or export data

### Upgrading to Pro
1. User sees insight teaser: "We found 3 patterns affecting your sleep. Upgrade to see them."
2. Tap "Unlock Insights"
3. In-app purchase (monthly $2.99 / annual $24.99 / lifetime $14.99)
4. Immediate access to all insights, unlimited history, data export

### Retroactive Logging
1. Dashboard shows "You missed yesterday's log. Want to add it now?"
2. Tap → same log form but with yesterday's date pre-selected
3. Log saved. Streak preserved.

### Data Export (Pro)
1. Settings → "Export My Data"
2. Choose format: CSV or JSON
3. File downloaded / share sheet opens
4. Use for: sharing with doctor, personal analysis, backup

## Error & Edge Case Flows

### Fewer than 14 Days of Data
- Insights tab shows: "Keep logging! Your first insights appear after 14 days of data."
- Progress bar: "Day 7 of 14 — halfway to your first insight!"
- Generic sleep tips shown in the meantime

### Missed Multiple Days
- No guilt messaging. Dashboard shows: "Welcome back! Ready to log?"
- Option to retroactively log up to 3 days back
- Streak shows "X of last Y days" — not broken streak counter

### App Offline
- Fully functional. All data in IndexedDB.
- No "offline mode" indicator needed — it's always offline-first
- If Pro insights need server API call: queue request, process when online

### Data Storage Full (unlikely but possible)
- IndexedDB has no hard limit on most browsers (typically 50% of disk)
- If approaching limit: offer data export, then optional cleanup of entries older than 1 year
