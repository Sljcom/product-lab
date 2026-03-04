# User Flow: ShipLog

## Primary Flow: New User → First Changelog (< 90 seconds)

```
Landing Page → GitHub Login → Select Repo → Generate → Edit → Publish → Share
```

### Step-by-Step

1. **Landing Page** (`/`)
   - Hero: "Never write a changelog again" + demo changelog preview
   - CTA: "Get Started — Free" (GitHub OAuth button)
   - Below fold: How it works (3 steps), pricing snapshot, social proof

2. **GitHub OAuth** (`/auth/github`)
   - One-click GitHub login
   - Request permissions: read repos, read commits, read PRs
   - Redirect back to app on success

3. **Onboarding / Repo Selection** (`/onboarding`)
   - "Connect a repository" — shows list of user's repos (personal + orgs)
   - Search/filter repos
   - Select one repo → click "Connect"
   - ShipLog reads recent git history (last 30 days or last 10 commits, whichever is more)

4. **First Generation** (`/projects/[slug]/generate`)
   - Loading state: "Analyzing your commits..." (2-5 seconds)
   - AI generates changelog entries from commits/PRs
   - Shows preview: categorized entries (Features, Fixes, Improvements)
   - "Edit" button opens markdown editor for each entry
   - User can add, remove, rewrite, re-categorize entries

5. **Publish** (`/projects/[slug]/publish`)
   - User sets version label (auto-detected from tags, or manual "v1.0.0")
   - Preview of the public page appearance
   - "Publish" button → entry goes live on public page
   - Success state: "Your changelog is live!" + shareable URL + embed code

6. **Public Changelog Page** (`/[username]/[project]`)
   - Beautiful, searchable list of all published releases
   - Each release shows: version, date, categorized entries, contributor avatars
   - "Subscribe" email capture (Pro)
   - "Powered by ShipLog" footer (Free tier)

7. **Dashboard** (`/dashboard`)
   - After first publish, user lands on dashboard
   - Shows connected projects, recent activity, quick stats
   - "Generate New" button for manual generation
   - Link to settings, billing, analytics

## Secondary Flows

### Returning User: New Release
1. Dashboard → Select project → "Generate New" or auto-triggered by webhook
2. AI generates entries since last release
3. User reviews/edits → Publish
4. Subscribers notified (Pro)

### Upgrading to Pro
1. User hits limit (1 project on free tier) or wants custom domain
2. Pricing page or upgrade prompt in dashboard
3. Stripe checkout → instant access to Pro features
4. Configure custom domain (CNAME setup guide)

### Embedding the Widget
1. Dashboard → Project → "Widget" tab (Pro)
2. Copy JavaScript snippet
3. Paste in `<head>` of their app
4. Widget appears as a floating "What's New" button
5. Badge shows unread count, click opens sidebar with recent entries

### Viewing Analytics (Pro)
1. Dashboard → Project → "Analytics" tab
2. View: total page views, views per release, top entries, geographic breakdown
3. Filter by date range
4. Insight: "Your 'Dark Mode' feature announcement got 3x more views than average"

### Team Workflow (Team tier)
1. Team member generates changelog from their merged PRs
2. Entry saved as "Draft" (not published)
3. Team lead receives notification → reviews draft
4. Approves → published to public page
5. All team members see published history on dashboard

## Error & Edge Case Flows

### No Commits Found
- After repo connection: "No commits found in the last 30 days. Try selecting a different branch or date range."
- Offer manual entry as fallback

### GitHub Token Expired
- Dashboard shows: "Reconnect your GitHub account" banner
- One-click re-auth

### AI Generation Fails
- Show error: "We couldn't generate entries for this batch. Try again or write manually."
- Never block publishing — manual fallback always available

### Empty Changelog (First Visit)
- Custom empty state illustration
- "Connect a repo to get started" CTA
- Quick-start guide link
