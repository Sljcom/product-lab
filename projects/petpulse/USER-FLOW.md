# User Flow: PetPulse

> Step-by-step user journeys through the app
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Primary Flow: First-Time User → First Medication Reminder

The critical path. User must feel organized within 5 minutes.

```
1. [App Launch] → Splash Screen (1 sec)
       ↓
2. [Onboarding 1] — "Welcome to PetPulse"
   - "One dashboard for all your pets' health and care"
   - Illustration: happy pets with health badges
   - [Get Started] button
       ↓
3. [Onboarding 2] — "Add Your First Pet"
   - Name, Species (Dog/Cat/Bird/Reptile/Fish/Small Animal/Other), Breed (optional)
   - Birthdate or age, Weight (optional), Photo (camera or gallery)
   - [Add Pet] button → pet created
       ↓
4. [Onboarding 3] — "Set Up Reminders"
   - Quick-add options: "Add a medication," "Add a feeding schedule," "Add a vet appointment"
   - Pre-populated common items (e.g., heartworm monthly, daily feeding at 7am/5pm)
   - [Skip] or [Done] button
       ↓
5. [Dashboard — Home]
   - Pet card(s) showing name, photo, upcoming tasks
   - "Upcoming" section: next medication, next vet visit, next vaccination due
   - Quick-add FAB (floating action button): add pet, add record, add medication
       ↓
6. [First Notification] — Medication reminder fires at scheduled time
   - Push notification: "Time for Buddy's heartworm medication"
   - User taps notification → opens medication detail
   - [Mark as Given] button → checkmark, timestamp recorded
   - "Great! You're keeping Buddy healthy." confirmation
```

---

## Daily Flow: Medication Confirmation (30 seconds)

```
1. [Push Notification] — "Time for Whiskers' insulin (8am)"
       ↓
2. [Tap Notification] → Medication screen
   - Shows: medication name, dosage, pet name + photo
   - [Mark as Given] button (large, prominent)
       ↓
3. [Confirmation] — "Done! Whiskers' insulin logged at 8:02am"
   - Shows adherence: "28/30 doses this month (93%)"
   - Returns to dashboard or closes
```

**Time to value: Under 10 seconds** (notification → tap → done)

---

## Flow: Adding a New Pet

```
1. [Dashboard] → [+] FAB or "Add Pet" in settings
       ↓
2. [Add Pet Form]
   - Name (required)
   - Species: Dog, Cat, Bird, Reptile, Fish, Small Animal, Other (required)
   - Breed: type-to-search or "Mixed/Unknown" (optional)
   - Birthdate or estimated age (optional)
   - Weight + unit (lbs/kg) (optional)
   - Photo: camera, gallery, or skip (optional)
       ↓
3. [Pet Created] → Redirects to pet detail screen
   - Empty sections ready to populate: Health Records, Medications, Vet Visits, Weight Log
   - Prompt: "Add Buddy's first health record" / "Set up medication reminders"
```

---

## Flow: Logging a Vet Visit

```
1. [Pet Detail] → "Vet Visits" section → [+ Add Visit]
       ↓
2. [Add Vet Visit Form]
   - Date (default: today)
   - Clinic/Vet name (saved for auto-complete next time)
   - Reason: Checkup, Vaccination, Illness, Injury, Surgery, Dental, Other
   - Notes: free text
   - Cost: optional
       ↓
3. [Visit Saved] → appears in vet visit history
   - Vaccination records can be added from this visit
```

---

## Flow: Generating Vet Visit Prep Summary

```
1. [Pet Detail] → [Prepare for Vet Visit] button
       ↓
2. [Vet Prep Summary Screen]
   - Auto-generated summary:
     "Pet: Whiskers (Domestic Shorthair, 14 years)
      Weight: 10.2 lbs (down 0.3 lbs from 3 months ago)
      Medications: Insulin 2 units 2x daily (adherence: 93%)
      Recent notes: Increased thirst noted 2 weeks ago
      Vaccinations: Rabies due in 4 months
      Last vet visit: January 15, 2026 — Annual checkup"
   - [Share] button → copy text, share via messages, or screenshot
   - [Print] option (via system print)
```

---

## Flow: Creating & Sharing a Pet Sitter Care Card

```
1. [Pet Detail] → [Share Care Card] button
       ↓
2. [Care Card Preview]
   - Shows: pet photo, name, age, feeding schedule, medications with times,
     emergency vet contact, behavioral notes, special needs
   - Edit any section before sharing
       ↓
3. [Generate Link] → Creates a shareable web link
   - Link opens in mobile browser — NO app install needed
   - Displays care card with PetPulse branding
   - Owner can revoke link from settings
       ↓
4. [Share] → Send via text, email, AirDrop, etc.
```

---

## Flow: Feeding Confirmation (Multi-Person Household)

```
1. [Push Notification] — "Time to feed Buddy (5pm)"
   - Sent to ALL household members
       ↓
2. [Any household member taps notification]
   - [Mark as Fed] button
       ↓
3. [Confirmation] — "Buddy was fed by Carlos at 5:03pm"
   - All other household members see the update
   - No duplicate feeding
   - Dashboard shows: "Last fed: 5:03pm by Carlos"
```

---

## Flow: Weight Tracking

```
1. [Pet Detail] → "Weight" section → [+ Log Weight]
       ↓
2. [Weight Entry]
   - Weight value + unit (lbs or kg)
   - Date (default: today)
       ↓
3. [Weight Chart Updated]
   - Line graph showing weight over time
   - Trend indicator: gaining / stable / losing
```

---

## Screen Inventory

| Screen | Purpose |
|--------|---------|
| Splash | App loading (1 sec) |
| Onboarding 1 | Welcome |
| Onboarding 2 | Add first pet |
| Onboarding 3 | Set up reminders |
| Dashboard | All pets at a glance + upcoming tasks |
| Pet Detail | Single pet's full info hub |
| Add/Edit Pet | Pet profile form |
| Health Records | Vaccination + health note history |
| Add Health Record | Record entry form |
| Medications | Medication list + adherence |
| Add/Edit Medication | Medication form |
| Medication Confirm | Mark as given |
| Vet Visits | Visit history |
| Add Vet Visit | Visit form |
| Vet Visit Prep | Auto-generated summary |
| Weight Log | Weight entries + chart |
| Feeding Schedule | Feeding times + confirmation |
| Care Card Preview | Shareable care card |
| Settings | Preferences, data management |
| Privacy Policy | Privacy info |
| About | App info |

**Total: 21 screens** (12 primary, 9 secondary)
