# HobbyHub — User Flow

> Phase 4 Design | 2026-02-15

---

## Core Screens (8 total)

| # | Screen | Route | Type | Description |
|---|--------|-------|------|-------------|
| 1 | Landing Page | `/` | Public SSR | Hero, search bar, featured groups, CTA |
| 2 | Browse / Search | `/groups` | Public SSR | Search/filter groups by category + location |
| 3 | Group Page | `/groups/[slug]` | Public SSR | Group profile, upcoming events, members, join |
| 4 | Event Detail | `/groups/[slug]/events/[eventId]` | Public SSR | Event info, RSVP buttons, attendee list |
| 5 | Dashboard | `/dashboard` | Authenticated | My groups, upcoming events across all groups |
| 6 | Create/Edit Group | `/groups/new` / `/groups/[slug]/edit` | Authenticated | Group creation wizard / settings |
| 7 | Create/Edit Event | `/groups/[slug]/events/new` | Authenticated (organizer) | Event form with recurring options |
| 8 | Auth Page | `/auth` | Public | Sign in / sign up with email or Google |

**Supporting Pages (not counted as core screens):**
- `/privacy` — Privacy policy (GDPR)
- `/terms` — Terms of service
- `/profile` — User profile settings, account deletion, data export
- `/groups/[slug]/members` — Full member list for a group

---

## Critical User Journey: Organizer Creates a Group

**Goal:** Organizer goes from landing page to having a group with an event and shareable link. Must happen within 3 clicks + form fills.

### Step-by-Step

```
1. LANDING PAGE (/)
   ├── Hero: "Organize your hobby group for free"
   ├── Search bar: "Find groups near you"
   ├── [Create a Group] button (prominent CTA)
   └── Featured/popular groups below the fold

2. Click [Create a Group]
   └── If not signed in → AUTH PAGE (/auth)
       ├── "Sign in with Google" (primary — 1 click)
       ├── "Sign in with email" (secondary)
       └── After auth → redirect to group creation

3. CREATE GROUP WIZARD (/groups/new) — 3-step wizard
   ├── Step 1: Basics
   │   ├── Group name (required)
   │   ├── Category dropdown (Book Club, Sports, Running, Board Games, etc.)
   │   ├── City / Area (required)
   │   └── [Next]
   ├── Step 2: Details
   │   ├── Description (optional, textarea)
   │   ├── Cover photo upload (optional)
   │   ├── Visibility: Public / Private (default: Public)
   │   └── [Next]
   └── Step 3: First Event (optional but encouraged)
       ├── "Schedule your first event?"
       ├── Event title, date/time, location
       ├── Recurring? (toggle → frequency picker)
       └── [Create Group]

4. GROUP PAGE (/groups/[slug]) — Group is live!
   ├── Shows group name, description, category, location
   ├── Shareable join link (copy to clipboard button)
   ├── Upcoming events section
   ├── Member count: "1 member" (the organizer)
   ├── [Share Group] button (copy link, or share to social)
   └── [Create Event] button (for organizer)
```

**Aha moment timing:** The organizer sees their live group page with a shareable link in **under 3 minutes** from landing. They text the link to their group chat. Members start joining. RSVPs roll in.

---

## Critical User Journey: Member Joins and RSVPs

**Goal:** A member clicks a shared link, sees the group, joins, and RSVPs for an event. Must happen within 3 clicks.

### Step-by-Step

```
1. SHARED LINK → GROUP PAGE (/groups/[slug])
   ├── Public page — no auth required to view
   ├── Shows: group name, description, upcoming events, member count
   ├── [Join Group] button (prominent)
   └── Can see event details without joining

2. Click [Join Group]
   └── If not signed in → AUTH PAGE (/auth)
       ├── "Sign in with Google" (1 click)
       ├── "Sign in with email"
       └── After auth → auto-join group, redirect back to group page

3. GROUP PAGE (/groups/[slug]) — Now a member
   ├── Welcome message: "You joined [Group Name]!"
   ├── Upcoming events with RSVP buttons
   └── Click on an event → EVENT DETAIL PAGE

4. EVENT DETAIL PAGE (/groups/[slug]/events/[eventId])
   ├── Event title, date/time, location (with map link)
   ├── Description
   ├── RSVP buttons: [Going] [Maybe] [Can't Make It]
   ├── Attendee list: "12 going, 3 maybe"
   ├── Capacity indicator if limited
   └── Add to calendar button (Google Calendar / iCal)

5. Click [Going]
   ├── RSVP confirmed — button changes to "You're going ✓"
   ├── Added to attendee list
   └── Will receive email reminders (2 days before, day-of)
```

