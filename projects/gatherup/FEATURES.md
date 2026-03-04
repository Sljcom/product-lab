# GatherUp — Features (MoSCoW Prioritization)

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Must Have (MVP Launch — Core Value)

These features deliver GatherUp's primary value: the complete event lifecycle.

### 1. Event Creation
- Create an event with: title, description, date/time, location (free text or Google Maps link), cover image/theme
- Choose from 8-10 themed event page templates (birthday, dinner party, game night, holiday, potluck, BBQ, baby shower, generic)
- Set event as one-time or recurring (weekly, bi-weekly, monthly)
- Public event page accessible via shareable link (no auth required to view)

### 2. Shareable Event Links
- Each event gets a unique, short URL (e.g., gatherup.app/e/abc123)
- Link works in any browser — no download, no account needed for guests
- Event page shows: title, date/time, location, host name, description, RSVP button, guest list
- Open Graph meta tags for rich previews when shared on iMessage, WhatsApp, Slack, social media

### 3. RSVP System
- Guests can RSVP: Going / Not Going / Maybe
- RSVP includes: guest name, email (optional), plus-one toggle with plus-one name
- **Dietary preferences** built into RSVP: checkboxes for common restrictions (Vegetarian, Vegan, Gluten-Free, Dairy-Free, Nut Allergy, Halal, Kosher) + free-text "Other"
- Host sees real-time RSVP dashboard: count per status, aggregated dietary summary
- Guests can update their RSVP at any time before the event

### 4. Potluck/Supplies Coordination
- Host creates a list of items needed (e.g., "Main dish", "Salad", "Dessert", "Drinks", "Plates", "Ice")
- Guests claim items from the list (real-time — no duplicate claims)
- Host can pre-populate suggested items based on guest count
- Shows who's bringing what on the event page

### 5. Host Dashboard
- View all events (upcoming, past, recurring)
- For each event: RSVP summary, dietary aggregation, potluck status, guest list
- Quick actions: share link, send update, edit event, duplicate event

### 6. Guest Experience (No Account Required)
- View event details via link
- RSVP with name + dietary preferences
- Claim potluck items
- All above works without creating an account — just enter name on first visit, stored in localStorage

### 7. Authentication (Hosts Only)
- Sign up / Login for hosts (Google OAuth + email/password via Supabase Auth)
- Guests never need accounts — frictionless RSVP via link
- Session management via Supabase (httpOnly cookies)

### 8. Privacy & GDPR Compliance
- Cookie consent banner (Accept / Reject equally visible)
- Privacy policy page at /privacy
- Account deletion (deletes all events, RSVPs, and data)
- Data export (all events + RSVPs as JSON)
- Only essential cookies without consent; analytics deferred until consent
- Guest data (name, email, dietary) only visible to host — never shared

### 9. Responsive Design
- Mobile-first design (most RSVPs happen on phones after receiving a link)
- Works on all screen sizes: mobile, tablet, desktop
- Touch-friendly buttons and forms

---

## Should Have (Post-Launch Priority)

Important features that enhance the product but aren't blocking for launch.

### 10. Post-Event Cost Splitting
- After event, host enters expenses with amounts (e.g., "Pizza $45", "Drinks $30")
- Splits costs evenly among attendees (who RSVPed "Going")
- Shows each guest what they owe
- Payment links: guests tap to pay via Venmo/PayPal/Cash App (deep links, not payment processing)
- Track paid/unpaid status

### 11. Event Updates / Text Blasts
- Host can send updates to all guests via email notification
- Update appears on the event page
- Guests who provided email get notified of changes (time, location, etc.)

### 12. Shared Photo Album
- Guests can upload photos to a shared event album
- Photos visible on the event page after the event
- No GPS metadata stripping required (photos served without EXIF)
- Upload via mobile camera or file picker

### 13. Thank-You Notes
- After event, host can send a thank-you message to all attendees
- Optional: personalized per guest (e.g., "Thanks for the amazing pasta, Maria!")
- Delivered via email and visible on event page

### 14. Date Polling
- Host creates a poll with multiple date/time options
- Guests vote on preferred dates
- Host can see which date works for the most people, then confirm

---

## Could Have (Future Roadmap)

Nice-to-have features for post-launch iterations.

### 15. Premium Event Themes
- Additional premium theme packs (seasonal, luxury, whimsical)
- Custom color/font options for Pro users
- Upload custom banner image

### 16. Event Templates
- Save a configured event as a reusable template
- Community-shared templates (e.g., "Perfect Potluck", "Game Night Setup")

### 17. Event Analytics (Pro)
- RSVP response time analytics
- Dietary preference trends across events
- Guest frequency tracking (who comes to most events)

### 18. Collaborative Playlists
- Link Spotify/Apple Music playlist to event
- Guests can add songs
- Displayed on event page

### 19. Gift Registry Integration
- Link to external gift registries (Amazon, Target, custom)
- Displayed on event page for birthdays, showers, holidays

---

## Won't Have (Explicitly Out of Scope for MVP)

To prevent scope creep — these are NOT being built now.

- **Payment processing** — no Stripe checkout for ticket sales. Cost splitting uses external payment links (Venmo/PayPal deep links).
- **Ticketed events** — GatherUp is for casual social events, not conferences or concerts.
- **Real-time chat** — would add WebSocket complexity. Updates/blasts are enough for coordination.
- **In-app messaging** — guests can use their existing messaging apps.
- **Calendar integration** — guests can manually add to calendar. iCal export can be added later.
- **Venue booking** — out of scope. Just a location text field.
- **Catering/food ordering** — out of scope.
- **Multi-language support** — English only for MVP.
- **Native mobile apps** — web-first PWA covers all platforms.
- **AI features** — no AI-generated event descriptions or smart suggestions for MVP.
- **B2B / team plans** — individual host accounts only for MVP.
