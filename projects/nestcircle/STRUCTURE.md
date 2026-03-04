# Project Structure: NestCircle

## Directory Layout

```
projects/nestcircle/app/
├── public/
│   ├── icons/                      # PWA icons (192x192, 512x512)
│   ├── manifest.json               # PWA manifest
│   └── og-default.png              # Default Open Graph image
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (fonts, metadata, Supabase provider, cookie consent)
│   │   ├── page.tsx                # Landing page (SSR)
│   │   ├── globals.css             # Tailwind imports + custom design tokens
│   │   ├── not-found.tsx           # 404 page
│   │   ├── error.tsx               # Global error boundary
│   │   │
│   │   ├── (auth)/                 # Auth route group (no layout nesting with main app)
│   │   │   ├── layout.tsx          # Minimal auth layout (centered card)
│   │   │   ├── signup/
│   │   │   │   └── page.tsx        # Sign up page
│   │   │   ├── login/
│   │   │   │   └── page.tsx        # Log in page
│   │   │   ├── verify-email/
│   │   │   │   └── page.tsx        # Email verification pending page
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx        # Forgot password page
│   │   │   └── reset-password/
│   │   │       └── page.tsx        # Reset password page
│   │   │
│   │   ├── (marketing)/            # Static marketing pages
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx        # Privacy policy
│   │   │   └── terms/
│   │   │       └── page.tsx        # Terms of service
│   │   │
│   │   ├── onboard/                # Onboarding flow (auth required)
│   │   │   ├── page.tsx            # Create circle wizard
│   │   │   ├── CircleNameStep.tsx
│   │   │   ├── TemplateStep.tsx
│   │   │   ├── DescriptionStep.tsx
│   │   │   └── InviteStep.tsx
│   │   │
│   │   ├── circles/                # User's circles list
│   │   │   └── page.tsx            # My circles dashboard (auth required)
│   │   │
│   │   ├── c/                      # Circle pages (public for guests, full for members)
│   │   │   └── [slug]/
│   │   │       ├── layout.tsx      # Circle layout (header, tabs, sidebar)
│   │   │       ├── page.tsx        # Circle home → redirects to discussions
│   │   │       ├── CircleHeader.tsx
│   │   │       ├── CircleTabs.tsx
│   │   │       ├── CircleSidebar.tsx
│   │   │       │
│   │   │       ├── discussions/
│   │   │       │   ├── page.tsx            # All topics list
│   │   │       │   ├── TopicList.tsx
│   │   │       │   ├── [topicSlug]/
│   │   │       │   │   ├── page.tsx        # Posts in a topic
│   │   │       │   │   ├── PostList.tsx
│   │   │       │   │   └── PostCard.tsx
│   │   │       │   ├── new-post/
│   │   │       │   │   ├── page.tsx        # Create post form
│   │   │       │   │   └── PostEditor.tsx
│   │   │       │   └── posts/
│   │   │       │       └── [postId]/
│   │   │       │           ├── page.tsx        # Single post with comments
│   │   │       │           ├── PostDetail.tsx
│   │   │       │           └── CommentThread.tsx
│   │   │       │
│   │   │       ├── events/
│   │   │       │   ├── page.tsx            # Events list/calendar
│   │   │       │   ├── EventList.tsx
│   │   │       │   ├── EventCard.tsx
│   │   │       │   ├── CalendarView.tsx
│   │   │       │   ├── new/
│   │   │       │   │   ├── page.tsx        # Create event form
│   │   │       │   │   └── EventForm.tsx
│   │   │       │   └── [eventId]/
│   │   │       │       ├── page.tsx        # Event detail + RSVP
│   │   │       │       ├── EventDetail.tsx
│   │   │       │       ├── RsvpButtons.tsx
│   │   │       │       └── GuestRsvpModal.tsx
│   │   │       │
│   │   │       ├── resources/
│   │   │       │   ├── page.tsx            # Resources library
│   │   │       │   ├── ResourceList.tsx
│   │   │       │   └── ResourceCard.tsx
│   │   │       │
│   │   │       ├── members/
│   │   │       │   ├── page.tsx            # Member directory
│   │   │       │   └── MemberCard.tsx
│   │   │       │
│   │   │       └── settings/
│   │   │           ├── page.tsx            # Circle settings (owner/admin only)
│   │   │           ├── GeneralSettings.tsx
│   │   │           ├── MemberManagement.tsx
│   │   │           ├── TopicManagement.tsx
│   │   │           └── DangerZone.tsx
│   │   │
│   │   ├── settings/               # User account settings (auth required)
│   │   │   ├── layout.tsx          # Settings layout with sidebar nav
│   │   │   ├── page.tsx            # Profile settings
│   │   │   ├── notifications/
│   │   │   │   └── page.tsx        # Notification preferences
│   │   │   └── privacy/
│   │   │       └── page.tsx        # Privacy, data export, delete account
│   │   │
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts        # Supabase OAuth callback handler
│   │   │
│   │   └── api/
│   │       ├── circles/
│   │       │   └── route.ts        # POST: create circle
│   │       ├── posts/
│   │       │   └── route.ts        # POST: create post
│   │       ├── events/
│   │       │   └── route.ts        # POST: create event
│   │       ├── rsvp/
│   │       │   └── route.ts        # POST: RSVP (member + guest)
│   │       ├── resources/
│   │       │   └── route.ts        # POST: add resource
│   │       ├── members/
│   │       │   └── route.ts        # POST: join circle, DELETE: leave/remove
│   │       ├── notifications/
│   │       │   └── route.ts        # POST: update preferences
│   │       ├── upload/
│   │       │   └── route.ts        # POST: image upload to Supabase Storage
│   │       └── account/
│   │           ├── export/
│   │           │   └── route.ts    # GET: export all user data as JSON
│   │           └── delete/
│   │               └── route.ts    # DELETE: delete account and all data
│   │
│   ├── components/                  # Shared, reusable components
│   │   ├── ui/                      # Primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── DropdownMenu.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── Spinner.tsx
│   │   ├── layout/                  # Layout components
│   │   │   ├── Header.tsx           # Site-wide header (logo, nav, auth)
│   │   │   ├── Footer.tsx           # Landing page footer
│   │   │   └── MobileNav.tsx        # Mobile bottom navigation
│   │   └── shared/                  # Shared feature components
│   │       ├── CookieConsent.tsx    # GDPR cookie consent banner
│   │       ├── AuthGuard.tsx        # Redirect to login if not authenticated
│   │       ├── RichTextEditor.tsx   # Tiptap/markdown editor wrapper
│   │       └── ImageUpload.tsx      # Image upload component with preview
│   │
│   ├── lib/                         # Utilities and configuration
│   │   ├── supabase/
│   │   │   ├── client.ts           # Browser Supabase client
│   │   │   ├── server.ts           # Server Supabase client
│   │   │   └── middleware.ts        # Supabase auth middleware helper
│   │   ├── email.ts                 # Resend email helper
│   │   ├── consent.ts              # Cookie consent state management
│   │   ├── utils.ts                 # General utilities (cn, formatDate, etc.)
│   │   └── constants.ts             # App constants (limits, template data)
│   │
│   ├── hooks/                       # Shared custom hooks
│   │   ├── useAuth.ts              # Auth state hook (user, session)
│   │   ├── useCircle.ts            # Current circle data hook
│   │   └── useCookieConsent.ts     # Cookie consent state hook
│   │
│   ├── types/                       # Shared TypeScript types
│   │   ├── database.ts             # Supabase generated types
│   │   ├── circle.ts               # Circle, Topic, Post, Comment types
│   │   ├── event.ts                # Event, RSVP types
│   │   ├── resource.ts             # Resource types
│   │   └── user.ts                 # User, Member, Profile types
│   │
│   ├── schemas/                     # Zod validation schemas
│   │   ├── circle.ts               # Circle creation/update schemas
│   │   ├── post.ts                 # Post creation schema
│   │   ├── event.ts                # Event creation schema
│   │   ├── resource.ts             # Resource creation schema
│   │   └── auth.ts                 # Signup/login form schemas
│   │
│   └── middleware.ts                # Next.js middleware (auth, rate limiting)
│
├── supabase/
│   └── migrations/                  # Database migrations
│       └── 001_initial_schema.sql   # Tables, RLS policies, indexes
│
├── .env.local.example              # Environment variable template
├── next.config.ts                  # Next.js configuration
├── tailwind.config.ts              # Tailwind configuration (custom theme)
├── tsconfig.json                   # TypeScript configuration (strict)
├── package.json
└── README.md                       # Setup instructions (generated by Next.js, updated)
```

