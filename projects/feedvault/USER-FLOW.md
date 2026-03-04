# User Flow: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Overview

This document maps every critical user journey from first landing to daily use. Each flow describes the screens involved, the user actions, and the system responses. Flows are ordered by frequency and importance.

---

## Flow 1: Landing Page to Signup (First-Time Visitor)

**Goal:** Convert a first-time visitor into a registered user.

### Steps

1. **Landing Page (`/`)**
   - Hero section: headline ("Your private content hub"), subheadline ("RSS, bookmarks, and read-later in one clean app. No tracking. No ads."), primary CTA ("Get Started Free"), secondary CTA ("See Pricing")
   - Cookie consent banner appears at bottom (Accept / Reject / Customize — equally visible). Essential cookies only at launch, so rejecting changes nothing functionally, but the system is built for future compliance.
   - Features section: three cards highlighting RSS feeds, bookmark saving, and read-later queue with icon illustrations
   - Privacy promise section: bold statement about zero tracking, zero data selling, full data export, with a shield/vault illustration
   - Social proof section: user count, testimonials (post-launch), "As seen on" logos (HN, Product Hunt — post-launch)
   - Pricing section: Free / Plus ($3/mo) / Pro ($5/mo) comparison table with feature breakdowns
   - Footer: links to Privacy Policy, Terms, Blog, Twitter/X, GitHub, Cookie Preferences

2. **User clicks "Get Started Free"**
   - Navigates to `/signup`

3. **Signup Page (`/signup`)**
   - Email + password form with "Create Account" button
   - OAuth buttons: "Continue with Google," "Continue with GitHub"
   - Link to login: "Already have an account? Log in"
   - Password requirements shown inline (minimum 8 characters)
   - Zod validation on submit — shows inline errors for invalid email or weak password

4. **System: Account Created**
   - Supabase Auth creates the user
   - Verification email sent ("Please verify your email to get started")
   - User redirected to `/onboarding` with a banner: "Check your email to verify your account"
   - Account is functional immediately but feed polling is paused until email is verified

5. **Email Verification**
   - User clicks link in verification email
   - Redirected to `/onboarding` (or `/feed` if onboarding is already complete) with success toast: "Email verified!"

---

## Flow 2: Onboarding (New User Setup)

**Goal:** Get the user to their "aha moment" as fast as possible — content in their feed within 5 minutes.

### Steps

1. **Onboarding Step 1: Import (`/onboarding`)**
   - Header: "Welcome to FeedVault! Let's get your content in."
   - Three import options presented as cards:
     - **Import from Pocket** — upload Pocket HTML export file; shows file picker; progress bar during import
     - **Import OPML** — upload OPML file from any RSS reader; shows file picker; progress bar during import
     - **Start Fresh** — skip import, add feeds manually
   - "Skip for now" link at the bottom (goes to Step 2)
   - During import: progress indicator showing "Importing X of Y articles..." with a checkmark animation on completion

2. **Onboarding Step 2: Choose Feeds (`/onboarding/feeds`)**
   - Header: "Follow some sources to get started"
   - Curated grid of popular feed suggestions organized by category:
     - Technology (Hacker News, TechCrunch, Ars Technica, The Verge)
     - Design (A List Apart, Smashing Magazine, Sidebar)
     - Science (Quanta Magazine, Nature News, Ars Science)
     - News (Reuters, AP News, BBC)
     - Personal Finance, Cooking, Sports, etc.
   - Each suggestion is a card with site favicon, name, and description with an "Add" button
   - Search/paste box at top: "Or paste any website URL to follow it"
   - URL auto-discovery: paste `https://example.com` and the system finds the RSS feed automatically
   - Minimum 0 feeds required — user can skip with "I'll add feeds later"
   - Running count shown: "Following X sources"

3. **Onboarding Step 3: Create First Collection (`/onboarding/collections`)**
   - Header: "Organize with collections"
   - Brief explanation: "Collections are folders for your saved content. Create your first one."
   - Text input with suggestions: "Research," "Read This Week," "Favorites," "Work," custom name
   - User types or picks a name, clicks "Create Collection"
   - Optional: "Skip — I'll organize later"

4. **Onboarding Complete**
   - Brief celebration screen: "You're all set!" with a minimal illustration
   - "Go to my feed" button redirects to `/feed`
   - Onboarding state saved — user won't see this again (stored in the `profiles` table)

