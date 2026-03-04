# Feature Plan: LinkDrop

## Must Have (MVP Launch Blockers)

1. **Save any link** — Paste a URL or use the browser extension to save a link. Auto-extract title, description, favicon, and OG image for visual card preview.
2. **Browser extension (Chrome)** — One-click save from any page. Shows a popup to select which Drop to save to, add tags, and confirm. Works without opening the web app.
3. **Drops (collections)** — Create named collections of links. Each Drop has a title, description, cover image (auto-generated from first link's OG image or custom), and visibility (public/private).
4. **Tagging** — Add tags to individual links for cross-collection search and filtering. Auto-suggest tags based on URL domain and content.
5. **Search** — Full-text search across all saved link titles, descriptions, tags, and URLs. Instant results with filtering.
6. **Public/Private Drops** — Toggle visibility per Drop. Public Drops get a shareable URL. Private Drops are only visible to the owner.
7. **User profiles** — Simple profile page showing public Drops, follower count, and bio. Profile URL is shareable.
8. **Follow Drops** — Other users can follow public Drops. Followed Drops appear in a "Following" feed with new links highlighted.
9. **Explore/Discover** — Browse trending public Drops by category. Featured Drops curated by the team. Search public Drops by topic.
10. **Auth** — Supabase Auth with email/password and Google OAuth. Required for saving links (no guest mode for saving).
11. **Responsive design** — Full mobile web experience. Extension is desktop-only, but the web app works on all devices.
12. **Cookie consent** — GDPR-compliant banner with equal Accept/Reject buttons.
13. **Privacy policy** — Full GDPR privacy policy page.
14. **Settings** — Account settings: change name, email, password, bio. Data export (JSON). Delete account.

## Should Have (Important, Not Blocking)

1. **Import from Pocket/Raindrop/CSV** — Import existing bookmarks from competing tools. Lower switching cost.
2. **Link preview cards** — Rich visual cards for each link showing OG image, title, description, favicon, and domain. Fallback for missing OG data.
3. **Drag-and-drop reorder** — Reorder links within a Drop by dragging. Manual curation control.
4. **Duplicate detection** — Warn when saving a link that already exists in the user's library. Option to save anyway or view existing.
5. **Broken link checker** — Background check for 404s/dead links. Flag broken links with visual indicator.

## Could Have (Post-Launch)

1. **Nested Drops** — Sub-collections within Drops for deeper organization (Pro feature).
2. **Collaboration** — Invite others to contribute to a shared Drop (team use case).
3. **Analytics** — View/follow/click-through stats for public Drops (Creator feature).
4. **Embeddable widgets** — Embed a Drop as a component on external websites/newsletters (Creator feature).
5. **API access** — RESTful API for programmatic access to saved links (Creator feature).
6. **Firefox/Safari extensions** — Expand beyond Chrome to other browsers.
7. **Weekly digest email** — Email summary of new links from followed Drops.
8. **Comments on links** — Add notes/annotations to saved links.
9. **Custom Drop covers** — Upload custom cover images for Drops (Pro feature).

## Won't Have (Explicitly Out of Scope)

1. **Read-it-later / reader mode** — LinkDrop is for organizing and sharing, not reading. Pocket already does reader mode well.
2. **Full-page archiving** — Not archiving page content (screenshots, PDFs). Just metadata + link. Linkwarden does archiving.
3. **Mobile app** — Web-only for MVP. Mobile web experience is sufficient. No native apps.
4. **AI-powered categorization** — No AI features in MVP. Auto-tagging uses simple heuristics (domain → tag), not ML.
5. **RSS feed reading** — Not a feed reader. Save individual links, not subscribe to feeds.