---

## Database Schema

### Tables

```sql
-- Users (managed by Supabase Auth, extended with profile)
profiles
├── id              UUID (FK → auth.users.id)
├── display_name    TEXT NOT NULL
├── avatar_url      TEXT
├── bio             TEXT
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- Circles (communities)
circles
├── id              UUID (PK)
├── slug            TEXT UNIQUE NOT NULL
├── name            TEXT NOT NULL
├── description     TEXT
├── category        TEXT (book-club, running, craft, study, neighborhood, general)
├── cover_image_url TEXT
├── owner_id        UUID (FK → profiles.id)
├── invite_code     TEXT UNIQUE NOT NULL
├── is_public       BOOLEAN DEFAULT false
├── max_members     INTEGER DEFAULT 50
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- Circle memberships
members
├── id              UUID (PK)
├── circle_id       UUID (FK → circles.id)
├── user_id         UUID (FK → profiles.id)
├── role            TEXT (owner, admin, member)
├── joined_at       TIMESTAMPTZ
└── UNIQUE(circle_id, user_id)

-- Discussion topics (categories within a circle)
topics
├── id              UUID (PK)
├── circle_id       UUID (FK → circles.id)
├── name            TEXT NOT NULL
├── slug            TEXT NOT NULL
├── description     TEXT
├── sort_order      INTEGER DEFAULT 0
├── created_at      TIMESTAMPTZ
└── UNIQUE(circle_id, slug)

-- Discussion posts
posts
├── id              UUID (PK)
├── circle_id       UUID (FK → circles.id)
├── topic_id        UUID (FK → topics.id)
├── author_id       UUID (FK → profiles.id)
├── title           TEXT NOT NULL
├── body            TEXT NOT NULL
├── is_pinned       BOOLEAN DEFAULT false
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- Post comments (single-level threading)
comments
├── id              UUID (PK)
├── post_id         UUID (FK → posts.id)
├── author_id       UUID (FK → profiles.id)
├── body            TEXT NOT NULL
├── parent_id       UUID (FK → comments.id, nullable, for threading)
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- Events
events
├── id              UUID (PK)
├── circle_id       UUID (FK → circles.id)
├── created_by      UUID (FK → profiles.id)
├── title           TEXT NOT NULL
├── description     TEXT
├── location        TEXT (physical address or virtual meeting URL)
├── starts_at       TIMESTAMPTZ NOT NULL
├── ends_at         TIMESTAMPTZ
├── is_recurring    BOOLEAN DEFAULT false
├── recurrence_rule TEXT (ical RRULE, nullable)
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- RSVPs (members + guests)
rsvps
├── id              UUID (PK)
├── event_id        UUID (FK → events.id)
├── user_id         UUID (FK → profiles.id, nullable for guests)
├── guest_name      TEXT (for non-member RSVPs)
├── guest_email     TEXT (optional, for guest reminders)
├── status          TEXT (going, maybe, not_going)
├── created_at      TIMESTAMPTZ
└── UNIQUE(event_id, user_id) WHERE user_id IS NOT NULL

-- Resources
resources
├── id              UUID (PK)
├── circle_id       UUID (FK → circles.id)
├── added_by        UUID (FK → profiles.id)
├── title           TEXT NOT NULL
├── description     TEXT
├── url             TEXT (external link)
├── file_url        TEXT (Supabase Storage URL)
├── category        TEXT
├── is_pinned       BOOLEAN DEFAULT false
├── created_at      TIMESTAMPTZ
└── updated_at      TIMESTAMPTZ

-- Notification preferences
notification_preferences
├── id              UUID (PK)
├── user_id         UUID (FK → profiles.id)
├── circle_id       UUID (FK → circles.id)
├── email_posts     BOOLEAN DEFAULT true
├── email_events    BOOLEAN DEFAULT true
├── email_reminders BOOLEAN DEFAULT true
├── created_at      TIMESTAMPTZ
└── UNIQUE(user_id, circle_id)
```

