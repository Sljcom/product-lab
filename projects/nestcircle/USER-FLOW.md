# User Flow: NestCircle

## Flow 1: New Visitor → Circle Creator (Primary Conversion Flow)

### Screen 1: Landing Page (`/`)
- Hero section: "A simple, beautiful home for your group" with illustration
- Subheading: "Discussions, events, and resources — free for groups under 50"
- CTA buttons: **"Create Your Circle"** (primary) | "Join a Circle" (secondary)
- Feature highlights: Discussions, Events, Resources, Member Directory
- Social proof section: "Used by 500+ book clubs, running groups, and communities"
- Footer: Links to Privacy, Terms, About

**User action:** Clicks "Create Your Circle"

### Screen 2: Sign Up (`/signup`)
- Email + password form
- "Or sign up with Google" button (OAuth)
- Link to "Already have an account? Log in"
- Minimalist — name, email, password only

**User action:** Signs up with email or Google

### Screen 3: Onboarding — Create Your Circle (`/onboard`)
- Step 1: **Name your circle** — text input with character count
- Step 2: **Choose a template** — visual cards: Book Club, Running Group, Craft Community, Study Group, Neighborhood, Blank
- Step 3: **Add a description** — textarea with placeholder text from template
- Step 4: **Invite your group** — shows the invite link with copy button. Also: "Share via" with email/WhatsApp/copy link options
- Progress bar shows steps 1-4

**User action:** Completes wizard → redirected to their new circle

### Screen 4: Circle Home (`/c/[circle-slug]`)
- **Header:** Circle name, description, cover image, member count
- **Navigation tabs:** Discussions | Events | Resources | Members
- **Discussions tab (default):** List of topics with latest post preview. "New Post" button.
- **Sidebar (desktop):** Quick links — Upcoming events, Pinned resources, Invite link
- **Floating action button (mobile):** "+" to create new post or event

**Aha moment:** The circle is pre-populated with template content (example topics, a welcome post from them). It looks real and alive immediately.

---

## Flow 2: Member Joins via Invite Link

### Screen 1: Circle Preview (`/c/[circle-slug]?invite=[token]`)
- Shows circle name, description, member count, recent activity preview
- **Guest browsing enabled** — can see discussion topics, event list, resources
- Banner at top: "You're viewing as a guest. **Join this circle** to post and RSVP."
- "Join Circle" button (requires signup or login)
- **Guest RSVP:** Can RSVP to events with just a name (no account needed)

**User action:** Clicks "Join Circle"

### Screen 2: Sign Up / Log In (`/signup?redirect=/c/[circle-slug]`)
- Same signup flow as above
- After signup, automatically added to the circle and redirected back

### Screen 3: Circle Home (as member)
- Full access: can post, comment, RSVP, view members
- Welcome notification: "Welcome to [Circle Name]! Introduce yourself in the General topic."

---

## Flow 3: Discussion Post Lifecycle

### Creating a Post
1. User clicks "New Post" button (or floating "+" on mobile)
2. **New Post form:** Select topic (dropdown), title, body (markdown), optional image upload
3. Clicks "Post" → post appears at top of the topic feed
4. Email notification sent to circle members with notifications enabled

### Viewing & Engaging
1. Circle home shows topics with latest post previews
2. Click a topic → see all posts in that topic (newest first)
3. Click a post → full post view with comments
4. Comment on a post → threaded replies (1 level deep)
5. Organizer can pin a post → it stays at the top of the topic

---

## Flow 4: Event Lifecycle

### Creating an Event
1. Navigate to Events tab → "Create Event" button
2. **Event form:** Title, description, date & time (with timezone), location (text field — can be physical address or Zoom link), optional cover image
3. Clicks "Create Event" → appears in the events list and calendar view
4. Notification sent to members (if enabled)

### RSVPing
1. Members see event in Events tab (list or calendar view)
2. Click event → full details with RSVP buttons: **Going** | **Maybe** | **Not Going**
3. RSVP count shown on the event card
4. **Guest RSVP:** Non-members on invite link can RSVP by entering their name only
5. 24-hour reminder email sent to "Going" and "Maybe" attendees

### Event Day
1. Event appears highlighted as "Today" in the events list
2. If virtual (Zoom link in location), "Join Meeting" button is prominent

---

## Flow 5: Resource Library

### Adding a Resource
1. Navigate to Resources tab → "Add Resource" button
2. **Resource form:** Title, URL or file upload, category (Organizer-defined), description (optional)
3. Clicks "Save" → resource appears in the library
4. Organizer can pin resources to the top

### Browsing Resources
1. Resources displayed as cards organized by category
2. Each card: title, type icon (link/file), description preview
3. Click to open link or download file
4. Pinned resources always appear first

---

## Flow 6: Member Management (Organizer)

### Viewing Members
1. Navigate to Members tab
2. Grid/list of members with avatar, name, role badge, join date
3. Search/filter by name

### Managing Members
1. Click a member → see their profile (bio, posts in this circle)
2. Organizer can: Change role (Member → Moderator), Remove from circle
3. Moderators can: Pin posts, manage topics (but not remove members)

---

## Flow 7: Account & Settings

### Profile (`/settings/profile`)
- Edit: Name, avatar (upload), bio
- View: My circles (list of circles they belong to)

### Notification Settings (`/settings/notifications`)
- Per-circle toggle: Email notifications on/off
- Global: Email digest frequency (off / weekly)

### Privacy & Data (`/settings/privacy`)
- Cookie preferences: Change consent settings
- Export data: Download all personal data as JSON
- Delete account: Confirmation modal → deletes all data, removes from all circles

---

## Flow 8: Guest Experience (No Account)

A critical differentiator — NestCircle is usable without signup for basic actions:

1. **View circle content** via invite link — discussions, events, resources, member count
2. **RSVP to events** with just a name (stored as guest RSVP, not tied to an account)
3. **Browse resources** — view and follow links
4. **Cannot:** Post, comment, join the circle, or view member details
5. **Persistent gentle prompt:** "Join this circle to participate in discussions" (not aggressive, not blocking content)

---

## Key Screens Summary

| Route | Screen | Auth Required |
|-------|--------|--------------|
| `/` | Landing page | No |
| `/signup` | Sign up | No |
| `/login` | Log in | No |
| `/onboard` | Create circle wizard | Yes |
| `/c/[slug]` | Circle home (discussions) | No (guest view) |
| `/c/[slug]/events` | Circle events | No (guest view) |
| `/c/[slug]/resources` | Circle resources | No (guest view) |
| `/c/[slug]/members` | Circle members | Yes |
| `/c/[slug]/settings` | Circle settings (organizer) | Yes (organizer only) |
| `/c/[slug]/[topic]/[post-id]` | Single post view | No (guest view) |
| `/settings/profile` | User profile settings | Yes |
| `/settings/notifications` | Notification preferences | Yes |
| `/settings/privacy` | Privacy & data settings | Yes |
| `/privacy` | Privacy policy (static) | No |
| `/terms` | Terms of service (static) | No |