---

## Flow 3: Main Feed View (Daily Use)

**Goal:** The primary daily experience — browse new articles from subscribed feeds.

### Screen: Feed View (`/feed`)

**Layout:**
- **Sidebar (desktop)** / **Bottom nav (mobile):**
  - Feed (active)
  - Bookmarks
  - Read Later (with unread count badge)
  - Collections
  - Search
  - Settings
  - Subscription tier indicator (Free / Plus / Pro)
- **Main content area:**
  - Filter bar: "All Feeds" dropdown (filter by specific feed or folder), sort options (Newest / Oldest), "Mark all as read" button
  - Article list: cards showing article title, source name + favicon, publication date, 2-line content preview, thumbnail (if available)
  - Infinite scroll or "Load more" button
  - Empty state (no feeds): illustration + "Add your first feed" CTA linking to feed management

**User Actions:**

1. **Browse articles** — scroll through the feed, newest first
2. **Click an article title** — navigates to `/article/[id]` (reader view)
3. **Quick actions on article card** (visible on hover/long-press):
   - Bookmark icon — save to bookmarks
   - Clock icon — add to read-later queue
   - Folder icon — add to a collection (opens dropdown of collections)
   - Check icon — mark as read
   - External link icon — open original URL in a new tab
4. **Filter by feed** — click "All Feeds" dropdown, select a specific feed or folder
5. **Mark all as read** — marks all currently visible articles as read; shows confirmation toast

---

## Flow 4: Article Reader View

**Goal:** Provide a clean, distraction-free reading experience comparable to Pocket's best.

### Screen: Article Reader (`/article/[id]`)

**Layout:**
- **Top toolbar:**
  - Back arrow (return to feed/list)
  - Article source name + favicon
  - Actions: Bookmark, Read Later, Add to Collection, Share (copy link), Open Original
  - Reading progress bar (thin line at the very top of the viewport)
- **Article content area:**
  - Article title (large, prominent heading)
  - Author name and publication date
  - Estimated reading time (e.g., "7 min read")
  - Full article content rendered in clean typography (serif font for body, generous line height, comfortable max-width ~680px)
  - Images displayed inline with proper alt text and lazy loading
  - Code blocks syntax-highlighted (for tech articles)
  - Links styled clearly but not distractingly
- **Bottom bar (mobile):**
  - Bookmark, Read Later, Share, Open Original — persistent bottom toolbar for easy thumb access

**User Actions:**

1. **Read the article** — scroll through; reading progress bar updates in real-time
2. **Bookmark** — tap bookmark icon; toast confirms "Saved to bookmarks"
3. **Add to read-later** — tap clock icon; toast confirms "Added to read-later"
4. **Add to collection** — tap folder icon; dropdown shows existing collections + "New collection" option
5. **Highlight text** (Plus/Pro) — select text, context menu appears: "Highlight" (yellow), "Highlight + Note" (opens inline note input)
6. **Open original** — opens the source URL in a new browser tab
7. **Navigate** — back arrow returns to the previous list view (feed, bookmarks, read-later, or collection), preserving scroll position

---

## Flow 5: Bookmark Saving from External Sources

**Goal:** Save content from outside the app — via URL paste or (future) browser extension.

### Path A: Save via URL Paste

1. User clicks "+" or "Save Bookmark" button (accessible from the sidebar or a floating action button on mobile)
2. **Save Bookmark Dialog:**
   - URL input field (auto-focus) — user pastes a URL
   - System fetches page metadata: title, description, favicon, main image
   - Preview card appears showing the fetched metadata
   - User can edit the title
   - Optional: select a collection to save to, add tags (Plus/Pro)
   - "Save" button
3. Bookmark saved — appears in Bookmarks list and optionally in the selected collection
4. Toast confirmation: "Bookmark saved"

### Path B: Browser Extension (Could Have — Future)

1. User is on any webpage
2. Clicks FeedVault browser extension icon in toolbar
3. Popup shows: page title (editable), collection selector, "Save" button
4. One click saves the bookmark to FeedVault
5. Badge on extension icon shows confirmation

### Path C: Mobile Share Sheet (PWA — Future)

1. User is reading an article in any app (Safari, Chrome, Twitter)
2. Taps "Share" and selects "FeedVault" from the share sheet
3. Article saved to read-later queue (or bookmarks, based on user preference)
4. Notification: "Saved to FeedVault"