### Key Indexes
- `circles.slug` — unique, for URL lookups
- `circles.invite_code` — unique, for invite link joins
- `members(circle_id, user_id)` — unique compound, for membership checks
- `posts(circle_id, topic_id, created_at DESC)` — for topic post feeds
- `events(circle_id, starts_at)` — for upcoming event queries
- `comments(post_id, created_at)` — for comment threads

### Row-Level Security (RLS) Overview
- **circles:** Public circles readable by anyone. Private circles readable by members only.
- **posts/comments:** Readable by circle members + guests (if circle is shared via invite). Writable by members.
- **events/rsvps:** Readable by anyone with circle access. Events creatable by admin/owner. RSVPs by members + guests.
- **resources:** Readable by anyone with circle access. Writable by admin/owner.
- **profiles:** Readable by anyone. Writable only by the owning user.
- **notification_preferences:** Readable/writable only by the owning user.

---

## Component Architecture

### Design System (UI Primitives)
All primitives in `components/ui/` follow the same pattern:
- Props interface above the component
- Forward ref when wrapping native elements
- TailwindCSS + clsx for styling
- Support for `className` prop override

### Page Components
- Server Components by default (data fetching at the page level)
- Pass data down to client components via props
- Use `Suspense` boundaries for loading states

### Client Components
- Marked with `"use client"` directive
- Used for: forms, interactive elements, state-dependent UI
- Keep them small — extract interactivity into focused client components

### Data Flow
```
Page (Server Component)
  → Fetch data from Supabase (server client)
  → Pass data as props to client components
  → Client components use TanStack Query for mutations + cache invalidation
```
