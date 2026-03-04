# Project Structure: CareCircle

## Architecture

**Client-side SPA** connecting directly to Supabase for all backend needs (auth, database, realtime, storage). No custom server. Supabase Edge Functions handle server-side logic (invite processing, email digests, notifications).

```
Browser (React SPA)
  ├── Supabase Auth (login/signup/OAuth)
  ├── Supabase Database (PostgreSQL + RLS)
  ├── Supabase Realtime (live feed updates)
  ├── Supabase Storage (photos/files)
  └── Supabase Edge Functions (invites, emails, notifications)
```

## Directory Layout

```
app/
├── public/
│   └── favicon.svg
├── supabase/
│   ├── config.toml
│   ├── migrations/
│   │   ├── 001_profiles.sql
│   │   ├── 002_circles.sql
│   │   ├── 003_medications.sql
│   │   ├── 004_notes.sql
│   │   ├── 005_appointments.sql
│   │   ├── 006_tasks.sql
│   │   └── 007_rls_policies.sql
│   └── functions/                   # (Planned) Edge Functions for server-side logic
├── src/
│   ├── main.tsx                     # App entry point
│   ├── App.tsx                      # Router setup
│   ├── index.css                    # Global styles, Tailwind directives, CSS variables
│   ├── vite-env.d.ts
│   │
│   ├── lib/                         # Shared utilities
│   │   ├── supabase.ts              # Supabase client init
│   │   ├── constants.ts             # App-wide constants
│   │   ├── format.ts                # Date/time formatting helpers
│   │   └── validators.ts            # Zod schemas for forms
│   │
│   ├── types/                       # TypeScript type definitions
│   │   └── database.ts              # All domain types: Profile, Circle, CircleMember, Medication, MedicationLog, Note, Appointment, Task, FeedItem
│   │
│   ├── stores/                      # Zustand stores
│   │   ├── useAuthStore.ts          # Auth state (user, session, loading)
│   │   └── useUIStore.ts            # UI state (active circle, modals, active tab)
│   │
│   ├── hooks/                       # Shared custom hooks
│   │   ├── useCircle.ts             # TanStack Query: circle data, members
│   │   ├── useMedications.ts        # TanStack Query: medications, logs, mark as given
│   │   ├── useNotes.ts              # TanStack Query: notes, add note, reactions
│   │   ├── useAppointments.ts       # TanStack Query: appointments CRUD
│   │   ├── useTasks.ts              # TanStack Query: tasks CRUD, claim, complete
│   │   ├── useFeed.ts              # TanStack Query: combined activity feed
│   │   └── useRealtime.ts          # Supabase Realtime subscriptions for all tables
│   │
│   ├── components/                  # Shared UI components
│   │   ├── Layout.tsx               # App shell: sidebar (desktop) + bottom nav (mobile) + outlet
│   │   ├── Logo.tsx                 # SVG logo/wordmark component
│   │   ├── Avatar.tsx               # User avatar with fallback initials (sm/md/lg)
│   │   ├── Button.tsx               # Styled button (primary, secondary, danger, ghost variants)
│   │   ├── Input.tsx                # Styled input with label and error state
│   │   ├── Modal.tsx                # Reusable modal with framer-motion slide-up animation
│   │   ├── Skeleton.tsx             # Shimmer skeleton loader (CardSkeleton)
│   │   ├── EmptyState.tsx           # Reusable empty state with icon + CTA slot
│   │   ├── Badge.tsx                # Status badges (success, warning, info)
│   │   ├── CookieConsent.tsx        # GDPR cookie consent banner (Accept/Reject)
│   │   └── DevToolsPanel.tsx        # Dev-only floating toolbar (hidden in production)
│   │
│   │
│   ├── features/                    # Feature modules (co-located)
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── AuthCallback.tsx     # OAuth callback handler
│   │   │   └── ProtectedRoute.tsx   # Auth guard wrapper
│   │   │
│   │   ├── onboarding/
│   │   │   ├── OnboardingFlow.tsx   # Multi-step wizard
│   │   │   ├── CreateCircleStep.tsx # Name + photo for care recipient
│   │   │   ├── AddMedsStep.tsx      # Add first medications
│   │   │   └── InviteStep.tsx       # Generate invite link
│   │   │
│   │   ├── feed/
│   │   │   └── FeedPage.tsx         # Activity feed with note composer, med summary, feed items
│   │   │
│   │   ├── medications/
│   │   │   ├── MedicationsPage.tsx  # Medication schedule organized by time of day
│   │   │   └── AddMedModal.tsx      # Add medication form (name, dosage, frequency, time pills)
│   │   │
│   │   ├── calendar/
│   │   │   ├── CalendarPage.tsx     # Shared calendar with appointment list
│   │   │   └── AddAppointmentModal.tsx # Add appointment form (title, datetime, location, assign)
│   │   │
│   │   ├── tasks/
│   │   │   ├── TasksPage.tsx        # Task list with open/completed sections and claim system
│   │   │   └── AddTaskModal.tsx     # Add task form (title, description, due date, assign)
│   │   │
│   │   ├── settings/
│   │   │   ├── SettingsPage.tsx     # Settings hub with panel navigation + framer-motion transitions
│   │   │   ├── CircleMembersPanel.tsx # Member list, role badges, admin role editing, remove member
│   │   │   ├── CircleSettingsPanel.tsx # Edit circle name (admin), invite link/code with copy
│   │   │   ├── ExportDataPanel.tsx  # Full JSON export of all circle data
│   │   │   └── DeleteAccountPanel.tsx # Typed confirmation flow for account deletion
│   │   │
│   │   └── landing/
│   │       └── LandingPage.tsx      # Public landing page
│   │
│   └── pages/
│       ├── PrivacyPage.tsx          # GDPR privacy policy
│       └── NotFoundPage.tsx         # 404 page
│
├── .env.example                     # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts               # Extended with CareCircle design tokens
├── tsconfig.json                    # strict: true
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Database Schema (Supabase PostgreSQL)

### Tables

**profiles** — User profiles (extends Supabase auth.users)
- id (uuid, FK → auth.users)
- full_name (text)
- avatar_url (text, nullable)
- created_at (timestamptz)
- updated_at (timestamptz)

**circles** — Care circles
- id (uuid, PK)
- name (text) — care recipient's name
- photo_url (text, nullable)
- created_by (uuid, FK → profiles)
- created_at (timestamptz)
- updated_at (timestamptz)

**circle_members** — Circle membership (many-to-many)
- id (uuid, PK)
- circle_id (uuid, FK → circles)
- user_id (uuid, FK → profiles)
- role (enum: 'admin', 'caregiver', 'viewer')
- joined_at (timestamptz)

**medications** — Medications for a care recipient
- id (uuid, PK)
- circle_id (uuid, FK → circles)
- name (text)
- dosage (text) — e.g., "500mg"
- frequency (text) — e.g., "twice daily"
- time_of_day (text[]) — e.g., ["morning", "evening"]
- notes (text, nullable)
- is_active (boolean, default true)
- created_by (uuid, FK → profiles)
- created_at (timestamptz)

**medication_logs** — Dose administration log
- id (uuid, PK)
- medication_id (uuid, FK → medications)
- circle_id (uuid, FK → circles)
- given_by (uuid, FK → profiles)
- given_at (timestamptz)
- notes (text, nullable)

**notes** — Care notes / updates
- id (uuid, PK)
- circle_id (uuid, FK → circles)
- author_id (uuid, FK → profiles)
- content (text)
- photo_url (text, nullable)
- created_at (timestamptz)

**note_reactions** — Reactions on notes
- id (uuid, PK)
- note_id (uuid, FK → notes)
- user_id (uuid, FK → profiles)
- type (enum: 'thumbs_up', 'heart')
- created_at (timestamptz)
- UNIQUE(note_id, user_id, type)

**appointments** — Calendar appointments
- id (uuid, PK)
- circle_id (uuid, FK → circles)
- title (text)
- date_time (timestamptz)
- location (text, nullable)
- assigned_to (uuid, FK → profiles, nullable)
- notes (text, nullable)
- created_by (uuid, FK → profiles)
- created_at (timestamptz)

**tasks** — Task list items
- id (uuid, PK)
- circle_id (uuid, FK → circles)
- title (text)
- description (text, nullable)
- due_date (date, nullable)
- assigned_to (uuid, FK → profiles, nullable)
- completed_by (uuid, FK → profiles, nullable)
- completed_at (timestamptz, nullable)
- created_by (uuid, FK → profiles)
- created_at (timestamptz)

### Row Level Security (RLS)
- All tables: users can only SELECT, INSERT, UPDATE, DELETE rows where they are a member of the associated circle
- circle_members table gates all access — if you're not a member, you can't see any data
- Admin role: can manage members and circle settings
- Caregiver role: can log medications, create notes/tasks/appointments
- Viewer role: can read everything but not create/modify

## Key Decisions

- **Feature co-location:** Each feature (feed, medications, calendar, tasks, settings) has its own folder under `features/` with all related components. Shared components in `components/`.
- **TanStack Query for all server state:** Every Supabase query is wrapped in a TanStack Query hook. This provides caching, background refetch, optimistic updates, and loading/error states automatically.
- **Supabase Realtime for live updates:** The activity feed and medication schedule subscribe to Supabase Realtime channels, so when one family member logs a medication, all other members see it instantly without refreshing.
- **Bottom sheet pattern on mobile:** Forms (add medication, add note, add task) use a bottom sheet on mobile for ergonomic input. Desktop uses centered modals.
- **Invite-based membership:** No public profiles or discoverability. Circles are private. Members join only via invite link. This is a trust/privacy requirement for health-adjacent data.
