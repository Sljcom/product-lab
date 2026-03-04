# User Flow: KidPulse

## Primary Flow: Onboarding → Add Child → Track Daily → Review Milestones

### 1. Splash / Welcome Screen
- App logo and tagline: "Track your child's world. From birth to 12."
- CTA: "Get Started" (no account needed — goes straight to adding a child)
- Secondary: "I have an account" (for returning users or co-parent invites)

### 2. Add Child (Onboarding)
- Form: Child's name, date of birth, gender (optional), photo (optional)
- App calculates age and selects appropriate tracking features
- "Your child is 3 months old — we'll show you infant tracking features!"
- On submit → dashboard with the child

### 3. Dashboard (Home Screen)
- **Single child:** Full child card with today's summary (feeds, sleep, diapers logged today), next milestone window, upcoming vaccination
- **Multiple children:** Scrollable child cards, each with a quick summary. Tap to select active child.
- **Quick-log buttons** (bottom of screen): Feed, Sleep, Diaper — one-tap to start logging
- **Navigation bar** (bottom): Dashboard, Milestones, Health, Timeline, Settings

### 4. Quick Logging (Feed/Sleep/Diaper)
- **Feed Log:** Type (breast L/R, bottle, solid), amount/duration, timestamp (defaults to now, adjustable), notes. Large buttons, one-thumb friendly.
- **Sleep Log:** Start time (or tap "Start" to begin timer), end time. Shows duration. Notes.
- **Diaper Log:** Wet, Dirty, or Both. One tap. Timestamp auto-filled. Notes optional.
- All logs save to local Hive storage instantly. No loading spinner, no network wait.

### 5. Milestones Screen
- **Age-appropriate checklist:** Shows milestones for current age window (e.g., "3-month milestones")
- Categories with icons: Motor (running figure), Communication (speech bubble), Cognitive (brain), Social-Emotional (heart)
- Tap a milestone to mark as achieved → date picker (defaults to today) + optional photo
- Progress bar per category: "Motor: 4 of 6 achieved"
- Custom milestone button: "Add custom milestone"
- Scroll through past and upcoming milestone windows

### 6. Health Screen
- **Sub-tabs:** Growth, Vaccinations, Medications, Visits
- **Growth:** Enter height/weight/head circumference. Chart with WHO/CDC percentile curves. Tap to add new measurement.
- **Vaccinations:** CDC schedule shown as checklist grouped by age. Mark as given (with date/provider) or skipped/delayed. Upcoming reminders highlighted.
- **Medications:** Active medication list. Tap to add: name, dosage, frequency, start/end date. Reminder toggle.
- **Visits:** Log pediatrician visit: date, provider, reason, notes, measurements taken. Reverse-chronological list.

### 7. Timeline Screen
- Chronological feed of all activities: milestones achieved, photos added, medical visits, growth measurements
- Filterable: All, Milestones, Health, Photos
- Each entry shows: date, icon, description, photo (if attached)
- This is the "memory book" view — scroll through your child's history

### 8. Settings Screen
- **Profile:** Edit parent name, email (if account created)
- **Children:** Manage child profiles (edit, delete)
- **Premium:** Upgrade to Premium, manage subscription
- **Co-Parent:** Invite co-parent (requires account + Premium)
- **Data:** Export data (JSON), delete all data
- **Privacy:** Privacy policy, terms of service
- **Notifications:** Toggle reminder types (medication, vaccination, milestones)
- **Appearance:** Dark mode toggle

---

## Secondary Flows

### Co-Parent Sync Flow (Premium)
1. Parent A taps Settings → Co-Parent → "Invite Co-Parent"
2. Parent A enters co-parent email → invitation sent
3. Parent B receives email with invite link → downloads app (or opens if installed)
4. Parent B creates account → accepts invite
5. Both parents now see the same child data, synced in real-time
6. Both can log activities — changes sync instantly via Supabase Realtime

### Milestone Card Sharing Flow (Premium)
1. Parent achieves a milestone (e.g., "First steps!")
2. Milestone detail screen shows "Share" button
3. Tap "Share" → generates a beautiful card with: child's photo, milestone name, date, age
4. Share sheet opens → send via WhatsApp, iMessage, email
5. Recipient sees image — no app download needed

### Upgrade Flow
1. User tries to add a second child (or enable sync, or unlock unlimited photos)
2. Paywall screen: "Upgrade to KidPulse Premium"
3. Shows feature comparison (free vs premium)
4. RevenueCat handles subscription purchase via Apple/Google
5. Features unlock immediately

### Privacy & Account
1. App works fully without account (local-only)
2. Account creation only prompted when user wants sync or sharing
3. Privacy policy accessible from Settings → Privacy
4. Delete all data: Settings → Data → Delete → double confirmation

---

## Screen Inventory

| # | Screen | Auth Required? |
|---|--------|---------------|
| 1 | Welcome / Splash | No |
| 2 | Add Child (Onboarding) | No |
| 3 | Dashboard (Home) | No |
| 4 | Quick Log (Feed) | No |
| 5 | Quick Log (Sleep) | No |
| 6 | Quick Log (Diaper) | No |
| 7 | Milestones List | No |
| 8 | Milestone Detail | No |
| 9 | Add Custom Milestone | No |
| 10 | Health: Growth Chart | No |
| 11 | Health: Vaccinations | No |
| 12 | Health: Medications | No |
| 13 | Health: Visits | No |
| 14 | Timeline | No |
| 15 | Settings | No |
| 16 | Settings: Edit Child | No |
| 17 | Settings: Premium/Upgrade | No |
| 18 | Settings: Co-Parent Invite | Account needed |
| 19 | Settings: Data Export/Delete | No |
| 20 | Privacy Policy | No |

**Total: 20 screens** — manageable for MVP.

---

## Key UX Principles

1. **One-thumb operation.** Parents log feeds while nursing, holding a baby. Large touch targets, minimal taps, bottom-sheet modals.
2. **Local-first means instant.** No loading spinners for core operations. Everything saves to Hive instantly. Sync happens silently in background.
3. **No account needed.** The app works fully without signing up. Accounts are only needed for cloud sync and sharing — never for core tracking.
4. **Age-adaptive, not age-gated.** Features evolve as the child grows. A 4-year-old's profile shows milestone checklists, not diaper tracking. But the transition is gradual, not a hard switch.
5. **Calm, not anxious.** Milestone checklists are informational, not alarming. No red warnings, no "your child is behind" messaging. Gentle language: "Milestones typically happen around this time."
