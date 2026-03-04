# User Flow: LinkDrop

## Primary Flow: Save a Link → Organize → Share

### 1. Landing Page
- Hero: "Your web, beautifully organized" with visual preview of Drop cards
- "Get Started Free" CTA → sign up
- "Explore Drops" CTA → browse public collections
- Features overview (Save, Organize, Share, Discover)
- Social proof section (Drop count, user count)
- Footer with privacy policy, cookie settings

### 2. Sign Up / Login
- Email + password signup with Google OAuth option
- Simple form: name, email, password
- Email verification (Supabase Auth handles this)
- Post-signup: brief onboarding tooltip tour (3 steps)

### 3. Dashboard (Home)
- **My Drops** — Grid of user's collections (cards with cover image, title, link count)
- **Following** — Feed of new links from followed Drops (reverse chronological)
- **Quick Save** — URL paste field at top of dashboard for immediate saving
- Sidebar: My Drops list, Followed Drops, Explore, Settings
- Empty state: "Create your first Drop" illustration with CTA

### 4. Create a Drop
- Modal: Enter Drop name, optional description
- Choose visibility: Private (default) or Public
- Click "Create" → Drop is created, user lands on the Drop detail page

### 5. Save a Link (Web App)
- Paste URL into the Quick Save bar or Drop detail page
- System fetches OG metadata: title, description, image, favicon
- Preview card shown to user
- User can: edit title, add tags, select which Drop to save to
- Click "Save" → link appears as a visual card in the Drop

### 6. Save a Link (Browser Extension)
- User clicks LinkDrop icon in Chrome toolbar
- Extension popup shows:
  - Auto-detected page title and OG image
  - Drop-down to select which Drop to save to
  - Tag input (with auto-suggest)
  - "Save" button
- One-click save → confirmation checkmark animation
- Can also right-click any link → "Save to LinkDrop"

### 7. Browse a Drop
- Grid/list view of all links in a Drop
- Each link as a visual card: OG image, title, description, domain, tags, date saved
- Filter by tags, sort by date/title
- Search within Drop
- For public Drops: follow button, share link, view count

### 8. Explore / Discover
- Browse trending public Drops by category (Tech, Design, Marketing, Cooking, etc.)
- Search public Drops by keyword
- Featured Drops section (manually curated or algorithmic)
- Each Drop card shows: cover, title, creator name, link count, follower count

### 9. User Profile
- Public profile at `/u/[username]`
- Bio, avatar, public Drops grid
- Follower count
- "Follow" button for other users to follow all their public Drops

---

## Secondary Flows

### Import Bookmarks
1. Settings → Import
2. Choose source: Chrome Bookmarks (HTML), Pocket (CSV), Raindrop (CSV), Generic CSV
3. Upload file
4. Preview imported links → select which to import
5. Choose target Drop or create new Drop
6. Import → progress indicator → done

### Data Export
1. Settings → Export Data
2. Choose format: JSON (all data) or CSV (links only)
3. Download file containing all links, Drops, and tags

### Delete Account
1. Settings → Delete Account
2. Confirmation dialog: "This will permanently delete all your data"
3. Type "DELETE" to confirm
4. Account and all data removed within 24 hours

### Share a Drop
1. On public Drop → click "Share" button
2. Modal shows: shareable URL, copy button, social share buttons (Twitter, LinkedIn)
3. Embed code for website integration (Could Have feature)
