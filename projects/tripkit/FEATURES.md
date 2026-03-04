# Feature Plan: TripKit

## Must Have (MVP Launch Blockers)

1. **Trip creation & management** — Create a trip with destination, dates, and description. Edit and delete trips. Trip list view showing active and past trips.

2. **Shareable trip links** — Each trip gets a unique URL. Anyone with the link can view the trip. No app download or account creation required for guests to view. Guests can contribute if they create a free account.

3. **Day-by-day itinerary builder** — Add activities/events to specific days and time slots. Drag-and-drop reordering. Activity details: name, location, time, notes, category (food, sightseeing, transport, accommodation, activity). Visual timeline view per day.

4. **Activity voting** — Any trip member can propose activities. Other members vote (thumbs up/down or 1-5 stars). Vote results visible to all. Activities can be moved from "proposed" to "confirmed" based on votes. This is TripKit's core differentiator.

5. **Map view** — Interactive map showing all activities/places for the trip. Color-coded by day. Click markers to see activity details. Uses OpenStreetMap / Leaflet (free, no API key needed).

6. **Collaborative editing** — Multiple users can edit the same trip simultaneously. Real-time updates via Supabase Realtime. User presence indicators (who's currently viewing/editing).

7. **Task assignment** — Create tasks and assign to trip members ("Find restaurants near the hotel," "Book the rental car"). Task status: open, in progress, done. Task list view with filters.

8. **Offline access** — Full trip data available offline via service worker + IndexedDB. Sync when back online. Offline indicator in UI. This is free (not paywalled) — a key competitive advantage.

9. **User accounts & authentication** — Email/password signup via Supabase Auth. Google OAuth for quick signup. Guest access (view-only) without account. Profile with name and avatar.

10. **Responsive PWA** — Works on desktop (planning) and mobile (on-the-go). Installable as PWA on iOS/Android. Offline-capable via service worker.

11. **Expense tracking (basic)** — Add expenses with amount, currency, who paid, category. Split equally among trip members. Running balance: who owes whom. Settlement summary.

12. **Privacy & GDPR compliance** — Privacy policy page. Cookie consent (essential cookies only for MVP — no analytics). All trips private by default. Data export (JSON). Delete account functionality.

## Should Have (Important, Not Blocking)

1. **Packing checklist** — Shared packing list per trip. Items assignable to members ("Who's bringing the speaker?"). Check-off items as packed.

2. **Booking email import** — Forward booking confirmation emails to a trip-specific address. Auto-extract flight, hotel, and activity details. Parse dates, times, confirmation numbers.

3. **Post-trip photo album** — Upload photos organized by day. Shared album all members can contribute to. Simple gallery view.

4. **Multi-currency support** — Expense tracking in multiple currencies. Auto-conversion to a base currency. Current exchange rates.

5. **Trip templates** — Save a trip structure as a template (e.g., "5-day beach trip"). Apply templates to new trips. Community templates (popular trip types).

6. **Notifications** — Email notifications for trip updates (new activity, vote results, task assigned). Push notifications via PWA. Configurable notification preferences.

7. **Export to PDF** — Generate a printable PDF itinerary. Day-by-day format with maps and details. Useful for travelers who want a paper backup.

## Could Have (Post-Launch)

1. **AI trip suggestions** — AI-powered activity/restaurant suggestions based on destination and group preferences. "Things to do in Lisbon for foodies."

2. **Weather integration** — Show weather forecast for trip dates and destination. Weather-aware suggestions ("Rain expected Wednesday — plan indoor activities").

3. **Calendar sync** — Export itinerary to Google Calendar / Apple Calendar. iCal feed for live updates.

4. **Affiliate booking links** — Suggest hotels, tours, and activities from booking partners. Commission-based revenue (secondary monetization).

5. **Group chat** — In-app messaging per trip. Reduces need for WhatsApp groups. Threaded discussions per activity.

6. **Advanced budget analytics** — Spending by category charts. Daily spending breakdown. Budget vs. actual comparison. Per-person spending analysis.

## Won't Have (Explicitly Out of Scope)

1. **Flight/hotel booking** — TripKit is a planning tool, not an OTA. Users book elsewhere and track in TripKit. Adding booking would bloat scope and compete with Booking.com/Expedia.

2. **Social feed / discover trips** — No public trip sharing, no social network features. TripKit is for private group planning, not social media. Privacy is core to our positioning.

3. **Real-time location sharing** — No GPS tracking of group members during trips. Privacy concern and scope bloat. WhatsApp/Google Maps do this already.

4. **Tour guide / audio guide features** — Not a destination guide or tourism app. TripKit is the planning layer, not the content layer.

5. **Offline maps with navigation** — Offline data yes, but turn-by-turn navigation is Google Maps / Apple Maps territory. We show places on a map, we don't navigate to them.