**Click count from shared link to RSVP:** 3 clicks (Join → Sign in with Google → Going). The core value (knowing you're going and seeing who else is) is delivered immediately.

---

## Critical User Journey: Discovery User Finds a Group

**Goal:** Someone searches for a local hobby group, finds one on HobbyHub, and joins.

### Step-by-Step

```
1. GOOGLE SEARCH: "pickleball group austin"
   └── HobbyHub group page ranks in results (SSR + SEO metadata)

2. GROUP PAGE (/groups/austin-pickleball-league) — from Google
   ├── Full group info visible without auth
   ├── Upcoming events with dates and locations
   ├── "42 members" — social proof
   ├── [Join Group] CTA
   └── Meta tags: "Austin Pickleball League — Free pickup games every week"

   OR

1. LANDING PAGE (/)
   ├── Type "pickleball" in search bar
   └── Select "Austin, TX" as location

2. BROWSE PAGE (/groups?category=sports&location=austin)
   ├── List of matching groups
   ├── Each card shows: name, category, member count, next event date
   └── Click a group → GROUP PAGE

3. GROUP PAGE → [Join Group] → Auth → RSVP (same as member flow above)
```

**Key design requirement:** Group pages must be fully viewable without authentication. The join/RSVP step is where auth is required. Never gate content behind a signup wall.

---

## Organizer Dashboard Flow

```
DASHBOARD (/dashboard)
├── "My Groups" section
│   ├── Groups I organize (with quick stats: members, upcoming events)
│   └── Groups I'm a member of (with next event date)
├── "Upcoming Events" section (across all groups, chronological)
│   └── Each shows: event name, group, date, RSVP count
├── Quick actions:
│   ├── [Create a Group]
│   └── [Create an Event] (dropdown to select which group)
└── Notification badges (new members, RSVP changes)

ORGANIZER VIEW of GROUP PAGE (/groups/[slug])
├── Everything members see PLUS:
├── [Create Event] button
├── [Edit Group] button → Group settings
├── [View Members] → Member management
│   ├── Promote to co-organizer
│   ├── Remove member
│   └── View join date and RSVP history
├── RSVP summary per event (expandable)
└── [Share] → Copy join link
```

---

## Event Creation Flow

```
CREATE EVENT (/groups/[slug]/events/new)
├── Event title (required)
├── Date picker (required)
├── Start time (required)
├── End time (optional)
├── Location
│   ├── Text input (address or place name)
│   └── Optional: paste Google Maps link
├── Description (optional, textarea)
├── Recurring toggle
│   └── If on: frequency picker (weekly, biweekly, monthly)
│       └── End date or "until cancelled"
├── Capacity limit (optional)
│   └── If set: enables waitlist
└── [Create Event]
    └── Redirects to EVENT DETAIL PAGE
    └── Members get notification of new event
```

---

## Auth & Profile Flow

```
AUTH PAGE (/auth)
├── Tab: Sign In / Sign Up
├── Sign In:
│   ├── [Continue with Google] (primary, full-width button)
│   ├── Divider: "or"
│   ├── Email input
│   ├── Password input
│   ├── [Sign In] button
│   └── "Forgot password?" link
└── Sign Up:
    ├── [Continue with Google] (primary)
    ├── Divider: "or"
    ├── Name input
    ├── Email input
    ├── Password input (min 8 chars)
    └── [Create Account] button

PROFILE PAGE (/profile)
├── Edit name, avatar, bio
├── Notification preferences
├── [Export My Data] → downloads JSON
├── [Delete Account] → confirmation modal → deletes all data
└── [Sign Out]
```

---

## GDPR / Privacy Flow

```
COOKIE CONSENT (shown on first visit, all pages)
├── "We use cookies to keep you signed in."
├── [Accept] [Reject] — equally visible
├── Consent stored in localStorage
├── Only essential cookies set (auth session)
└── No analytics cookies in MVP

PRIVACY PAGE (/privacy)
├── What data we collect (name, email, group membership, RSVPs)
├── How we store it (Supabase, encrypted at rest)
├── No data sold to third parties
├── How to delete your data (/profile → Delete Account)
├── How to export your data (/profile → Export Data)
└── Contact for privacy questions
```

---

## Screen Count Summary

| Screen | MVP? | Auth Required? |
|--------|------|---------------|
| Landing Page | Yes | No |
| Browse / Search Groups | Yes | No |
| Group Page | Yes | No (view), Yes (join) |
| Event Detail | Yes | No (view), Yes (RSVP) |
| Dashboard | Yes | Yes |
| Create/Edit Group | Yes | Yes |
| Create/Edit Event | Yes | Yes (organizer) |
| Auth Page | Yes | No |
| Privacy Page | Yes | No |
| Profile Page | Yes | Yes |

**Core screens: 8** (excluding privacy/profile supporting pages). All critical user value delivered within 3 clicks of landing.
