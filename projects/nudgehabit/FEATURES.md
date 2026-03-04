# Features: NudgeHabit (MVP)

## Must Have — Core features for launch

### 1. Habit Management
- **Create habits** with name, icon (emoji picker), and color
- **Flexible scheduling:** daily, specific days (Mon/Wed/Fri), or X times per week (e.g., 3x/week)
- **Edit and delete habits**
- **Reorder habits** (drag and drop)
- **Free tier limit:** 5 habits. Pro: unlimited.

### 2. Consistency Score
- **Rolling 30-day consistency percentage** — replaces streaks entirely
- Calculated as: (completed check-ins / planned check-ins) × 100 over the last 30 days
- Grace days are excluded from the denominator (they don't count as "planned")
- Displayed prominently on the dashboard as the primary metric
- Per-habit consistency score AND overall score across all habits

### 3. Daily Check-In
- **Simple tap to complete** — one tap per habit, no friction
- **Undo** — accidentally tapped? Undo within the same day
- **Check-in window:** habits are checkable for the current day only (no retroactive completion except grace days)
- **Quick check-in view:** swipeable cards or checklist, completable in under 30 seconds

### 4. Grace Days
- **Mark any day as a grace day** — before or after the fact (retroactive within 3 days)
- Grace days remove that day from the consistency score denominator
- Visual indicator on the calendar showing grace days
- **Limit:** 4 grace days per rolling 30-day period (prevents gaming the score)

### 5. Growing Garden (Visual Progress)
- **Garden view** showing plants/flowers that grow based on consistency
- Each habit gets its own plant
- Plants grow when habits are completed, stay the same when missed (NOT wilting/dying — no punishment)
- At key milestones (7-day, 30-day, 90-day consistency above 60%), plants evolve/bloom
- Garden is screenshot-friendly (shareable social proof)
- Free tier: basic garden. Pro: custom themes/plants.

### 6. Dashboard
- **Today view:** which habits are scheduled, which are done, overall today progress
- **Consistency score** (prominent, center of dashboard)
- **Garden preview** (miniature, tappable to expand)
- **Gentle encouragement message** (changes based on consistency level, never negative)

### 7. Onboarding
- **3-screen intro:** explain consistency score, grace days, and the garden
- **Add first 3 habits** during onboarding (pre-populated suggestions: exercise, water, reading, meditation, sleep)
- **Set scheduling** for each habit
- Completable in under 2 minutes

### 8. Settings & Account
- **Local-first data storage** (localStorage/IndexedDB) — works offline, no account required
- **Optional account creation** (email + password via Supabase Auth) for cloud sync
- **Export data** (JSON download of all habits and history)
- **Delete all data** (local clear + account deletion if signed in)
- **Privacy policy page** (/privacy)
- **Cookie consent banner** (essential cookies only for MVP — no analytics cookies initially)

### 9. Responsive PWA
- **Mobile-first design** — optimized for phone screens
- **Progressive Web App** with manifest, service worker for offline support
- **Install prompt** — "Add to Home Screen" guidance
- Works on desktop browsers too (responsive layout)

---

## Should Have — Important, not launch-blocking

### 10. ADHD Mode
- **Shorter reminder windows** — configurable check-in reminder times
- **Celebration animations** — confetti/particle effects on habit completion (dopamine hit)
- **Simplified view** — fewer stats, more visual feedback
- Toggle in settings: "ADHD-friendly mode"
- *Could ship in v1.1 within 1-2 weeks post-launch*

### 11. Mood Check-In
- **Optional daily mood rating** (1-5 scale with emoji faces)
- **Mood-habit correlation** visible in analytics (Pro)
- "Low energy day? Here's your easiest habit to start with."
- *Depends on analytics infrastructure — could be v1.1*

### 12. Basic Analytics (Pro)
- **Weekly/monthly consistency trends** (line chart)
- **Best day of the week** (which day has highest completion rate)
- **Habit-by-habit breakdown** (which habits are sticking, which aren't)
- **Streak equivalent:** "Current run" — consecutive days with at least one habit completed (NOT displayed as primary metric)

### 13. Cloud Sync (Pro)
- **Supabase-backed sync** — data syncs across devices when logged in
- Sync is real-time (Supabase Realtime or polling)
- Conflict resolution: last-write-wins with timestamp

### 14. Notifications / Reminders
- **PWA push notifications** (where supported — primarily Android/desktop)
- **Customizable reminder times** per habit
- Gentle tone: "Time for your [habit]! Your garden is growing." NOT "You haven't completed [habit] today!"
- *Note: iOS PWA push notifications are limited — acceptable for MVP*

---

## Could Have — Nice-to-have, post-launch

### 15. Custom Garden Themes (Pro)
- Alternative garden themes: desert (cacti), ocean (coral), space (planets), winter (snow garden)
- Unlockable via consistency milestones or Pro subscription

### 16. Sharing & Social
- **Share garden screenshot** — generated image with stats overlay
- **Weekly progress card** — auto-generated shareable image
- **No social accounts/follows** — this is not a social network

### 17. Widget Support
- Home screen widget showing today's habits and consistency score
- *Requires native wrapper (Capacitor/TWA) — post-MVP*

### 18. Body-Doubling Timer (ADHD)
- Pomodoro-style timer for habit completion ("I'll exercise for 15 minutes")
- Visual timer with garden animation growing in real-time
- *Fun feature but not core — post-MVP*

### 19. Habit Templates
- Pre-built habit bundles: "Morning Routine" (5 habits), "Fitness Basics" (3 habits), "ADHD Starter" (4 habits)
- One-tap import during onboarding or from habit creation screen

---

## Won't Have (Yet) — Explicitly out of scope

- **Social features / friend lists / accountability partners** — adds complexity, privacy concerns, and social pressure (antithetical to guilt-free)
- **AI-powered suggestions** — unnecessary cost and complexity for MVP. Rule-based suggestions work fine.
- **Apple Watch / Wear OS companion** — requires native development, post-MVP
- **Gamification beyond the garden** — no points, levels, badges, leaderboards. The garden IS the gamification.
- **Habit journaling / notes** — adds friction to check-in. Keep it simple.
- **Integration with other apps** (Apple Health, Google Fit, Strava) — post-MVP
- **Multiple languages / i18n** — English only for MVP
- **Team / family plans** — individual tool first
- **Paid ads / marketing spend** — organic launch only
