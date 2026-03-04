# Feature Prioritization: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning
**Method:** MoSCoW Prioritization

---

## Must Have (MVP Launch Requirements)

These are the core features that deliver FeedVault's primary value proposition. Every Must Have must ship at launch — without any of them, the product fails to deliver on its promise.

### RSS Feed Management
- **Add feeds** by pasting a URL — auto-discover RSS/Atom feed from any website URL
- **Remove feeds** individually or in bulk
- **Organize feeds** into folders/groups (e.g., "Tech," "News," "Research")
- **OPML import** — upload an OPML file to bulk-add feeds (critical for migrating from Feedly, Miniflux, FreshRSS, Inoreader)
- **OPML export** — export all feeds as OPML at any time (no lock-in guarantee)
- **Feed refresh** — background polling to fetch new articles (server-side via Vercel Cron)
- **Feed error handling** — show clear status when a feed is dead, broken, or returning errors; don't silently fail
- **Unread count** — per-feed and per-folder unread article counts
- **Mark as read** — mark individual articles, all articles in a feed, or all articles in a folder as read

### Article Reading View
- **Clean reader view** — distraction-free, typography-focused article display; strip ads, navigation, and clutter from the original page
- **Full article content** — fetch and parse full article text server-side (not just RSS summary snippets)
- **Responsive reading** — comfortable reading experience from mobile (320px) to desktop (1440px+)
- **Reading progress** — visual indicator showing how far through an article the user has read
- **External link** — always provide a link back to the original article source

### Bookmark Saving
- **Save by URL** — paste any URL to save it as a bookmark; fetch the page title, description, and main image automatically
- **Manual bookmark** — add a bookmark with custom title and notes without a URL
- **Bookmark list** — browse all saved bookmarks with title, domain, date saved, and optional thumbnail

### Read-Later Queue
- **Add to read-later** — one-click action from the feed view or bookmark list to add an article/bookmark to the read-later queue
- **Read-later list** — dedicated view showing all queued items, sorted by date added (newest first by default)
- **Remove from queue** — mark as read or remove from the queue after reading
- **Queue count** — visible count of items in the read-later queue (sidebar or navigation badge)

### Collections and Folders
- **Create collections** — user-defined collections to organize saved content (e.g., "Research Project," "Recipes," "Work")
- **Add to collection** — save any article or bookmark to one or more collections
- **Browse collections** — view all items in a collection with sorting options (date, title)
- **Edit/delete collections** — rename or remove collections (removing a collection does not delete the items, only the grouping)
- **Free tier limit:** 3 collections; Plus/Pro: unlimited

### Search
- **Title search** — search across all articles and bookmarks by title
- **Content search** — search within article body text (Plus/Pro feature for full-text; free tier searches titles and descriptions only)
- **Search results** — display matching articles with title, snippet showing matched text, source, and date
- **Filter by source** — narrow search to a specific feed, collection, or content type (article vs. bookmark)

### User Authentication
- **Email/password signup and login** via Supabase Auth
- **OAuth login** — Google and GitHub as social login options
- **Session management** — secure, httpOnly cookie-based sessions (no JWTs in localStorage)
- **Password reset** — email-based password reset flow
- **Email verification** — verify email address on signup

### Pocket Import
- **CSV/HTML import** — accept Pocket's export format (HTML file with bookmarks) and import all saved articles
- **Progress indicator** — show import progress for large libraries (Sarah's 2,400 articles, Amara's 1,800)
- **Duplicate detection** — skip articles that already exist in the user's library
- **Import mapping** — preserve Pocket tags as FeedVault tags (if the user has a Plus/Pro account) or collection suggestions

### Responsive Mobile-First Design
- **Mobile-first layout** — designed for phone screens first, scales up to tablet and desktop
- **Touch-friendly** — tap targets meet minimum 44px accessibility guidelines
- **Bottom navigation** — mobile navigation bar for primary actions (Feed, Bookmarks, Read Later, Search, Settings)
- **Swipe gestures** — swipe left to archive, swipe right to save to read-later (on mobile)
- **No horizontal scroll** — content fits within viewport at all breakpoints

