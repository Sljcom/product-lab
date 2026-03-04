# GatherUp — User Flow

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Critical User Journeys

### Journey 1: Host Creates an Event (Primary Flow)

```
[Landing Page]
    │
    ▼
[Sign Up / Login] ── Google OAuth or Email ── [Host Dashboard]
    │
    ▼
[Create Event]
    │ Title, Description
    │ Date & Time
    │ Location (text or map link)
    │ Theme selection (8-10 options)
    │ Potluck items (optional list)
    │ Dietary preference question toggle (on by default)
    ▼
[Event Created → Event Page Preview]
    │
    ▼
[Share Link] ── Copy link, Share via WhatsApp/iMessage/Email/Slack
    │
    ▼
[Monitor RSVPs] ── Real-time dashboard showing:
    │  • Going / Not Going / Maybe counts
    │  • Aggregated dietary summary
    │  • Potluck item claim status
    ▼
[Event Day] ── Host has full picture: who's coming, dietary needs, who's bringing what
```

**Time to value:** Under 3 minutes from signup to shareable event link.

---

### Journey 2: Guest RSVPs to an Event (Viral Entry Point)

```
[Receives Link] ── via text, WhatsApp, email, Slack, social media
    │
    ▼
[Event Page] ── Beautiful themed page showing:
    │  • Event title, date, time, location
    │  • Host name
    │  • Guest list (who's going)
    │  • Potluck list (what's claimed)
    ▼
[RSVP Button] ── "I'm Going" / "Can't Make It" / "Maybe"
    │
    ▼
[RSVP Form] ── Simple form:
    │  • Name (required)
    │  • Email (optional — for event updates)
    │  • Plus-one? (toggle → plus-one name)
    │  • Dietary preferences (checkboxes + "other" field)
    ▼
[Confirmation] ── "You're in! 🎉" + option to:
    │  • Claim a potluck item
    │  • Add to calendar (manual)
    │  • Share event with friends
    ▼
[Potluck Claim] (optional) ── Browse available items, claim one
    │
    ▼
[Done] ── Guest stored in localStorage (no account needed)
         Can return to event page anytime via the same link
         Can update RSVP or claim different items
```

**Time to value:** Under 60 seconds from receiving link to completed RSVP.

**Aha moment:** Guest sees dietary preference checkboxes and thinks "Finally, someone asked about my allergies without making it weird."

---

### Journey 3: Host Manages Recurring Event (Retention Driver)

```
[Host Dashboard]
    │
    ▼
[Create Recurring Event]
    │ Same creation flow as Journey 1
    │ + Frequency: Weekly / Bi-weekly / Monthly
    │ + Day of week selection
    ▼
[Recurring Event Created]
    │ Next occurrence appears on dashboard
    │ Link stays the same for all occurrences
    ▼
[Each Week/Month:]
    │ Guests get email reminder (if opted in)
    │ Guests re-RSVP for this occurrence (one tap: "Going again" / "Skip this one")
    │ Potluck list resets (host can pre-populate or let guests fill)
    ▼
[Host View] ── See this week's RSVPs, compare to last week
```

---

### Journey 4: Post-Event Cost Splitting (Should Have)

```
[After Event]
    │
    ▼
[Host: Add Expenses]
    │ "Pizza: $45"
    │ "Drinks: $32"
    │ "Decorations: $18"
    │ Total: $95
    ▼
[Split Options]
    │ Even split among all "Going" guests (default)
    │ Or: custom amounts per person
    ▼
[Each Guest Owes]
    │ "You owe Maya $7.92"
    │ [Pay via Venmo] [Pay via PayPal] [Pay via Cash App]
    ▼
[Track Payments]
    │ Host marks who's paid
    │ Guests see their balance
    ▼
[All Settled] ── "Everyone's paid up! 🎉"
```

---

## Screen-by-Screen Breakdown

### Screen 1: Landing Page (`/`)
- Hero: "One link for your whole event." + Create Event CTA
- Feature highlights: RSVP, Dietary Prefs, Potluck, Cost Split
- Social proof (testimonials, event counter)
- Footer: Privacy policy, Terms, About
- **Server-rendered for SEO**

### Screen 2: Sign Up / Login (`/login`)
- Google OAuth button (primary)
- Email + password form (secondary)
- "No account needed to RSVP — accounts are for hosts only"
- Link to privacy policy

### Screen 3: Host Dashboard (`/dashboard`)
- List of upcoming events (cards with title, date, RSVP count)
- Past events section (collapsed)
- "Create New Event" button (prominent)
- Quick stats: total events hosted, total guests, next event countdown

### Screen 4: Create Event (`/dashboard/new`)
- Step 1: Basics — Title, Description, Date/Time picker, Location
- Step 2: Theme — Visual grid of 8-10 theme options, click to select
- Step 3: Details — Toggle dietary preferences (on/off), Add potluck items list, Set as recurring (toggle + frequency)
- Step 4: Preview & Share — See event page preview, Copy link button, Share buttons
- **Single-page form with sections, not a multi-step wizard** (less friction)

### Screen 5: Event Page (`/e/[eventId]`) — THE KEY PAGE
- **Public, server-rendered for link previews and SEO**
- Hero: Theme background + event title + date/time + location
- RSVP section: Big "RSVP" button, guest list showing who's going
- Potluck section: Item list with claimed/unclaimed status, "Claim" buttons
- Details section: Host's description, any updates
- Footer: "Powered by GatherUp — Plan your own event"
- **This is the viral page** — every guest sees it, and the footer CTA drives new signups

### Screen 6: RSVP Modal (on Event Page)
- Overlay modal on the event page
- Name (required), Email (optional), Plus-one toggle
- Dietary checkboxes: Vegetarian, Vegan, Gluten-Free, Dairy-Free, Nut Allergy, Halal, Kosher + "Other" text field
- Submit → confirmation message + potluck claim option

### Screen 7: Host Event Detail (`/dashboard/events/[eventId]`)
- Full RSVP list with dietary details per guest
- Aggregated dietary summary ("2 vegetarian, 1 gluten-free, 3 no restrictions")
- Potluck list status
- Send update form
- Edit event button
- Share button
- Cost splitting section (post-event, Should Have)

### Screen 8: Privacy Policy (`/privacy`)
- Static page with clear, plain-language privacy policy
- What data is collected, how it's used, how to delete/export
- **Server-rendered for SEO**

### Screen 9: Settings (`/dashboard/settings`)
- Profile: name, email
- Account actions: export data (JSON), delete account
- Cookie preferences: manage consent
- Notification preferences

---

## Navigation Structure

```
Public Routes (no auth):
├── /                    Landing page
├── /login               Sign up / Login
├── /privacy             Privacy policy
├── /terms               Terms of service
└── /e/[eventId]         Public event page (THE viral page)

Protected Routes (host auth required):
├── /dashboard           Host dashboard (event list)
├── /dashboard/new       Create new event
├── /dashboard/events/[eventId]   Event management detail
└── /dashboard/settings  Account settings, data export, delete
```

---

## Key UX Principles

1. **Guest friction = zero.** No download, no account, no signup. Click link → RSVP → done.
2. **Host setup < 3 minutes.** Create account, create event, share link — all under 3 minutes.
3. **Mobile-first.** 80%+ of RSVPs will come from phones. Every interaction must be thumb-friendly.
4. **Real-time feedback.** RSVP counts, potluck claims, and dietary summaries update live.
5. **The event page IS the product.** It's the first thing guests see and the last thing that drives them to become hosts. It must be beautiful.
6. **Progressive disclosure.** Don't overwhelm. Show basics first, reveal details on interaction.
