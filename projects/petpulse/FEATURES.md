# Feature Plan: PetPulse

> MoSCoW prioritization for MVP scope
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Must Have (MVP Core — Launch Blockers)

### 1. Multi-Pet Dashboard
- Home screen showing all pets at a glance
- Each pet card: photo, name, species/breed, age, upcoming tasks
- Quick-tap to any pet's detail view
- Support for any pet type (dogs, cats, reptiles, birds, etc.) via custom species entry
- Add/remove pets easily

### 2. Pet Profiles
- Create pet profile: name, species (preset list + custom), breed (optional), birthdate/age, weight, photo
- Edit pet details anytime
- Pet photo that appears everywhere (dashboard, detail, care cards)
- Archive/delete pets (for foster parents who cycle animals)

### 3. Health Records
- Add vaccination records: vaccine name, date given, next due date, vet/clinic
- Pre-populated common vaccine lists (dog: rabies, DHPP, bordetella; cat: FVRCP, rabies, FeLV)
- Add general health notes (free-text entries with date)
- View health history timeline (chronological list of all entries)

### 4. Medication Management & Reminders
- Add medications: name, dosage, frequency (daily/weekly/monthly/custom), time of day
- Push notification reminders at scheduled times
- "Given" confirmation button on notification — tap to mark as administered
- Medication adherence tracking (% of doses given on time)
- Multiple medications per pet with different schedules
- This is the mission-critical feature — reminders MUST be reliable

### 5. Vet Visit Tracking
- Log vet visits: date, clinic/vet name, reason, notes, cost (optional)
- Set reminders for upcoming appointments
- View vet visit history per pet

### 6. Vet Visit Prep Summary
- Auto-generated summary for vet appointments
- Includes: recent weight trend, medication adherence, health notes since last visit, vaccination status
- Shareable as text or screenshot
- Unique differentiator — no competitor does this

### 7. Weight Tracking
- Log weight entries with date
- Weight trend chart (line graph over time)
- Important for puppies/kittens (growth tracking) and pets with weight-related conditions

### 8. Feeding Schedule
- Set feeding times and food type/amount per pet
- Push notification reminders for feeding times
- "Fed" confirmation button — visible to all household members
- "Who fed the pet?" accountability (shows which user marked as fed)
- Critical for multi-person households (Garcia family persona)

### 9. Pet Sitter Care Card
- Generate a shareable link with pet's essential care info
- Includes: feeding schedule, medications, emergency vet contact, behavioral notes, special needs
- Recipient views via mobile web — NO app install required
- Link can be revoked/updated by owner
- Viral discovery mechanic — pet sitters see PetPulse branding

### 10. Settings & Preferences
- Notification preferences (medication, feeding, vet reminders)
- Dark mode / light mode
- Data export (JSON) for all pet data
- Delete all data / reset app
- Privacy policy screen

### 11. Onboarding
- 3-screen flow: Welcome, Add Your First Pet, Set Up Reminders
- Skip option for experienced users
- Guides user to add at least 1 pet and 1 reminder during onboarding

### 12. Privacy & Offline-First
- All data stored locally on device (Isar database)
- No account required for MVP
- No tracking without consent
- Privacy policy accessible from settings and onboarding
- Data export and deletion available

---

## Should Have (Important, Not Launch-Blocking)

### 13. Photo Timeline
- Add photos with date and optional caption per pet
- Chronological photo gallery per pet
- "Look how they've grown!" — tracks visual changes over time
- Shareable individual photos

### 14. Behavioral Notes
- Log behavioral observations: "More energetic today," "Limping on left leg," "Anxious during thunderstorm"
- Date-stamped entries
- Included in vet visit prep summary

### 15. Family/Household Sharing
- Invite household members via link
- Multiple people manage the same pets
- See who gave medication, who fed the pet
- No separate account creation required for invitees

### 16. Expense Tracking
- Log pet expenses: vet bills, food, grooming, supplies
- Monthly/yearly expense summary per pet and total
- Helps with budgeting and insurance claims

### 17. Activity/Exercise Log
- Log walks, playtime, exercise with duration
- Integration potential with Apple Health/Google Fit for step counting

---

## Could Have (Post-Launch, V2+)

### 18. Cloud Sync & Accounts
- Optional Supabase backend for cross-device sync
- Account creation via Supabase Auth
- Sync across phone and tablet
- Data export and account deletion for GDPR

### 19. AI-Generated Health Insights
- "Whiskers has gained 2 lbs in 3 months — consider checking with your vet"
- Pattern detection in behavioral notes
- Not medical advice — clearly labeled as informational

### 20. Barcode Scanner for Pet Food/Meds
- Scan product barcodes to auto-fill medication names and dosages
- Food product lookup for nutritional info

### 21. Multi-Language Support
- Localization for Spanish, French, German initially

### 22. Apple Watch / WearOS Companion
- Quick medication confirmation from watch
- Feeding reminders on wrist

---

## Won't Have Yet (Explicitly Out of Scope)

- **Vet telemedicine** — Pawp does this, not our lane
- **Smart device integration** — No smart collar/feeder APIs in MVP
- **Pet insurance marketplace** — Affiliate opportunity for later
- **Social features / pet community** — No pet social network
- **E-commerce / product recommendations** — No shopping features
- **Training features** — Dogo does this, not our lane
- **GPS tracking** — Whistle/Fi do this with hardware
- **Pet DNA testing** — Out of scope
- **Automated vet record import** — Would need clinic integration, too complex for MVP

---

## Feature Count Summary

| Priority | Count |
|----------|-------|
| Must Have | 12 features |
| Should Have | 5 features |
| Could Have | 5 features |
| Won't Have Yet | 9 features |