### Privacy Policy Page
- **`/privacy` route** — publicly accessible privacy policy page
- **Plain language** — written in clear, non-legal language that explains:
  - What data is collected (email, saved content, feed subscriptions) and why
  - What data is NOT collected (browsing habits, reading speed, IP tracking, device fingerprinting)
  - How data is stored (Supabase/PostgreSQL with RLS, encrypted in transit via HTTPS)
  - Third-party services used (Supabase, Vercel) and what data they process
  - How to delete your account and data
  - How to export your data
  - Cookie usage (essential only — no tracking cookies)
  - Contact information for privacy questions
- **Last updated date** — visible at the top of the page
- **Linked from footer** — accessible from every page in the app

### Cookie Consent
- **Consent banner** — shown on first visit, before any non-essential cookies are set
- **Equal visibility** — "Accept" and "Reject" buttons are equally prominent (no dark patterns)
- **Customize option** — users can choose which cookie categories to accept (essential, functional, analytics)
- **Consent storage** — record what the user consented to and when (stored in localStorage — this is functional storage, not tracking)
- **Revocable** — users can change cookie preferences at any time via a link in the footer or settings
- **Conditional loading** — analytics scripts (if any are added later) only load after explicit consent
- **Note:** FeedVault uses NO tracking cookies, NO analytics cookies, and NO marketing cookies at launch. The consent system is built proactively so it is ready when/if analytics are added. Essential cookies only (session, auth, CSRF).

### Settings
- **Account settings** — update display name, email, password
- **Subscription management** — view current plan, upgrade/downgrade, billing history (Stripe Customer Portal)
- **Data export** — download all user data as JSON (profile, feeds, articles, bookmarks, collections, highlights, notes); available on all tiers including free
- **Delete account** — permanently delete account and ALL associated data with confirmation dialog; irreversible; sends confirmation email; data purged within 24 hours
- **Cookie preferences** — access cookie consent settings to change choices
- **Import tools** — access Pocket import and OPML import from settings
- **Appearance** — theme toggle (light/dark) once dark mode ships

---

## Should Have (Post-Launch Priority)

Important features that enhance the core experience but are not required for a viable launch. Target for the first 2-3 months post-launch.

### Full-Text Search (Enhanced)
- Full-text search across all article body content using PostgreSQL `tsvector`/`tsquery`
- Search relevance ranking with highlighted matching snippets
- Search within a specific collection, feed, or date range
- Available on Plus and Pro tiers

### Tags
- User-defined tags on any article or bookmark
- Tag-based filtering and browsing
- Auto-suggest existing tags while typing
- Bulk tagging for multiple items
- Available on Plus and Pro tiers

### Highlights and Annotations
- Highlight text passages within the article reading view
- Add notes/annotations to highlights
- Browse all highlights across articles in a dedicated "Highlights" view
- Export highlights as Markdown
- Available on Plus and Pro tiers

### Keyboard Shortcuts
- Navigate between articles (j/k or arrow keys)
- Open article in reader (Enter/o)
- Save to read-later (s)
- Add to collection (c)
- Mark as read (m)
- Search (/)
- Shortcut reference overlay (? or Cmd+/)

### Newsletter-to-Feed
- Provide a unique email address per user (e.g., `user123@inbox.feedvault.app`)
- Newsletters sent to that address appear as feed items in FeedVault
- Auto-detect and parse newsletter content for clean reading view
- Available on Plus and Pro tiers

### Offline Reading (PWA)
- Service worker for caching saved articles
- Read articles offline on mobile and desktop
- Sync read status when back online
- PWA install prompt on supported browsers
- Available on Plus and Pro tiers

### Dark Mode
- Full dark theme for comfortable night reading
- System preference detection (prefers-color-scheme)
- Manual toggle in settings and via quick-access button
- Persisted preference in localStorage (functional storage, no consent needed)
- Applied consistently across all pages including reader view

### Reading Progress Tracking
- Track which articles have been read, partially read, or unread
- "Continue Reading" section showing partially-read articles with progress indicator
- Reading history view (last 30 days)
- Reading stats summary (articles read this week/month)

---

## Could Have (Future Roadmap)

Nice-to-have features for post-launch growth. These expand the product's appeal but are not critical for the core content hub experience.

### Browser Extension
- Chrome and Firefox extension for one-click saving from any webpage
- Right-click context menu "Save to FeedVault"
- Toolbar icon with quick-save popup
- Auto-detect if the current page's site has an RSS feed and offer to subscribe

### API Access
- RESTful API for programmatic access to feeds, articles, bookmarks, and collections
- API key management in settings
- Rate-limited per tier (Plus: 1,000 req/day, Pro: 10,000 req/day)
- OpenAPI/Swagger documentation
- Available on Plus and Pro tiers

