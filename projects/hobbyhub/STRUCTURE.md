# HobbyHub — Project Architecture & Structure

> Phase 4 Design | 2026-02-15

---

## Directory Layout

```
projects/hobbyhub/app/
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── .env.example
├── .env.local                    # Not committed — secrets
├── .gitignore
├── .eslintrc.json
├── middleware.ts                  # Auth + rate limiting middleware
│
├── public/
│   ├── favicon.ico
│   └── og-default.png            # Default Open Graph image
│
└── src/
    ├── app/
    │   ├── layout.tsx             # Root layout (Header, Footer, Providers)
    │   ├── page.tsx               # Landing page (SSR)
    │   ├── globals.css            # Tailwind imports + CSS variables
    │   ├── not-found.tsx          # 404 page
    │   ├── error.tsx              # Error boundary
    │   ├── loading.tsx            # Root loading state
    │   │
    │   ├── auth/
    │   │   └── page.tsx           # Sign in / Sign up page
    │   │
    │   ├── auth/callback/
    │   │   └── route.ts           # Supabase OAuth callback handler
    │   │
    │   ├── groups/
    │   │   ├── page.tsx           # Browse / Search groups (SSR)
    │   │   ├── GroupCard.tsx      # Group preview card (co-located)
    │   │   ├── GroupSearch.tsx    # Search bar + filters (client)
    │   │   │
    │   │   ├── new/
    │   │   │   └── page.tsx       # Create group wizard (client)
    │   │   │
    │   │   └── [slug]/
    │   │       ├── page.tsx       # Group page (SSR — SEO critical)
    │   │       ├── GroupHeader.tsx # Group info + join button
    │   │       ├── EventList.tsx  # Upcoming events list
    │   │       ├── MemberPreview.tsx # Member count + avatars
    │   │       ├── JoinButton.tsx # Join group (client)
    │   │       │
    │   │       ├── edit/
    │   │       │   └── page.tsx   # Edit group settings
    │   │       │
    │   │       ├── members/
    │   │       │   └── page.tsx   # Full member list + management
    │   │       │
    │   │       └── events/
    │   │           ├── new/
    │   │           │   └── page.tsx  # Create event form
    │   │           └── [eventId]/
    │   │               ├── page.tsx  # Event detail (SSR)
    │   │               ├── RsvpButtons.tsx  # RSVP going/maybe/no (client)
    │   │               ├── AttendeeList.tsx # List of RSVPs
    │   │               └── edit/
    │   │                   └── page.tsx     # Edit event
    │   │
    │   ├── dashboard/
    │   │   ├── page.tsx           # User dashboard (authenticated)
    │   │   ├── MyGroups.tsx       # Groups I organize + groups I'm in
    │   │   └── UpcomingEvents.tsx # Upcoming events across all groups
    │   │
    │   ├── profile/
    │   │   └── page.tsx           # Profile settings, data export, delete account
    │   │
    │   ├── privacy/
    │   │   └── page.tsx           # Privacy policy (static)
    │   │
    │   ├── terms/
    │   │   └── page.tsx           # Terms of service (static)
    │   │
    │   └── api/
    │       ├── groups/
    │       │   ├── route.ts       # GET (list/search), POST (create)
    │       │   └── [slug]/
    │       │       ├── route.ts   # GET (detail), PATCH (update), DELETE
    │       │       ├── join/
    │       │       │   └── route.ts  # POST (join group)
    │       │       ├── leave/
    │       │       │   └── route.ts  # POST (leave group)
    │       │       ├── members/
    │       │       │   └── route.ts  # GET (list), DELETE (remove member)
    │       │       └── events/
    │       │           ├── route.ts       # GET (list), POST (create)
    │       │           └── [eventId]/
    │       │               ├── route.ts   # GET, PATCH, DELETE
    │       │               └── rsvp/
    │       │                   └── route.ts  # POST (rsvp), DELETE (cancel)
    │       │
    │       ├── account/
    │       │   ├── route.ts       # DELETE (delete account + all data)
    │       │   └── export/
    │       │       └── route.ts   # GET (export user data as JSON)
    │       │
    │       └── email/
    │           └── remind/
    │               └── route.ts   # POST (trigger RSVP reminders — cron endpoint)
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx         # Reusable button with variants
    │   │   ├── Input.tsx          # Form input with label + error
    │   │   ├── Textarea.tsx       # Multi-line input
    │   │   ├── Select.tsx         # Dropdown select
    │   │   ├── Card.tsx           # Card container
    │   │   ├── Badge.tsx          # Category/status badges
    │   │   ├── Avatar.tsx         # User avatar with fallback
    │   │   ├── Modal.tsx          # Modal dialog
    │   │   └── Spinner.tsx        # Loading spinner
    │   │
    │   ├── layout/
    │   │   ├── Header.tsx         # Site header + nav + auth state
    │   │   └── Footer.tsx         # Site footer + links
    │   │
    │   ├── CookieConsent.tsx      # GDPR cookie consent banner
    │   └── Providers.tsx          # Client providers wrapper
    │
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts          # Browser Supabase client
    │   │   ├── server.ts          # Server component Supabase client
    │   │   └── middleware.ts      # Middleware Supabase client (session refresh)
    │   │
    │   ├── utils.ts               # General utilities (formatDate, slugify, etc.)
    │   ├── constants.ts           # App-wide constants (categories, limits)
    │   ├── consent.ts             # Cookie consent state management
    │   ├── email.ts               # Resend email sending helpers
    │   └── validation.ts          # Shared Zod schemas
    │
    ├── hooks/
    │   └── useUser.ts             # Client-side auth state hook
    │
    └── types/
        ├── database.ts            # Supabase generated types
        ├── group.ts               # Group-related types
        ├── event.ts               # Event-related types
        └── user.ts                # User/profile types
```

