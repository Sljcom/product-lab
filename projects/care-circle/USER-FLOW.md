# User Flow: CareCircle

## Primary Flow: First-Time Setup (Landing > Circle Created > First Medication Logged)

1. **Landing Page** — Hero: "Coordinate your loved one's care, together." CTA: "Get Started Free." Feature highlights: medication tracking, activity feed, shared calendar.
2. **Sign Up** — Email + password OR Google OAuth. First name + last name only. No phone number required at signup.
3. **Create Circle** — "Who are you caring for?" Enter care recipient's name and (optional) photo. Circle is created.
4. **Add Medications** — "What medications does [Name] take?" Quick-add form: medication name, dosage, frequency (daily/twice daily/as needed), time of day. Add 1+ medications. "Skip for now" option.
5. **Invite Family** — "Invite your family to [Name]'s care circle." Generate a shareable link (copy to clipboard, share via text, or send email invite). "Skip, I'll add people later."
6. **Dashboard** — The circle's home: activity feed (empty state with encouraging message), today's medication schedule, upcoming appointments, and pending tasks.
7. **First Medication Log** — User taps "Mark as Given" next to a scheduled medication. Confirmation with timestamp and their name auto-logged. Activity feed updates: "[User] gave [Med] to [Name]."

**Time to first value: < 3 minutes from landing page to first medication logged.**

## Secondary Flows

### Flow: Invited Member Joins

1. **Receive invite** — Family member gets a text/email with a link: "Sarah invited you to Mom's Care Circle on CareCircle."
2. **Open link** — Lands on a preview page showing the circle name, who created it, and number of members. CTA: "Join Circle."
3. **Sign Up / Log In** — If new: quick signup (name + email + password or Google). If existing: log in.
4. **Enter Circle** — Immediately see the activity feed with existing entries. See medication schedule, notes, appointments. "Welcome to [Name]'s care circle!" toast.

### Flow: Log a Medication (Daily Core Loop)

1. **Open app** — Dashboard shows today's medication schedule with checkboxes.
2. **Tap "Given"** — Next to the medication name. One tap.
3. **Confirmation** — Green checkmark, timestamp recorded, activity feed updated.
4. **Optional: Add note** — "Tap to add a note about this dose" (e.g., "Took with food," "Seemed nauseous after").
5. **Other members notified** — Push notification to circle members: "[User] gave [Med] to [Name]."

### Flow: Post a Care Note

1. **Tap "+" on activity feed** — Opens note composer.
2. **Write note** — Text field with optional photo attachment (camera or gallery).
3. **Post** — Note appears in feed with timestamp and author. All members see it.
4. **Reactions** — Other members can react (thumbs up, heart) or reply with a comment.

### Flow: Create an Appointment

1. **Navigate to Calendar** — Tap "Calendar" in bottom nav.
2. **Tap "+" or empty date** — Opens appointment form.
3. **Fill in details** — Title ("Cardiology checkup"), date/time, location (optional), assigned member (who's taking them), notes.
4. **Save** — Appears on shared calendar. Assigned member gets a notification. Activity feed updates.
5. **Reminder** — Push notification 1 day before to assigned member.

### Flow: Create and Claim a Task

1. **Navigate to Tasks** — Tap "Tasks" in bottom nav.
2. **Tap "+"** — Opens task form: title, description (optional), due date (optional), assign to (optional, or "Anyone").
3. **Save** — Task appears in task list. If assigned, that member gets notified.
4. **Claim (if unassigned)** — Other members see the task and tap "I'll do this." Task is now assigned to them.
5. **Complete** — Tap checkmark. Activity feed updates: "[User] completed: [Task]."

### Flow: View Medication History (Premium)

1. **Navigate to Medications** — Tap "Meds" in bottom nav.
2. **Select medication** — See full history of when each dose was given, by whom.
3. **Export** — Tap "Export" > choose PDF or CSV > download or share.
4. **Doctor visit** — Show the PDF to the doctor for accurate medication adherence review.

### Flow: Settings & Account

1. **Navigate to Settings** — Tap profile/gear icon.
2. **Options:** Edit profile, notification preferences, circle settings (rename, change photo), manage members (invite, remove, change roles), export data, delete account, privacy policy, cookie preferences.