### Team Sharing
- Share collections with other FeedVault users (read-only)
- Shareable public link for a collection (no login required to view)
- Pro tier: invite up to 3 team members to a shared workspace
- Activity feed showing what team members saved

### Custom Domains
- Pro users can map a custom domain to their FeedVault profile/shared collections
- SSL provisioned automatically via Vercel

### Reading Stats Dashboard
- Detailed reading analytics: articles read per day/week/month, average reading time, most-read sources
- Reading streaks and milestones
- Source diversity metrics
- All analytics computed locally (no third-party tracking)

### Readwise Import
- Import highlights and annotations from Readwise export
- Map Readwise tags to FeedVault tags

### Advanced Filter Rules
- Auto-tag articles matching keyword rules
- Auto-add articles from specific feeds to collections
- Mute/filter articles containing specific keywords
- Pro tier feature

---

## Won't Have (Yet) — Explicitly Out of Scope

These are intentionally excluded from the MVP and near-term roadmap. Documenting them prevents scope creep.

| Feature | Reason |
|---------|--------|
| **Native mobile app (iOS/Android)** | PWA covers mobile for now; native app is a major investment best justified after 10K+ users |
| **Podcast support** | Different content type requiring audio player, download management, and feed parsing complexity; out of scope for a reading-focused MVP |
| **PDF annotation** | Niche feature that Readwise Reader handles well; not core to RSS + bookmarks + read-later |
| **AI summaries / AI features** | Deliberately excluded — FeedVault is about user-curated content, not AI-curated. Adding AI also adds cost and privacy concerns. Revisit only if users overwhelmingly request it. |
| **Social features** | No public profiles, no social feeds, no "like" or "share" within the platform. FeedVault is a private tool, not a social network. |
| **Comments / discussions** | Not a community platform. Users read and save content; discussion happens on the original sites. |
| **Content recommendations** | No algorithmic suggestions. Users curate their own feeds. This is a feature, not a limitation. |
| **Multi-language UI** | English only at launch. Internationalization can come later based on user geography. |
| **White-label / enterprise** | Not a B2B play at MVP stage. Focus on individual users. |

---

## Safety, Privacy & GDPR Compliance Checklist

This checklist is CRITICAL for FeedVault as a privacy-first product. Privacy is not an afterthought — it is the core differentiator.

### Data Collection — Minimal by Design
- [x] **Only essential data collected:** email, password hash, display name, subscription status
- [x] **User-generated content stored:** feeds, articles, bookmarks, collections, highlights, notes — all belong to the user
- [x] **No behavioral tracking:** no reading speed tracking, no click tracking, no scroll depth, no session recording
- [x] **No device fingerprinting:** no canvas fingerprinting, no audio fingerprinting, no font enumeration
- [x] **No IP logging:** server logs may contain IPs transiently (Vercel infrastructure), but no IP addresses stored in the application database
- [x] **No third-party trackers:** no Google Analytics, no Facebook Pixel, no Mixpanel, no Amplitude, no Hotjar

### Cookie & Storage Policy
- [x] **Essential cookies only at launch:** Supabase Auth session cookie (httpOnly, Secure, SameSite=Lax)
- [x] **No tracking cookies:** zero tracking or marketing cookies
- [x] **No analytics cookies:** if analytics are added later (e.g., Plausible), they require explicit consent first
- [x] **Cookie consent banner implemented:** built proactively even though no non-essential cookies exist at launch
- [x] **localStorage usage is functional only:** theme preference, cookie consent state, sidebar collapse state — no tracking data
- [x] **sessionStorage:** form drafts and temporary UI state only — cleared on tab close
- [x] **Auth tokens in httpOnly cookies:** never in localStorage or sessionStorage

### User Data Rights (GDPR Articles 15-20)
- [x] **Right to access (Art. 15):** users can view all their data in the app
- [x] **Right to rectification (Art. 16):** users can edit their profile, feeds, bookmarks, collections
- [x] **Right to erasure (Art. 17):** "Delete Account" permanently removes ALL data from ALL tables within 24 hours
- [x] **Right to data portability (Art. 20):** "Export Data" downloads all user data as JSON; OPML export for feeds; available on all tiers including free
- [x] **Right to restrict processing:** users can pause their account (disable feed polling) without deletion
- [x] **Right to object:** no profiling or automated decision-making exists to object to

