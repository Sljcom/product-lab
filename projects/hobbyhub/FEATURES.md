# HobbyHub — Feature Prioritization (MoSCoW)

> Phase 4 Design & Features | 2026-02-15

---

## Must Have (MVP — Launch-Blocking)

These 5 features are the absolute minimum for HobbyHub to deliver value. Without any one of these, the product is incomplete.

### 1. Group Creation & Management
- Create a group with name, description, category (book club, pickleball, running, etc.), location (city/area), and cover photo
- Public groups (discoverable via search) and private groups (invite-only)
- Shareable join link — anyone with the link can request to join or auto-join
- Group settings: edit name/description, manage visibility, transfer ownership
- Group category tags for filtering and discovery

### 2. Recurring Event Scheduling & RSVPs
- Create one-time or recurring events (daily, weekly, biweekly, monthly, custom)
- Event details: title, date/time, location (address + Google Maps link), description, capacity limit
- RSVP system: Going / Maybe / Not Going — with counts visible to all members
- Automatic RSVP reminders via email (2 days before and day-of)
- Waitlist when event reaches capacity — auto-promote when someone cancels
- Organizer can see full RSVP list at a glance
- Past events archive (for attendance history)

### 3. Member Directory & Profiles
- User profiles: name, avatar, bio, location, hobbies/interests
- Group member list with roles (organizer, co-organizer, member)
- Organizer can promote/demote co-organizers
- Organizer can remove members
- Members can leave groups
- Join date visible — helps organizers identify active vs. inactive members

### 4. Group Discovery & SEO Pages
- Public group pages rendered server-side (SSR) for SEO indexing
- Search/browse groups by category, location, keyword
- Group pages show: name, description, member count, upcoming events, recent photos
- Each group gets a URL slug: `/groups/[slug]` (e.g., `/groups/austin-pickleball-league`)
- Landing page with search bar and featured/popular groups
- Metadata (Open Graph, title, description) for social sharing

### 5. Authentication & Account Management
- Sign up / sign in with email + password or Google OAuth
- User profile management (edit name, avatar, bio)
- Account deletion (GDPR — removes all user data)
- Data export (GDPR — JSON download of all user data)
- Password reset via email
- Session management with httpOnly cookies (Supabase Auth)

---

## Should Have (Post-Launch, High Priority)

Important features that enhance the experience but aren't required for initial launch.

### 6. Group Chat / Message Board
- Simple threaded message board per group (not real-time chat)
- Organizer announcements pinned to top
- Members can post messages, reply to threads
- Why not MVP: Messaging is complex (real-time, moderation, notifications). Groups can use existing chat tools (WhatsApp, GroupMe) alongside HobbyHub for now. The wedge is events/RSVPs, not chat.

### 7. Photo Albums
- Upload photos to group albums (per event or general)
- Gallery view on the public group page
- Members can upload; organizer can moderate
- Why not MVP: Nice-to-have for engagement, but groups already share photos via existing channels. Events + RSVPs are the primary value.

### 8. Dues & Payment Collection (Premium Feature)
- Organizers can set up recurring dues (e.g., $20/month)
- One-time event fees (e.g., $10 registration)
- Payment via Stripe — organizer gets paid, we take ~1% margin
- Dashboard showing who's paid, who hasn't, total collected
- Why not MVP: Critical for Premium tier revenue, but core product works without payments. Build this as the first premium feature post-launch.

### 9. Email Notifications & Digest
- New event notifications for group members
- RSVP confirmation emails
- Weekly digest: "Upcoming events in your groups this week"
- Organizer notifications: new member joined, RSVP changes
- Notification preferences (per-group opt-in/out)

### 10. Mobile-Optimized PWA
- Add-to-homescreen capability
- Offline support for viewing upcoming events
- Push notifications for reminders
- App-like experience without app store submission

---

## Could Have (Future — Post Product-Market Fit)

Nice-to-have features that add depth but are not needed early.

### 11. Sub-Groups / Skill Levels
- Groups can have sub-groups (e.g., Beginner, Intermediate, Advanced pickleball)
- Events can be scoped to sub-groups
- Premium feature

### 12. Attendance Analytics (Premium)
- Track attendance over time per member
- Identify most/least active members
- Event popularity trends
- Export attendance data (for university clubs, league reporting)

### 13. Custom Branding (Premium)
- Custom logo and colors on group page
- Custom URL slug (choose your own)
- Remove "Powered by HobbyHub" badge
- Custom welcome message for new members

### 14. Event Templates
- Save frequently used event settings as templates
- One-click event creation from template

### 15. Resource Sharing
- Group shared files (PDFs, documents, links)
- Equipment lending tracker (who has what, when it's due back)
- Useful for book clubs (reading lists), sports leagues (rule books), craft groups (pattern files)

---

## Won't Have (Explicitly Out of Scope for MVP)

These are intentionally excluded to keep scope tight. Do NOT scope-creep into these.

- **Real-time chat** — use threaded message board instead (Should Have), or let groups keep their existing chat apps
- **Video calls / virtual events** — use Zoom/Google Meet and link from the event
- **Marketplace / selling** — not a commerce platform
- **Native mobile apps** — PWA covers mobile experience
- **AI features** — no AI-generated content, recommendations, or matching
- **Multi-language support** — English only at launch
- **Ticketing / complex event registration** — that's Eventbrite's territory
- **Social feed / algorithmic content** — we're anti-Facebook-feed by design
- **Gamification** — no points, badges, streaks. Keep it simple.
- **Direct messaging between members** — not a dating app. Group context only.

---

## Feature-to-Persona Mapping

| Feature | Diane (62, book club) | Marcus (34, pickleball) | Aisha (28, running) | Tom (41, game night) | Kenji (19, photo club) |
|---------|:---:|:---:|:---:|:---:|:---:|
| Group Creation | Uses | Uses | Uses | Joins | Uses |
| Events & RSVPs | Core need | Core need | Core need | Core need | Core need |
| Member Directory | Nice | Core need | Nice | Passive | Nice |
| Group Discovery / SEO | N/A | Nice | Core need | N/A | Nice |
| Auth & Account | Uses | Uses | Uses | Uses | Uses |
| Group Chat | Would use | Would use | Would use | Passive | Would use |
| Photo Albums | Would love | Nice | Core want | Nice | Core want |
| Dues Collection | N/A | Core need | Future | N/A | N/A |
| Custom Branding | N/A | Nice | Core want | N/A | Nice |

**Takeaway:** Events + RSVPs is the universal core need across all personas. Group Discovery matters most for growth (Aisha). Dues Collection is the Premium revenue driver (Marcus).
