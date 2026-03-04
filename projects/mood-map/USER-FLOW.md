# User Flow: MoodMap

## Critical Path: Landing → First Mood Logged + Visible on Map (Under 90 seconds)

The aha moment for MoodMap is seeing your first colored pin drop on a real map of YOUR current location. This must happen within the first 90 seconds.

---

## Flow 1: New Visitor → First Log (Primary Onboarding)

**Screen 1: Landing Page** (unauthenticated)
- Hero: "Discover where you feel your best" + animated mood map showing 30+ colorful pins across a city
- 3-feature callout row: [5-second logging] [Interactive map] [Pattern discovery]
- CTA: "Start Mapping — It's Free" (no email required to start)
- Secondary: "Sign in" for returning users
- Cookie consent banner at bottom (equal Accept/Reject)

**Screen 2: Guest Mode Start** (after clicking CTA)
- "Log your first mood — no account needed"
- Mood scale: 5 large circular buttons, colored and labeled
  - [Very Low] [Low] [Neutral] [Good] [Excellent]
- "Where are you?" — browser Geolocation prompt fires automatically with context:
  - In-app text above the prompt: "We'll tag this to your location. Your location stays on your device."
  - If user approves: GPS captured silently, green checkmark "Location captured"
  - If user declines: text field appears "Type your location (optional): [_______]"
- Optional note: small text field "Add a note (optional)"
- Big primary button: "Save My Mood"

**Screen 3: Map View (First Pin Drop)**
- Map zooms to user's current location
- Animated pin drops at their GPS coordinate, colored to match their mood level
- Tooltip auto-opens: "Your first mood logged! [Mood emoji-free icon] [Neutral] · [Location] · Just now"
- Toast notification: "Log again tomorrow to start seeing patterns"
- Navigation: [Map] [History] [My Places] [Settings]

**Screen 4: Account Prompt** (gentle, 5+ seconds after first pin visible)
- Soft banner at top: "Create a free account to save your mood map across devices →"
- Users can continue without creating an account — all data stays in localStorage

**If user creates account:**
- Email + password or Google OAuth
- Data migration: exports localStorage entries → imports to Supabase under new user record
- Account creation = automatic cloud sync ON (user can turn it off in Settings)

---

## Flow 2: Returning User → Daily Log (Habit Loop)

**Entry:** Opens app → goes directly to Map View (no landing page)

1. Sees their existing mood pins on the map
2. Taps the floating [+ Log Mood] button (always visible, bottom-right)
3. Bottom sheet slides up: 5 mood scale buttons
4. Taps their mood
5. GPS auto-captured (already have permission from first login) OR uses cached last-known location
6. Optional note field auto-focuses
7. Taps "Save" → bottom sheet closes → new pin animates onto map
8. Total time: 5-10 seconds

---

## Flow 3: Pattern Discovery (The Aha Moment)

**After 7+ days of logging:**

1. User opens [My Places] tab
2. Sees their most-visited locations ranked by average mood
3. Top cards show: "Your best place: 📍 [Place Name] — avg mood 4.1/5" and "Your stress zone: 📍 [Place Name] — avg mood 2.3/5"
4. User taps a place → sees all pins at that location with timeline
5. "See full correlation charts — Upgrade to Pro" CTA for deeper analysis

**Viral moment:**
- [Share My Map] button generates a shareable image: blurred location (for privacy), colorful mood pins, "3 months of my mood — tracked by MoodMap"
- Share card includes: average mood, top place, total entries logged, MoodMap URL

---

## Flow 4: Pro Upgrade

1. User hits "Full history" limit (90 days on free tier) OR taps "Correlation charts" (Pro)
2. Upgrade modal: side-by-side Free vs. Pro comparison
3. "Start 7-day free trial" → Stripe checkout
4. After checkout: Pro badge appears in profile; correlation charts unlock; full history visible
5. Confirmation screen: "You're now Pro — your full history is loading..."

---

## Flow 5: Settings & Privacy

**Settings page:**
- Location preferences: "Location sharing" toggle (off = all future entries stored locally, no cloud upload)
- Notification: daily reminder toggle + time picker
- Export data: "Download my data (JSON)" button
- Cookie preferences: revisit consent
- Delete account: red "Delete Account" button → confirmation modal with type-to-confirm → wipes all Supabase records + clears localStorage

**Privacy page (/privacy):**
- Plain English: what data is collected, where it's stored, GPS policy, how to delete

---

## Screen Map Summary

```
Landing (/)
  └─ [Start Mapping] → First Log Modal → Map View (/map)
                                             ├─ Log button → Quick Log Sheet
                                             ├─ Tab: History (/history)
                                             ├─ Tab: My Places (/places)
                                             ├─ Tab: Settings (/settings)
                                             │      ├─ Export Data
                                             │      ├─ Cookie Preferences
                                             │      └─ Delete Account
                                             └─ Upgrade Modal → Stripe Checkout
Privacy page (/privacy)
Auth pages (/login, /signup)
```