### Privacy Policy Page (`/privacy`)
- [x] Written in plain language (not legalese)
- [x] Explains what data is collected and why
- [x] Explains what data is NOT collected (tracking, fingerprinting, IP logging)
- [x] Lists third-party processors (Supabase, Vercel, Stripe) and what data they handle
- [x] Explains cookie usage (essential only)
- [x] Explains how to export data
- [x] Explains how to delete account and data
- [x] Includes contact email for privacy questions
- [x] Shows last-updated date
- [x] Accessible from every page (footer link)

### Security Measures
- [x] **HTTPS everywhere:** enforced via Vercel; no HTTP fallback
- [x] **Supabase Row Level Security (RLS):** enabled on every table; users can only access their own data
- [x] **Input validation:** Zod schemas on all API endpoints and form submissions
- [x] **XSS prevention:** React's automatic escaping; DOMPurify for any rendered HTML (article content)
- [x] **SQL injection prevention:** Supabase parameterized queries; no raw SQL string concatenation
- [x] **CSRF protection:** Next.js Server Actions have built-in CSRF tokens; SameSite cookie policy
- [x] **Rate limiting:** on all public API endpoints (auth, import, RSS fetch) using Upstash Redis or in-memory limiter
- [x] **Security headers:** X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy configured in next.config.ts
- [x] **CORS:** restricted to feedvault.app domain in production; no wildcard origins
- [x] **No secrets in client code:** all sensitive keys (Supabase service role, Stripe secret) are server-only environment variables
- [x] **Dependency auditing:** `npm audit` run before every deployment
- [x] **Error messages:** generic user-facing errors; no stack traces or internal details leaked

### Authentication Security
- [x] **Supabase Auth:** battle-tested auth library, not custom-rolled
- [x] **Password hashing:** bcrypt via Supabase (never stored in plain text)
- [x] **Email verification:** required before full account activation
- [x] **Password reset:** secure email-based flow with time-limited tokens
- [x] **Session expiry:** short-lived access tokens (1 hour) with refresh token rotation
- [x] **Rate limiting on auth endpoints:** prevent brute-force login attempts
- [x] **OAuth providers:** Google and GitHub via Supabase Auth with proper scope limitations
- [x] **Logout clears all auth state:** server-side session invalidation + client-side storage cleanup

### Content Security (Article Fetching)
- [x] **Server-side RSS fetching:** feeds are fetched on the server, never from the client browser (prevents CORS issues and IP leaking)
- [x] **HTML sanitization:** all fetched article HTML is sanitized with DOMPurify before rendering to prevent XSS from malicious feed content
- [x] **Image proxying (future):** consider proxying images through the server to prevent IP leaking via external image requests
- [x] **Feed URL validation:** validate feed URLs before fetching; reject private/internal IP ranges (SSRF prevention)
- [x] **Fetch timeouts:** all RSS fetch requests have a 10-second timeout to prevent hanging on slow/malicious feeds
- [x] **Content size limits:** reject fetched content exceeding 5MB to prevent memory exhaustion

---

## Feature-Tier Matrix

| Feature | Free | Plus ($3/mo) | Pro ($5/mo) |
|---------|------|-------------|-------------|
| RSS feeds | 50 feeds | Unlimited | Unlimited |
| Bookmarks | 500 | Unlimited | Unlimited |
| Collections | 3 | Unlimited | Unlimited |
| Read-later queue | Unlimited | Unlimited | Unlimited |
| Title search | Yes | Yes | Yes |
| Full-text search | No | Yes | Yes |
| Tags | No | Yes | Yes |
| Highlights & annotations | No | Yes | Yes |
| Offline reading (PWA) | No | Yes | Yes |
| Newsletter-to-feed | No | Yes | Yes |
| API access | No | Yes (1K req/day) | Yes (10K req/day) |
| Keyboard shortcuts | Yes | Yes | Yes |
| Dark mode | Yes | Yes | Yes |
| Data export (JSON) | Yes | Yes | Yes |
| OPML import/export | Yes | Yes | Yes |
| Pocket import | Yes | Yes | Yes |
| Delete account | Yes | Yes | Yes |
| Custom domains | No | No | Yes |
| Advanced filter rules | No | No | Yes |
| Reading stats | No | No | Yes |
| Team sharing (up to 3) | No | No | Yes |
| Priority support | No | No | Yes |
