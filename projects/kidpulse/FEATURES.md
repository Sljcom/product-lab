# Feature Prioritization: KidPulse (MoSCoW)

## Must Have — Core Value Proposition (MVP)

### Child Profile Management
1. **Create/Edit Child Profiles** — Name, date of birth, gender, photo. Calculates current age automatically. Supports multiple children.
2. **Multi-Child Dashboard** — Overview of all children with quick-access cards showing age, next milestone, upcoming vaccinations, and last logged activity.
3. **Age-Adaptive UI** — Features and content adjust based on child's age. Infant (0-12mo): feeding, sleep, diaper tracking. Toddler (1-3): milestone checklists, potty training. Preschool (3-5): school readiness, activity logging. School-age (5-12): health records, activity schedule, growth tracking.

### Daily Tracking (Infant/Toddler Focus)
4. **Feeding Tracker** — Log breast, bottle, or solid food. Quick one-tap logging with timestamp. Duration for nursing. Amount for bottles. Notes field.
5. **Sleep Tracker** — Log naps and nighttime sleep. Start/stop timer. Summary showing total sleep per day. Simple bar chart for weekly view.
6. **Diaper Tracker** — Quick-tap wet/dirty/both. Notes for unusual observations. Daily count summary.
7. **Quick Log Widget** — One-thumb operation for logging common activities during feeding/nursing. Large touch targets, minimal taps.

### Milestone Tracking
8. **CDC-Based Milestone Checklists** — Age-appropriate milestones (motor, communication, cognitive, social-emotional) based on CDC "Learn the Signs. Act Early." data. Checkboxes with dates. Progress visualization per category.
9. **Custom Milestones** — Add custom milestones beyond CDC list ("First word: Mama," "First steps," "First day of school"). Photo attachment.
10. **Milestone Timeline** — Chronological view of all achieved milestones with dates and photos. Filterable by category.

### Health & Medical Records
11. **Growth Charts** — Height, weight, head circumference entry. WHO/CDC percentile curves for visual comparison. Track over time.
12. **Vaccination Tracker** — CDC recommended vaccination schedule with reminders. Log vaccine name, date, provider. Mark as given/skipped/delayed.
13. **Medical Visit Log** — Log pediatrician visits with date, provider, reason, notes, measurements taken. Quick-reference for next visit.
14. **Medication Tracker** — Active medications with dosage, frequency, start/end dates. Reminders for medication times.

### Privacy & Data
15. **Local-First Storage** — All data stored on device by default (SQLite/Hive). No cloud account required. No data leaves the device unless user opts in.
16. **Data Export** — Export all child data as JSON. Human-readable format. Includes all milestones, health records, growth data.
17. **Delete Child/All Data** — One-tap deletion with double confirmation. Completely removes all data.

### Auth & Accounts
18. **Optional Account** — App works fully without creating an account (local-only). Account creation required only for co-parent sync and milestone sharing.

---

## Should Have — Important but Not Launch-Blocking

### Sharing & Family
19. **Co-Parent Cloud Sync** — Both parents see the same data in real-time. Invite co-parent via email/link. Requires account creation. Real-time sync via Supabase. *(Premium)*
20. **Shareable Milestone Cards** — Generate beautiful, branded cards for milestones (photo + milestone + date + age). Share via messaging apps, email. No account needed for recipients. *(Premium)*
21. **Family Viewer Access** — Read-only link for grandparents/family to see milestone timeline and photos. No app download required (web link). *(Premium)*

### Enhanced Tracking
22. **Photo Attachments** — Attach photos to milestones, activities, and medical visits. Local storage. Photo gallery per child. *(Free: 10 photos/child, Premium: unlimited)*
23. **Advanced Growth Analytics** — Percentile trends over time. Comparison between siblings. Growth velocity charts. *(Premium)*
24. **Activity Log (School-Age)** — Log extracurricular activities, school events, behavioral notes. Weekly/monthly summary. *(Premium)*

### User Experience
25. **Push Notifications** — Vaccination reminders, medication reminders, upcoming milestone windows ("3-month milestones are coming up!").
26. **Dark Mode** — System-matching dark theme.
27. **Onboarding Flow** — Age-appropriate setup wizard when adding a child. Pre-populates relevant tracking features based on child's age.

---

## Could Have — Post-Launch

28. **Memory Book PDF Export** — Auto-generated PDF timeline of milestones + photos organized by month. Printable baby book. *(Premium)*
29. **Developmental Insights** — AI-generated observations based on milestone data ("Emma is ahead on motor skills for her age group"). Gentle, non-anxiety-inducing framing.
30. **Multiple Languages** — Spanish, French, German localization.
31. **Pediatrician Report** — Generate a one-page summary of recent health data, milestones, and concerns to bring to doctor visits.
32. **Apple Watch / Wear OS Complication** — Quick-log feeding/sleep from wrist (especially useful during night feeds).

---

## Won't Have (Yet) — Explicitly Out of Scope

- **Smart device integration** — No IoT device connections (baby monitors, smart feeders). KidPulse is a manual tracker.
- **Community/Social features** — No forums, no comparing kids with others, no social feed. Privacy-first.
- **AI chatbot / parenting advice** — Not a parenting advice platform. Shows milestone data, doesn't prescribe actions.
- **Telemedicine / video calls** — Not a health platform. Track and organize data for your own doctor visits.
- **E-commerce / product recommendations** — No ads, no product links, no affiliate revenue. Trust is the product.
- **Daycare/school integration** — No institutional features. This is for parents, not organizations.

---

## Feature-to-Tier Mapping

| Feature | Free | Premium ($24.99/yr) |
|---------|------|---------------------|
| Children tracked | 1 | Unlimited |
| Daily tracking (feed/sleep/diaper) | Yes | Yes |
| CDC milestone checklists | Yes | Yes |
| Custom milestones | Yes | Yes |
| Growth charts (WHO/CDC) | Basic | Advanced with percentiles + trends |
| Vaccination tracker | Yes | Yes |
| Medical visit log | Yes | Yes |
| Medication tracker/reminders | Yes | Yes |
| Photo attachments | 10/child | Unlimited |
| Co-parent cloud sync | No | Yes |
| Shareable milestone cards | No | Yes |
| Family viewer link | No | Yes |
| Memory book PDF | No | Yes |
| Data export (JSON) | Yes | Yes |
| Dark mode | Yes | Yes |

**Design principle:** Free tier must be genuinely useful for a single child. A first-time parent should be able to track everything about their baby without paying. Premium triggers: second child, co-parent sync, sharing with grandparents, unlimited photos.