**File count estimate:** ~55 source files for MVP

---

## Database Schema (Supabase / PostgreSQL)

### Tables

#### `profiles`
Extends Supabase Auth user with app-specific data.

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  location TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

#### `groups`

```sql
CREATE TABLE groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  cover_image_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT true,
  organizer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  member_count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_groups_slug ON groups(slug);
CREATE INDEX idx_groups_category ON groups(category);
CREATE INDEX idx_groups_location ON groups(location);
CREATE INDEX idx_groups_organizer ON groups(organizer_id);
CREATE INDEX idx_groups_public ON groups(is_public) WHERE is_public = true;
```

#### `group_members`

```sql
CREATE TYPE member_role AS ENUM ('organizer', 'co_organizer', 'member');

CREATE TABLE group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role member_role NOT NULL DEFAULT 'member',
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  UNIQUE(group_id, user_id)
);

CREATE INDEX idx_members_group ON group_members(group_id);
CREATE INDEX idx_members_user ON group_members(user_id);
```

#### `events`

```sql
CREATE TYPE recurrence_type AS ENUM ('none', 'daily', 'weekly', 'biweekly', 'monthly');

CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  location_name TEXT,
  location_url TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  capacity INTEGER,
  recurrence recurrence_type NOT NULL DEFAULT 'none',
  recurrence_end_date DATE,
  parent_event_id UUID REFERENCES events(id) ON DELETE SET NULL,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_events_group ON events(group_id);
CREATE INDEX idx_events_starts_at ON events(starts_at);
CREATE INDEX idx_events_group_upcoming ON events(group_id, starts_at)
  WHERE starts_at > now();
```

#### `rsvps`

```sql
CREATE TYPE rsvp_status AS ENUM ('going', 'maybe', 'not_going');

CREATE TABLE rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status rsvp_status NOT NULL,
  responded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  waitlisted BOOLEAN NOT NULL DEFAULT false,

  UNIQUE(event_id, user_id)
);

CREATE INDEX idx_rsvps_event ON rsvps(event_id);
CREATE INDEX idx_rsvps_user ON rsvps(user_id);
CREATE INDEX idx_rsvps_event_status ON rsvps(event_id, status);
```

### Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON profiles FOR DELETE USING (auth.uid() = id);

