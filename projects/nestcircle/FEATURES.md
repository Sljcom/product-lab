# Features: NestCircle (MVP)

## Must Have — Core features that deliver the primary value proposition

### Circle Management
1. **Create a Circle** — One-click circle creation with name, description, and category (book club, running group, craft, neighborhood, etc.)
2. **Circle Templates** — Pre-built templates for common use cases (Book Club, Running Group, Craft Community, Study Group, Neighborhood) that pre-populate discussion topics and example content
3. **Invite Link** — Shareable invite link for organizers to send to their group. Link works without login (guest browsing).
4. **Circle Settings** — Organizer can edit name, description, category, cover image, and manage members
5. **Member Directory** — View all circle members with name, avatar, role (Organizer/Member), and join date

### Discussions
6. **Discussion Posts** — Create text posts with optional images. Posts belong to a topic/category.
7. **Discussion Topics** — Organize posts into categories (e.g., "Current Read", "Recommendations", "General"). Organizer creates/manages topics.
8. **Comments & Replies** — Threaded replies on discussion posts
9. **Pinned Posts** — Organizer can pin important posts to the top of a topic

### Events
10. **Create Events** — Title, description, date/time, location (text or URL for virtual), optional image
11. **RSVP System** — Members can RSVP (Going / Maybe / Not Going). Guest RSVPs with just a name (no account needed).
12. **Events Calendar** — Month/list view of all upcoming and past events
13. **Event Reminders** — Email notification 24 hours before an event (for members who opted in)

### Resources
14. **Resource Library** — Shared links, documents, and files organized by category
15. **Pinned Resources** — Organizer can pin critical resources to the top (e.g., meeting location, emergency contacts, reading list)

### Authentication & Accounts
16. **Email/Password Signup** — Standard registration with email verification
17. **Social Login** — Google OAuth for quick signup
18. **Guest Browsing** — View circle content and RSVP to events without creating an account (via invite link)
19. **User Profile** — Name, avatar, short bio. Editable.
20. **Delete Account** — Full account and data deletion per GDPR

### Notifications
21. **Email Notifications** — New discussion post in your circle, event created, event reminder (24h before)
22. **Notification Preferences** — Per-circle email notification toggle (on/off)

### Privacy & Compliance
23. **Cookie Consent Banner** — Accept/Reject equally visible. No non-essential cookies before consent.
24. **Privacy Policy Page** — `/privacy` with clear, simple language
25. **Terms of Service Page** — `/terms`
26. **Data Export** — Export all personal data as JSON
27. **Invite-Only Circles** — Circles are private by default (accessible only via invite link). No public directory in MVP.

### Landing & Onboarding
28. **Landing Page** — Clear value proposition, feature highlights, CTA to create a circle or join one
29. **Onboarding Flow** — After signup: "Create your first circle" wizard with template selection

---

## Should Have — Important but not launch-blocking

30. **Image Uploads** — Upload images in discussion posts and resources (stored on Supabase Storage)
31. **Rich Text Editor** — Markdown support in discussion posts (bold, italic, links, lists)
32. **Search** — Search discussions within a circle by keyword
33. **Member Roles** — Organizer can assign "Moderator" role (can pin posts, manage topics)
34. **Activity Feed** — Combined timeline showing recent posts and events across all your circles
35. **Recurring Events** — Weekly/monthly recurring events (e.g., "Every Saturday 8am Run")
36. **Email Digest** — Weekly summary email of circle activity (opt-in)
37. **Responsive PWA** — Installable as a PWA for mobile home screen (add to home screen prompt)
38. **Report Content** — Members can flag inappropriate posts for organizer review

---

## Could Have — Nice to have, post-launch

39. **Custom Branding** — Organizer can set circle logo, colors, cover banner (Pro tier)
40. **Analytics Dashboard** — Member count, post engagement, event attendance trends (Pro tier)
41. **Paid Memberships** — Organizer can charge members via Stripe integration (Community Plus tier)
42. **Circle Directory** — Public, searchable directory of circles that opt in to being discoverable
43. **Reactions** — Emoji reactions on posts (like, love, celebrate, etc.)
44. **Direct Messages** — Private member-to-member messaging within a circle
45. **Multiple Circles** — Create more than 1 circle per account (Pro tier)
46. **Premium Themes** — Beautiful pre-designed visual themes for circles
47. **Polls** — Quick polls in discussions
48. **Integrations** — Zapier/webhook support for automating workflows

---

## Won't Have (Yet) — Explicitly out of scope for MVP

- **Real-time chat** — NestCircle is structured discussions, not chat. This is intentional.
- **Video/audio calls** — Use Zoom/Meet/Google for that. We link to them from events.
- **Courses/LMS** — We're a community tool, not a course platform. Post-MVP if needed.
- **Mobile native apps** — PWA-first. Native apps only if we hit 50K+ users.
- **AI features** — AI moderation, content suggestions, etc. Post-MVP.
- **File hosting** — Beyond basic image uploads, use Google Drive/Dropbox and link to resources.
- **Payment processing for events** — Just RSVPs for MVP. Paid events are post-MVP.
- **Multi-language support** — English only for MVP.
- **Admin dashboard for NestCircle staff** — Manual DB queries for admin operations in MVP.
