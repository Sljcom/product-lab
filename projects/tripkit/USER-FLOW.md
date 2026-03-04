# User Flow: TripKit

## Primary Flow: Landing → Create Trip → Invite Group → Plan → Travel

### 1. Landing Page (/)
- Hero: "Plan trips together. Vote on activities. Works offline."
- CTA: "Create a Trip — Free" (primary) / "Sign In" (secondary)
- Feature highlights: voting, offline, no download, expense tracking
- Social proof section (after launch)

### 2. Sign Up (/signup)
- Email + password OR Google OAuth (one-click)
- Minimal info: name, email, password
- No phone number, no onboarding questionnaire
- Redirect to dashboard immediately after signup

### 3. Dashboard (/dashboard)
- **Active Trips** section — card layout with trip name, dates, destination, member count, next upcoming activity
- **Past Trips** section — collapsed, expandable
- **Create Trip** button (prominent, top-right or floating)
- Empty state for new users: "Create your first trip" with illustration

### 4. Create Trip (/trips/new)
- Form: Trip name, destination (with autocomplete), start date, end date, description (optional)
- Optional: cover photo upload
- On submit → redirect to Trip Detail page
- Auto-generates shareable invite link

### 5. Trip Detail (/trips/:id) — The Core Screen
This is where 90% of the action happens. Tabbed interface:

#### Tab: Itinerary (default)
- Day-by-day timeline view
- Each day: list of activities with time, name, location, category icon
- Drag-and-drop reordering
- "Add Activity" button per day → opens activity creation modal
- Toggle between timeline view and map view

#### Tab: Vote
- List of proposed activities (not yet confirmed)
- Each proposal shows: name, description, who proposed it, vote tally
- Vote buttons (thumbs up/down)
- "Propose Activity" button
- Filter: all / most voted / my votes

#### Tab: Tasks
- Task list with assignee, status (open/in-progress/done)
- "Add Task" button
- Filter by: all / mine / open / done
- Assign to any trip member

#### Tab: Expenses
- Expense list: description, amount, currency, who paid, category
- "Add Expense" button → modal with amount, description, who paid, split method
- Running balance sidebar: who owes whom
- Settlement view: minimum transactions to settle up

#### Tab: Details
- Trip info (name, dates, destination)
- Members list with roles
- Invite link (copy button)
- Packing list (Premium)
- Settings (edit trip, delete trip)

### 6. Share & Invite
- From Trip Detail, click "Invite" → copy shareable link
- Share via: copy link, WhatsApp, email, SMS
- Link recipients see a guest view:
  - Full itinerary (read-only)
  - Can vote on activities
  - Prompt to create account to add activities/expenses

### 7. Guest View (/trips/:id?guest=true)
- Stripped-down Trip Detail view
- Can see: itinerary, map, votes, task status
- Can vote on activities (identified by name, stored in local storage)
- Banner: "Create a free account to add activities and manage expenses"
- No account required for viewing and voting

### 8. During the Trip (Offline Mode)
- Entire trip data cached via service worker + IndexedDB
- Offline indicator in header ("Offline — changes will sync when reconnected")
- Can view itinerary, map, expenses
- Can add expenses offline (queued for sync)
- When reconnected: sync indicator, conflict resolution for simultaneous edits

### 9. Post-Trip
- Trip moves from "Active" to "Past" after end date
- Expense settlement summary: who owes whom, deep links to Venmo/PayPal
- Photo album (Premium): upload and view shared photos
- Trip memories view: timeline of activities + photos

---

## Secondary Flows

### Account Management Flow
1. Profile (/settings/profile) — Edit name, avatar, email
2. Subscription (/settings/subscription) — Current plan, upgrade/downgrade, billing
3. Data Export (/settings/data) — Download all data as JSON
4. Delete Account (/settings/delete) — Double confirmation, all data deleted
5. Privacy Settings (/settings/privacy) — Cookie preferences, notification preferences

### Upgrade Flow
1. User hits free tier limit (2nd active trip or 5th traveler)
2. Soft paywall modal: "Upgrade to plan more trips" with pricing
3. Shows current plan vs Premium comparison
4. Stripe Checkout → redirect back to trip
5. Features unlock immediately

### Settings & Privacy
1. Cookie consent banner on first visit (essential cookies only for MVP)
2. Privacy policy page (/privacy) — accessible from footer
3. Terms of service (/terms) — accessible from footer

---

## Screen Inventory

| # | Screen | Route | Auth Required? |
|---|--------|-------|---------------|
| 1 | Landing Page | / | No |
| 2 | Sign Up | /signup | No |
| 3 | Sign In | /signin | No |
| 4 | Dashboard | /dashboard | Yes |
| 5 | Create Trip | /trips/new | Yes |
| 6 | Trip Detail (Itinerary) | /trips/:id | Yes (guest view available) |
| 7 | Trip Detail (Votes) | /trips/:id/votes | Yes (guest can vote) |
| 8 | Trip Detail (Tasks) | /trips/:id/tasks | Yes |
| 9 | Trip Detail (Expenses) | /trips/:id/expenses | Yes |
| 10 | Trip Detail (Details) | /trips/:id/details | Yes |
| 11 | Guest View | /trips/:id?guest=token | No |
| 12 | Profile Settings | /settings/profile | Yes |
| 13 | Subscription | /settings/subscription | Yes |
| 14 | Data Export | /settings/data | Yes |
| 15 | Delete Account | /settings/delete | Yes |
| 16 | Privacy Policy | /privacy | No |
| 17 | Terms of Service | /terms | No |
| 18 | 404 Page | * | No |

**Total: 18 screens** — manageable for MVP scope.

---

## Key UX Principles

1. **Trip Detail is the hub.** Users spend 90% of their time here. Everything is accessible from tabs. No deep navigation trees.
2. **Guest access is frictionless.** Share a link → see the trip. No download, no signup, no paywall. Guests can vote without an account.
3. **Offline is invisible.** The app just works offline. No mode switching. Subtle offline indicator but no friction.
4. **Mobile-first, desktop-enhanced.** Core flows work on mobile. Desktop gets wider layouts and drag-and-drop. Same data, responsive design.
5. **Progressive disclosure.** Start simple (create trip → add activities). Advanced features (voting, tasks, expenses) are discoverable but not overwhelming.
