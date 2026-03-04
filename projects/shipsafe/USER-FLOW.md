# ShipSafe — User Flow

## Flow 1: First-Time Visitor (Free Scan)

```
Landing Page
  │
  ├─ Hero: "Is your vibe-coded app safe to ship?"
  ├─ 3-step explainer (Paste → Scan → Fix)
  ├─ Example report preview
  ├─ CTA: [Scan Your Code Free]
  │
  └─► Scan Page (no auth required for first scan)
      │
      ├─ Tab 1: "Paste Code" (default)
      │   ├─ Large text area with syntax highlighting
      │   ├─ Language auto-detection
      │   ├─ "Add another file" button
      │   └─ [Start Scan] button
      │
      ├─ Tab 2: "Upload Files" (Should Have)
      │   ├─ Drag & drop zone
      │   └─ File browser button
      │
      └─ Tab 3: "Connect GitHub" (Should Have)
          ├─ GitHub OAuth button
          └─ Repo selector
      │
      └─► Scanning Screen
          │
          ├─ Animated progress indicator
          ├─ "Analyzing your code for security issues..."
          ├─ Steps: Parsing → Scanning → Analyzing → Generating Report
          ├─ ~10-30 seconds
          │
          └─► Report Card Page
              │
              ├─ Overall Grade: A-F with percentage (e.g., "B+ (82%)")
              ├─ Grade ring animation
              ├─ Summary: "We found X critical, Y warnings, Z safe"
              │
              ├─ Findings List (scrollable)
              │   ├─ 🔴 Critical findings (expanded by default)
              │   │   ├─ Plain-English title
              │   │   ├─ What it means
              │   │   ├─ Why it matters
              │   │   ├─ How to fix (step-by-step)
              │   │   └─ [Copy Fix] button
              │   │
              │   ├─ 🟡 Warnings (collapsed by default)
              │   │   └─ Same structure
              │   │
              │   └─ 🟢 Passed checks (collapsed)
              │       └─ List of things that are safe
              │
              ├─ FREE TIER: Shows top 5 findings only
              │   └─ "Upgrade to see all X findings" CTA
              │
              ├─ [Save Report] → prompts signup
              ├─ [Share Report] → generates shareable link
              └─ [Scan Again] → back to scan page
```

## Flow 2: Signup & Subscription

```
Report Card Page
  │
  ├─ "Save this report" or "See all findings" → triggers signup
  │
  └─► Auth Modal
      │
      ├─ Email + Password signup
      ├─ Magic Link option
      ├─ "Already have an account? Log in"
      │
      └─► Email Verification
          │
          └─► Onboarding (first login only)
              │
              ├─ "What do you build with?" (Cursor / Lovable / Bolt / Replit / Other)
              ├─ "What best describes you?" (Solo founder / Indie hacker / Freelancer / Developer / Hobbyist)
              ├─ Optional: connect GitHub
              │
              └─► Dashboard
                  │
                  ├─ Current plan (Free)
                  ├─ Scans remaining this month: 3
                  ├─ Recent scans list
                  ├─ [New Scan] CTA
                  │
                  └─ Upgrade Banner: "Unlock unlimited scans for $9/mo"
                      │
                      └─► Pricing Page
                          │
                          ├─ Free / Builder / Pro / Agency tiers
                          ├─ Feature comparison table
                          ├─ FAQ section
                          ├─ [Choose Plan] buttons
                          │
                          └─► Stripe Checkout
                              │
                              └─► Dashboard (plan upgraded, features unlocked)
```

## Flow 3: Returning User (Dashboard)

```
Login
  │
  └─► Dashboard
      │
      ├─ Header: Logo, Nav (Dashboard, Scan, History, Settings)
      ├─ Plan status + scans remaining
      │
      ├─ Quick Actions
      │   ├─ [New Scan] → Scan page
      │   ├─ [View Last Report] → Most recent report
      │   └─ [Connect GitHub] → GitHub OAuth (if not connected)
      │
      ├─ Recent Scans
      │   ├─ List of scans with: date, project name, grade, finding count
      │   ├─ Click → opens report
      │   └─ "View All" → History page
      │
      ├─ Security Score Trend
      │   └─ Line chart showing score over time
      │
      └─ Monitored Repos (Builder+ only)
          ├─ List of connected repos
          ├─ Last scan date + grade for each
          └─ [Add Repo] button
```

## Flow 4: Scan History

```
Dashboard → History
  │
  ├─ Filter: All / Critical / Warning / Passed
  ├─ Sort: Newest / Oldest / Worst Score / Best Score
  │
  ├─ Scan Cards
  │   ├─ Project name (or "Pasted Code")
  │   ├─ Date & time
  │   ├─ Grade badge (A-F)
  │   ├─ Finding count: X critical, Y warnings
  │   ├─ [View Report] → Report page
  │   └─ [Re-scan] → Runs scan again on same code
  │
  └─ Empty State (no scans yet)
      ├─ Custom illustration
      └─ [Run Your First Scan] CTA
```

## Flow 5: Settings & Account

```
Dashboard → Settings
  │
  ├─ Profile
  │   ├─ Email (read-only after verification)
  │   ├─ Display name
  │   ├─ Builder tool preference
  │   └─ [Save Changes]
  │
  ├─ Subscription
  │   ├─ Current plan details
  │   ├─ Next billing date
  │   ├─ [Change Plan] → Pricing page
  │   ├─ [Cancel Subscription] → Confirmation modal
  │   └─ Billing history
  │
  ├─ Privacy & Data
  │   ├─ [Export My Data] → JSON download
  │   ├─ [Delete Account] → Confirmation modal with "type DELETE to confirm"
  │   └─ Cookie preferences
  │
  └─ Connected Services
      ├─ GitHub: Connected / [Connect]
      └─ [Disconnect] button
```

## Key Screen List (MVP)

| # | Screen | Route | Auth Required |
|---|--------|-------|--------------|
| 1 | Landing Page | `/` | No |
| 2 | Scan Page | `/scan` | No (first scan free) |
| 3 | Scanning Progress | `/scan` (modal/overlay) | No |
| 4 | Report Card | `/report/[id]` | No (public link) |
| 5 | Auth Modal | Modal overlay | N/A |
| 6 | Dashboard | `/dashboard` | Yes |
| 7 | Scan History | `/dashboard/history` | Yes |
| 8 | Settings | `/dashboard/settings` | Yes |
| 9 | Pricing | `/pricing` | No |
| 10 | Privacy Policy | `/privacy` | No |
| 11 | Terms of Service | `/terms` | No |

## Aha Moment

The aha moment is when the user sees their first critical finding explained in plain English. They go from "I have no idea if my code is safe" to "Oh no, anyone can read all my users' data — and here's exactly how to fix it." This must happen within 60 seconds of clicking "Start Scan."
