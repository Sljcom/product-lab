# Feature Plan: CareCircle

## Must Have (MVP Launch Blockers)

1. **User Authentication** — Sign up / log in with email + password or Google OAuth. Invite system via shareable link for adding family members to a circle.

2. **Care Circles** — Create a care circle for one loved one. Name it, add a profile photo, and invite family members. Each circle is a self-contained coordination space.

3. **Medication Tracker** — Add medications with name, dosage, frequency, and time of day. One-tap "Given" button to log a dose with automatic timestamp and who administered it. Visual schedule showing upcoming and overdue medications.

4. **Activity Feed** — Chronological feed of all circle activity: medications given, appointments created, tasks completed, notes posted, photos shared. The "home screen" of the app. Reactions (thumbs up, heart) on feed items.

5. **Care Notes** — Post text notes about the care recipient's day, health observations, mood, meals, etc. Attach photos. Visible to all circle members.

6. **Shared Calendar** — Add appointments (doctor visits, therapy sessions, pharmacy pickups). Assign which family member will attend/handle. View as list or calendar grid.

7. **Task List** — Create tasks ("Pick up prescription," "Call insurance," "Buy groceries for Mom"). Assign to family member or leave unassigned for anyone to claim. Mark as complete with timestamp.

8. **Push Notifications** — Notify members when: medication is logged, new note posted, task assigned to them, appointment reminder (1 day before), new member joins circle.

9. **Mobile-First Responsive Design** — Works beautifully on phones (primary use case — logging meds at the bedside) and desktop (secondary — reviewing history).

10. **Privacy & GDPR Compliance** — Cookie consent banner, privacy policy page, data export (JSON), delete account/data, no health data selling.

11. **Onboarding Flow** — Guided setup: create circle > add care recipient > add first medications > invite family members. Under 3 minutes to first value.

## Should Have (Important, Not Blocking)

1. **Medication History & Export** — Full history of all medications given (who, what, when). Export as PDF/CSV for doctor visits.

2. **Member Roles** — Admin (can edit circle settings, add/remove members), Caregiver (full logging access), Viewer (read-only — for extended family who want updates).

3. **Daily Summary Digest** — Optional email sent at end of day summarizing: medications given, notes posted, tasks completed, tomorrow's appointments.

4. **Photo Gallery** — Browse all photos shared in the feed in a grid view. Filter by date.

5. **Recurring Tasks** — Tasks that repeat on a schedule ("Change bedsheets every Tuesday," "Refill prescription every 30 days").

6. **Search & Filter Feed** — Search activity feed by type (medications, notes, tasks) and date range.

## Could Have (Post-Launch)

1. **Multiple Care Circles** — Manage care for multiple loved ones (e.g., both parents in different circles).

2. **Medication Interaction Alerts** — Warn if two medications have known interactions.

3. **Weekly Care Report** — Auto-generated PDF summarizing the week's care activities, trends, and observations.

4. **Dark Mode** — System-aware dark theme.

5. **Localization** — Spanish language support (large Spanish-speaking caregiver population, especially among home health aides).

6. **PWA / Installable** — Add to Home Screen for app-like experience.

7. **Voice Notes** — Record short audio notes when typing is inconvenient.

## Won't Have (Explicitly Out of Scope)

1. **Telehealth / Video Calls** — Not a healthcare platform. Use Zoom/FaceTime for calls.

2. **Medical Record Integration (FHIR/HL7)** — Too complex, compliance-heavy, and expensive for MVP. Families enter data manually.

3. **Insurance / Billing Management** — Not our domain. Use insurance company portals.

4. **AI-Powered Health Recommendations** — Legal liability concerns. We organize and coordinate, not diagnose.

5. **Marketplace for Caregivers** — Not a staffing platform. Use Care.com for hiring.

6. **Wearable Device Integration** — No smartwatch/fitness tracker data import. Too many device types, too much integration complexity.