---

## Flow 6: Collections Management

**Goal:** Organize saved content into user-defined collections for easy retrieval.

### Screen: Collections List (`/collections`)

**Layout:**
- Grid or list of all collections showing:
  - Collection name
  - Item count
  - Last updated date
  - Collection cover (thumbnail from most recent item, or a colored icon)
- "New Collection" button
- Empty state: illustration + "Create your first collection to organize your saved content"

**User Actions:**

1. **Create collection** — click "New Collection," enter a name, optional description, click "Create"
2. **Open collection** — click a collection card to see all items within it
3. **Edit collection** — rename or update description via a context menu or edit button
4. **Delete collection** — delete with confirmation dialog ("This removes the collection but not the items in it. Continue?")
5. **Reorder collections** — drag-and-drop to reorder (desktop), long-press to reorder (mobile)

### Screen: Collection Detail (`/collections/[id]`)

- Collection name as page title with edit icon
- Item count and description
- List of articles/bookmarks in the collection with standard article card layout
- Sort: Date added, Title, Source
- Remove from collection: "X" button on each item (removes from collection, not from library)

---

## Flow 7: Search

**Goal:** Find any saved content quickly by keyword.

### Screen: Search (`/search`)

**Layout:**
- Large search input at the top (auto-focus on page load)
- Filter chips below the search bar: All, Articles, Bookmarks, Read Later
- Optional: date range filter, source filter
- Results appear below as user types (debounced, 300ms delay)

**User Actions:**

1. **Type a query** — results update as the user types
2. **Results display:** article/bookmark cards with the matching text highlighted in the snippet
3. **Click a result** — opens the article in reader view or the bookmark detail
4. **No results:** empty state with suggestion: "Try different keywords or check your spelling"
5. **Full-text search (Plus/Pro):** searches article body text, not just titles. Free tier shows a subtle upsell: "Upgrade to Plus for full-text search across all your content"

---

## Flow 8: Settings and Account Management

**Goal:** Give users full control over their account, data, and preferences.

### Screen: Settings (`/settings`)

**Sections (tabbed or segmented on mobile):**

#### Account
- Display name (editable)
- Email (editable, requires re-verification)
- Password (change password — requires current password)
- Connected accounts (Google, GitHub — connect/disconnect)

#### Subscription
- Current plan with tier name and price
- "Upgrade" button (if on Free or Plus) — opens Stripe Checkout
- "Manage Subscription" button (if on Plus or Pro) — opens Stripe Customer Portal for plan changes, cancellation, invoice history
- Usage stats: X/50 feeds used, X/500 bookmarks saved, X/3 collections created (free tier)

#### Import & Export
- **Import from Pocket:** file upload with progress bar
- **Import OPML:** file upload with progress bar
- **Export Data (JSON):** "Download My Data" button — generates and downloads a JSON file containing all user data (profile, feeds, articles, bookmarks, collections, highlights, notes)
- **Export OPML:** "Download Feed List" button — generates and downloads OPML of all subscribed feeds
- **Export note:** "Your data is always yours. Export is available on all plans, including Free."

#### Privacy
- **Cookie preferences:** link to re-open cookie consent dialog
- **Privacy policy:** link to `/privacy`
- **What data we store:** brief summary with link to full privacy policy

#### Danger Zone
- **Delete Account:** red button, opens confirmation dialog
  - Dialog: "This will permanently delete your account and ALL your data. This action cannot be undone."
  - Requires typing "DELETE" to confirm
  - Second confirmation: "Are you absolutely sure?"
  - On confirm: account and all data deleted, user logged out, redirected to landing page with toast "Account deleted"
  - Data purge completes within 24 hours (immediate soft delete, hard delete via scheduled job)

---

## Flow 9: Pricing Page and Upgrade

**Goal:** Convert free users to paying customers with a clear, honest pricing page.

### Screen: Pricing Page (`/pricing`)

**Layout:**
- Three-column pricing table (stacks vertically on mobile):
  - **Free** — $0/mo — "Get Started" button
  - **Plus** — $3/mo ($30/yr) — "Upgrade to Plus" button — highlighted as "Most Popular"
  - **Pro** — $5/mo ($48/yr) — "Upgrade to Pro" button