-- GROUPS
CREATE POLICY "Public groups are viewable by everyone"
  ON groups FOR SELECT USING (is_public = true);

CREATE POLICY "Private groups viewable by members"
  ON groups FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = groups.id
      AND group_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Authenticated users can create groups"
  ON groups FOR INSERT WITH CHECK (auth.uid() = organizer_id);

CREATE POLICY "Organizers can update their groups"
  ON groups FOR UPDATE USING (auth.uid() = organizer_id);

CREATE POLICY "Organizers can delete their groups"
  ON groups FOR DELETE USING (auth.uid() = organizer_id);

-- GROUP MEMBERS
CREATE POLICY "Members visible to group members"
  ON group_members FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
      AND gm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can join groups"
  ON group_members FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave groups"
  ON group_members FOR DELETE USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM group_members gm
      WHERE gm.group_id = group_members.group_id
      AND gm.user_id = auth.uid()
      AND gm.role = 'organizer'
    )
  );

-- EVENTS
CREATE POLICY "Events in public groups visible to everyone"
  ON events FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = events.group_id
      AND groups.is_public = true
    )
  );

CREATE POLICY "Events in private groups visible to members"
  ON events FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = events.group_id
      AND group_members.user_id = auth.uid()
    )
  );

CREATE POLICY "Organizers and co-organizers can create events"
  ON events FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = events.group_id
      AND group_members.user_id = auth.uid()
      AND group_members.role IN ('organizer', 'co_organizer')
    )
  );

CREATE POLICY "Organizers and co-organizers can update events"
  ON events FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = events.group_id
      AND group_members.user_id = auth.uid()
      AND group_members.role IN ('organizer', 'co_organizer')
    )
  );

CREATE POLICY "Organizers and co-organizers can delete events"
  ON events FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM group_members
      WHERE group_members.group_id = events.group_id
      AND group_members.user_id = auth.uid()
      AND group_members.role IN ('organizer', 'co_organizer')
    )
  );

-- RSVPS
CREATE POLICY "RSVPs visible to group members"
  ON rsvps FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM events e
      JOIN group_members gm ON gm.group_id = e.group_id
      WHERE e.id = rsvps.event_id
      AND gm.user_id = auth.uid()
    )
  );

CREATE POLICY "Members can RSVP to events in their groups"
  ON rsvps FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM events e
      JOIN group_members gm ON gm.group_id = e.group_id
      WHERE e.id = rsvps.event_id
      AND gm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own RSVPs"
  ON rsvps FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own RSVPs"
  ON rsvps FOR DELETE USING (auth.uid() = user_id);
```

---

## API Route Design

### Groups

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/groups?category=&location=&q=` | No | Search/browse public groups |
| POST | `/api/groups` | Yes | Create new group |
| GET | `/api/groups/[slug]` | No* | Get group details (* private groups need member auth) |
| PATCH | `/api/groups/[slug]` | Organizer | Update group settings |
| DELETE | `/api/groups/[slug]` | Organizer | Delete group |
| POST | `/api/groups/[slug]/join` | Yes | Join a group |
| POST | `/api/groups/[slug]/leave` | Yes | Leave a group |
| GET | `/api/groups/[slug]/members` | Member | List group members |
| DELETE | `/api/groups/[slug]/members?userId=` | Organizer | Remove a member |

### Events

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/groups/[slug]/events` | No* | List events for group |
| POST | `/api/groups/[slug]/events` | Organizer/Co-org | Create event |
| GET | `/api/groups/[slug]/events/[eventId]` | No* | Get event details |
| PATCH | `/api/groups/[slug]/events/[eventId]` | Organizer/Co-org | Update event |
| DELETE | `/api/groups/[slug]/events/[eventId]` | Organizer/Co-org | Delete event |
| POST | `/api/groups/[slug]/events/[eventId]/rsvp` | Member | Set RSVP |
| DELETE | `/api/groups/[slug]/events/[eventId]/rsvp` | Member | Cancel RSVP |

### Account

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| DELETE | `/api/account` | Yes | Delete account and all data |
| GET | `/api/account/export` | Yes | Export all user data as JSON |

### Email (Internal / Cron)

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/email/remind` | API key | Trigger RSVP reminders (Vercel Cron) |

