# CodeRadar — User Flow

## Critical User Journey: Landing → First Scan → Dashboard → Subscription

The primary goal is to get a non-technical user from landing page to seeing their first codebase score in under 3 minutes. Every step must be jargon-free and confidence-building.

---

## Flow 1: New User — First Scan

### Screen 1: Landing Page (`/`)
- **Hero section**: "Your codebase has a credit score. Do you know what it is?"
- Subhead: "CodeRadar scans your GitHub repository and translates code health into plain English — no technical knowledge required."
- CTA button: "Scan My Code Free" (prominent, primary color)
- Secondary CTA: "See a demo dashboard" (ghost button)
- How it works: 3-step visual (Connect → Scan → Understand)
- Social proof section: "Trusted by 500+ non-technical founders"
- Pricing preview (4 tiers)
- FAQ section
- Footer with Privacy, Terms, Contact links

**User action**: Clicks "Scan My Code Free"

### Screen 2: Sign Up / Sign In (`/auth`)
- Two options:
  1. "Sign in with GitHub" (primary — recommended, enables OAuth repo access)
  2. "Sign in with Email" (secondary — will need to connect GitHub after)
- Simple, clean form. No unnecessary fields.
- Consent checkbox: "I agree to the Terms and Privacy Policy"

**User action**: Clicks "Sign in with GitHub"

### Screen 3: GitHub OAuth Consent
- GitHub's standard OAuth screen
- CodeRadar requests: `repo:read` (read-only access to repositories)
- Clear explanation: "CodeRadar will only read your code — it cannot modify, delete, or share your repositories."

**User action**: Authorizes access

### Screen 4: Repository Selection (`/repos`)
- Header: "Which repository should we scan?"
- List of user's repos with:
  - Repo name, last updated date, language (JS/TS badge)
  - Public/Private badge
  - "Scan" button next to each
- Filter: search bar, sort by last updated
- Info note: "We support JavaScript and TypeScript projects. More languages coming soon."
- For repos in unsupported languages: dimmed with "Coming soon" label

**User action**: Clicks "Scan" next to their repo

### Screen 5: Scanning in Progress (`/scan/[repo]`)
- Animated progress screen (not a spinner — a visual sequence):
  1. "Connecting to repository..." (checkmark when done)
  2. "Checking for security vulnerabilities..." (checkmark)
  3. "Analyzing dependency health..." (checkmark)
  4. "Measuring code quality..." (checkmark)
  5. "Generating your report..." (checkmark)
- Estimated time: "This usually takes 30-90 seconds"
- Fun fact or tip displayed while waiting: "Did you know? 45% of AI-generated code contains security vulnerabilities."

**User action**: Waits ~60 seconds, auto-redirects when complete

### Screen 6: Dashboard — First View (`/dashboard/[repo]`)
- **THE AHA MOMENT**
- Top section: Ship Confidence Score (large number, 0-100, with color-coded ring)
  - 80-100: Green, "Ship with confidence"
  - 60-79: Yellow, "Needs attention"
  - 40-59: Orange, "Significant risks"
  - 0-39: Red, "Critical issues found"
- Below: Four grade cards in a row:
  - Security: [A-F] with icon
  - Dependencies: [A-F] with icon
  - Maintainability: [A-F] with icon
  - Test Coverage: [A-F] with icon
- Each card is clickable → expands to show details

**User action**: Clicks on a grade card to see details

### Screen 7: Issue Detail View (`/dashboard/[repo]#security`)
- Category header with grade and score
- List of findings, each showing:
  - Severity badge (Critical / High / Medium / Low)
  - One-line summary in plain English
  - Expandable detail: what it means, business impact, what to ask your developer
  - File location (for forwarding to developer)
- "Share these findings" button → copies formatted list to clipboard
- "Email this to my developer" button → opens email draft

**User action**: Reviews findings, clicks "Email this to my developer"

---

## Flow 2: Returning User — Weekly Check-in

### Entry: Weekly Email Report
- Subject: "CodeRadar Weekly: Your Ship Confidence Score is [72] (+3)"
- Email body:
  - Score summary with trend arrow (up/down/stable)
  - Grade changes highlighted: "Security improved from D to C"
  - Top 3 issues that still need attention
  - CTA: "View Full Dashboard" button

**User action**: Clicks "View Full Dashboard" → arrives at dashboard (auto-authenticated)

### Dashboard — Returning View
- Same layout as first view, but now includes:
  - Trend sparklines next to each grade (showing last 4-12 weeks)
  - "Last scanned: 2 days ago" timestamp
  - "Changes since last scan" section highlighting improvements and regressions
  - "Next scan: in 5 days" countdown

---

## Flow 3: Upgrade to Paid Plan

### Trigger: User hits free tier limit
- When user tries to scan a private repo or wants weekly reports:
- Modal: "Upgrade to unlock private repo scanning and weekly reports"
- Shows pricing comparison: Free vs Starter vs Pro vs Team
- Highlights what they're missing

### Screen: Pricing Page (`/pricing`)
- Four-column comparison table
- Current plan highlighted
- "Most Popular" badge on Pro plan
- CTA: "Upgrade Now" → goes to Stripe Checkout

### Screen: Stripe Checkout
- Stripe-hosted checkout page
- Card details, billing address
- Plan summary with price

### Post-Upgrade
- Redirect to dashboard with confirmation toast: "Welcome to Starter! Your private repos are now scannable."
- All private repos now appear in repo selection

---

## Flow 4: Settings & Account Management

### Settings Page (`/settings`)
- **Profile**: Name, email, avatar (from GitHub)
- **Connected Repos**: List of connected repos, disconnect option
- **Email Preferences**: Weekly report on/off, alert threshold
- **Subscription**: Current plan, billing history, upgrade/downgrade, cancel
- **Privacy**:
  - "Export my data" button → generates JSON download
  - "Delete my account" button → confirmation dialog, then permanent deletion
- **Cookie Preferences**: Manage consent choices

---

## Flow 5: Landing Page Demo (Non-Authenticated)

### "See a demo dashboard" flow
- Shows a pre-populated dashboard for a sample repo
- All interactive elements work (clicking grades, viewing findings)
- Prominent CTA overlay: "This is a demo. Scan your own code →"
- No sign-up required to view demo

---

## Key Design Principles for User Flow

1. **Zero jargon**: Every label, tooltip, and message uses plain English
2. **Fast time-to-value**: Under 3 minutes from landing page to first score
3. **Progressive disclosure**: Show the score first, details on click
4. **Confidence-building**: Each step explains what's happening and why
5. **Mobile-responsive**: All flows work on phone (founders check email reports on mobile)
6. **Accessible**: Keyboard navigable, screen reader friendly, WCAG AA contrast ratios