- Feature comparison grid below the pricing cards
- Monthly/Annual toggle (annual shows savings: "Save 17%")
- FAQ section addressing common questions:
  - "Can I switch plans?" — Yes, any time. Prorated.
  - "Can I cancel?" — Yes, any time. No cancellation fees.
  - "What happens to my data if I downgrade?" — Your data stays. You just lose access to premium features. Nothing is deleted.
  - "Is there a free trial?" — The free tier IS the trial. Use it as long as you want.
  - "How is my payment processed?" — Stripe. We never see your card number.

### Upgrade Flow

1. User clicks "Upgrade to Plus" or "Upgrade to Pro"
2. If not logged in: redirect to `/signup` with a query parameter to auto-redirect back after signup
3. If logged in: redirect to Stripe Checkout (hosted by Stripe — we never handle card data)
4. After successful payment: redirect back to FeedVault with success page "Welcome to [Plus/Pro]!"
5. Features unlock immediately — tier updated in Supabase via Stripe webhook
6. Confirmation email sent with receipt

---

## Flow 10: Login and Returning User

**Goal:** Get returning users back to their content instantly.

### Steps

1. **Login Page (`/login`)**
   - Email + password form with "Log In" button
   - OAuth buttons: "Continue with Google," "Continue with GitHub"
   - "Forgot password?" link — navigates to `/reset-password`
   - "Don't have an account? Sign up" link

2. **Password Reset Flow (`/reset-password`)**
   - Email input + "Send Reset Link" button
   - Success message: "If an account exists with that email, we've sent a reset link"
   - Email contains a time-limited link (1 hour expiry)
   - Link opens `/reset-password/confirm` with token
   - New password form with confirmation field
   - On success: redirect to `/login` with toast "Password updated. Please log in."

3. **After Login**
   - Redirect to `/feed` (main feed view)
   - Session cookie set (httpOnly, Secure, SameSite=Lax)
   - Last-viewed state restored (scroll position, active filters — if stored)

---

## Flow Summary: Screen Map

```
Landing Page (/)
├── Signup (/signup)
│   └── Onboarding (/onboarding)
│       ├── Import Step (/onboarding)
│       ├── Feeds Step (/onboarding/feeds)
│       └── Collections Step (/onboarding/collections)
├── Login (/login)
│   └── Reset Password (/reset-password)
├── Pricing (/pricing)
│   └── Stripe Checkout (external)
├── Privacy Policy (/privacy)
└── Terms of Service (/terms)

Main App (authenticated)
├── Feed (/feed)
│   └── Article Reader (/article/[id])
├── Bookmarks (/bookmarks)
│   └── Save Bookmark Dialog
├── Read Later (/read-later)
│   └── Article Reader (/article/[id])
├── Collections (/collections)
│   └── Collection Detail (/collections/[id])
│       └── Article Reader (/article/[id])
├── Search (/search)
│   └── Article Reader (/article/[id])
└── Settings (/settings)
    ├── Account
    ├── Subscription → Stripe Customer Portal (external)
    ├── Import & Export
    ├── Privacy
    └── Danger Zone (Delete Account)
```

---

## Critical Path: Time to "Aha Moment"

The most important metric is how quickly a new user reaches their "aha moment" — the first time they think "this is exactly what I needed."

**Target: Under 5 minutes from signup to aha moment.**

| Step | Time Target | What Happens |
|------|------------|-------------|
| Signup | 30 seconds | Email/password or OAuth — one form, one click |
| Onboarding: Import | 1-2 minutes | Pocket or OPML import runs in background; user sees progress |
| Onboarding: Choose feeds | 1 minute | Pick from curated suggestions or paste URLs |
| First feed view | Instant | Articles from imported content or selected feeds appear immediately |
| First article read | 1 minute | User opens an article, sees the clean reader view |
| **Aha moment** | **< 5 minutes total** | "All my content, one place, no clutter" |

For each persona from Phase 3:
- **Sarah:** Aha moment when Pocket import completes and she sees her 2,400 articles organized and readable
- **Marcus:** Aha moment when OPML import works cleanly and the API returns clean JSON
- **Priya:** Aha moment when she creates a collection and shares it as a link with her students
- **Jake:** Aha moment when he opens FeedVault the next morning and sees new articles from his blogs, no ads
- **Amara:** Aha moment when she searches across all saved content and finds a specific article in seconds