---

## Key Architectural Decisions

### 1. Slug-Based Routing (not UUID)
Groups are accessed by slug (`/groups/austin-pickleball-league`) not UUID. This is better for:
- SEO (readable URLs)
- Shareability (humans can read the URL)
- Memorability

Slugs are generated from group name on creation, with collision detection (append `-2`, `-3` etc.).

### 2. Denormalized `member_count` on Groups
The `groups` table has a `member_count` column that's incremented/decremented by triggers when members join/leave. This avoids a COUNT query on every group page load.

```sql
CREATE OR REPLACE FUNCTION update_member_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE groups SET member_count = member_count + 1 WHERE id = NEW.group_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE groups SET member_count = member_count - 1 WHERE id = OLD.group_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_update_member_count
  AFTER INSERT OR DELETE ON group_members
  FOR EACH ROW EXECUTE FUNCTION update_member_count();
```

### 3. Recurring Events — Instance Generation
For recurring events, we store the **pattern** on the parent event and generate **individual event instances** for each occurrence. This allows:
- Individual RSVPs per occurrence
- Cancelling/modifying single occurrences without affecting the series
- Past events to have their own RSVP history

Event instances are generated via a database function or API logic when needed (e.g., generate the next 4 weeks of events).

### 4. Server Actions for Mutations
Form submissions (create group, create event, RSVP) use Next.js Server Actions where possible. This provides:
- Built-in CSRF protection
- Progressive enhancement (works without JavaScript)
- Type-safe form handling

API routes are used for:
- External API calls (cron jobs, webhooks)
- Complex queries (search with filters)
- Account operations

### 5. Email Reminders via Vercel Cron
A cron job runs daily (via Vercel Cron or manual trigger) that:
1. Queries events happening in the next 2 days
2. Finds members who RSVP'd "Going" or "Maybe"
3. Sends reminder emails via Resend
4. Marks reminders as sent (to avoid duplicates)

This is simpler than a queue system and sufficient for MVP scale.

---

## GDPR & Safety Checklist (Phase 4)

- [x] No unnecessary data collection — only name, email, avatar, bio, location
- [x] Privacy policy page planned (`/privacy`)
- [x] Cookie consent banner planned (Accept + Reject equally visible)
- [x] No analytics cookies in MVP — only essential cookies (auth session)
- [x] localStorage usage: consent state only (functional, no consent needed)
- [x] Delete account feature planned (DELETE /api/account — cascading deletes)
- [x] Data export feature planned (GET /api/account/export — JSON)
- [x] Input validation via Zod on all API routes
- [x] Authentication via Supabase Auth (established library)
- [x] Rate limiting via middleware
- [x] HTTPS enforced via Vercel
- [x] No secrets in client code (NEXT_PUBLIC_ prefix only for safe values)
- [x] CORS restricted to own domain
- [x] SQL injection prevented by Supabase SDK + RLS
- [x] XSS prevented by React auto-escaping

---

## Build Order (Phase 5)

1. **Initialize project** — `create-next-app`, install dependencies (clsx, zod, @supabase/supabase-js, @supabase/ssr, resend)
2. **Supabase setup** — create project, run SQL for tables + RLS + triggers
3. **Auth** — Supabase Auth integration, middleware, login/signup page, profile trigger
4. **UI primitives** — Button, Input, Card, Badge, Avatar, Modal, Spinner, Header, Footer
5. **Landing page** — Hero, search bar, CTA
6. **Group creation** — Create group wizard, slug generation, API route
7. **Group page** — SSR group page with SEO metadata, join button
8. **Event creation** — Event form with recurrence, API route
9. **Event detail page** — SSR event page, RSVP buttons, attendee list
10. **Browse / Search** — Group search with category + location filters
11. **Dashboard** — My groups, upcoming events
12. **GDPR** — Cookie consent, privacy page, account deletion, data export
13. **Email** — RSVP reminders via Resend + cron endpoint
14. **Profile** — Edit profile, notification prefs
