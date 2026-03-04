# User Flow: TipJar Pro

> Phase 4 — Critical User Journeys

---

## Flow 1: Creator Onboarding (New Sign-Up to Published Page)

**Goal:** Creator reaches a published, shareable support page in under 10 minutes.

```
[1] Landing Page (/)
    → Hero: "Your support page, built to convert"
    → Live demo page embed (previewing example creator)
    → Pricing: Free vs Pro
    → CTA: "Create your page — free"
    → Click: Get Started

[2] Signup (/signup)
    → Email + password
    → OR: "Continue with Google" (OAuth)
    → Submit → Supabase Auth creates account

[3] Onboarding Wizard (/onboarding)
    Step 1 — Profile
      → Display name (required)
      → Profile photo upload (optional, skip to next)
      → Creator category: Artist / Developer / Writer / Podcaster / Streamer / Other

    Step 2 — Your Page
      → Custom slug input: tipjar.pro/[slug]
         → Real-time availability check (green tick / red X)
      → Short bio (optional, 500 chars max)
      → Social links (0-4): Twitter/X, Instagram, YouTube, GitHub

    Step 3 — Set a Goal
      → "What monthly amount would change things for you?"
      → Goal input: $___/month
      → Goal title (optional): e.g., "Keep the podcast going"
      → Can skip → goal bar stays hidden

    Step 4 — Connect Stripe (for payouts)
      → "Connect your bank account to receive payments"
      → Click: Connect Stripe → Stripe Express onboarding flow
      → After connect: return to TipJar Pro
      → If skipped: page goes live but payments disabled

    Step 5 — Page Preview
      → Full page preview showing their new support page
      → "This is what supporters see"
      → CTA: "Publish & Copy Link"

[4] Dashboard (/dashboard)
    → Confetti animation on first publish
    → Share panel: copy link, share to Twitter, Instagram
    → Quick stats: 0 supporters, 0 earnings
    → Prompt: "Add a tip tier to increase conversions"
```

**Success metric:** Creator copies their link within 10 minutes of signup.

---

## Flow 2: Creator Configures Tiers & Content

**Goal:** Creator adds recurring support tiers and publishes a first gated post.

```
[1] Dashboard → Sidebar: "Tiers"

[2] Tiers Page (/dashboard/tiers)
    → "Add Tier" button
    → Tier creation form:
       - Tier name (e.g., "Supporter", "Patron", "Studio Backer")
       - Monthly price ($2–$500)
       - Description (short, 120 chars)
       - Benefits list (up to 4 checkmarks)
       - Display order (drag to reorder)
    → Preview updates live as creator types
    → Save → appears on public page immediately

[3] Sidebar: "Posts" → Create Post

[4] Posts Page (/dashboard/posts)
    → New Post button
    → Editor: title + markdown body
    → Visibility toggle:
       - Public (everyone sees)
       - Supporter only (any tier)
       - Specific tier (select which)
    → Publish → post appears in content feed on public page
    → Gated posts: non-supporters see title + 2-line preview + "Unlock" CTA
```

---

## Flow 3: Supporter Makes a One-Time Tip

**Goal:** Visitor → supporter in 3 clicks, no account needed.

```
[1] Public Support Page (/[slug])
    Layout:
      - Header: creator photo + name + bio
      - Goal bar: "Help Sofia reach $500/month" → [███░░░░] 67%
      - Supporter count: "42 people support Sofia"
      - Recent supporters: "Maria S., Tom K., and 3 others joined this month"
      - Support options:
          [Tip $5] [Tip $10] [Custom amount]
          — or —
          [Join as Supporter $3/mo]
          [Join as Patron $10/mo]
      - Content feed: public posts + locked post previews

[2] Click: "Tip $10"
    → Tip panel slides up (sheet/drawer on mobile, modal on desktop)
    → Amount confirmed: $10
    → Optional message: "Your work inspires me!"
    → Optional: Show my name on the supporter list (checkbox, default checked)
    → CTA: "Support with [payment method]"

[3] Stripe Checkout (embedded or redirect)
    → Enter email
    → Card / Apple Pay / Google Pay
    → Pay $10
    → Stripe processes

[4] Thank-You Page (/[slug]/thanks)
    → Creator's custom thank-you message
    → Optional: "Support [name] every month" upsell (lowest tier CTA)
    → "Share on Twitter: I just supported @sofia!" share button
    → Creator sees real-time notification in dashboard
```

---

## Flow 4: Supporter Subscribes to a Recurring Tier

**Goal:** Visitor becomes a recurring supporter.

```
[1] Public Support Page
    → Click: "Join as Patron $10/mo"

[2] Tier Detail Panel
    → Tier name, price, benefits list
    → "X other Patrons" social proof
    → CTA: "Become a Patron — $10/month"

[3] Stripe Checkout (recurring)
    → Email
    → Card / Apple Pay / Google Pay
    → Subscribe

[4] Success
    → Thank-you page with gated content access
    → Email sent: "You're now a Patron of [creator]"
    → Email contains: "Access your supporter perks →" (magic link to gated content)
    → Creator notified: "+1 Patron — [name]"
```

---

## Flow 5: Creator Reviews Analytics

**Goal:** Creator understands what's working on their page.

```
[1] Dashboard → Sidebar: "Analytics"

[2] Analytics Page (/dashboard/analytics)
    → Date range selector: 7d / 30d / 90d / All time

    → Section 1: Traffic
       - Page views (line chart by day)
       - Unique visitors
       - Traffic sources: [tipjar.pro/sofia] via Instagram (45%), Twitter (30%), Direct (25%)

    → Section 2: Conversion
       - Visitor-to-supporter rate: 12.4%
       - Chart: conversions per day (bar chart)
       - "Best day: 4 new supporters on Feb 14"

    → Section 3: Earnings
       - This month: $340
       - Recurring subscribers: 28
       - One-time tips: $40 (6 tips)
       - Chart: monthly earnings trend

    → Section 4: Top Supporters
       - List of top supporters by lifetime value (optional for creator to view)
```

---

## Flow 6: Creator Accesses Gated Post (Supporter Flow)

**Goal:** Subscriber accesses exclusive content without creating an account.

```
[1] Subscriber receives email:
    "Sofia published a new post: 'Behind the Scenes: January Print Run'"
    → Click: "Read post →" (magic link: /post/[id]?token=[magic])

[2] Gated Post Page (/post/[id])
    → Token verified → full post displayed
    → If token invalid/expired: "Get access by supporting [creator]" + tier CTA
    → Navigation: back to creator page, next/prev posts

[3] No account required. Magic link valid for 30 days.
    → If re-clicked after 30 days: new magic link sent to subscriber's email automatically
```

---

## Flow 7: Creator Settings & Payout Management

```
[1] Dashboard → Sidebar: "Settings"

[2] Settings Tabs:
    - Profile (edit name, bio, photo, slug, social links, category)
    - Payments (Stripe Connect status, payout history, pending balance)
    - Subscription (Free vs Pro — upgrade/downgrade, billing history)
    - Privacy (data export, delete account)
    - Notifications (email preferences for new supporters, tips, posts)

[3] Settings → Payments
    → "Your Stripe account: Connected" + green badge
    → Pending payout: $127.40 (arriving Feb 22)
    → Payout history table: date, amount, status
    → "Manage Stripe account →" (opens Stripe dashboard)

[4] Settings → Privacy
    → "Export my data" → downloads ZIP: supporters.csv, tips.csv, posts.json
    → "Delete account" → confirmation modal → wipes all data + cancels all active subscriptions
```

---

## Screen Inventory

| Screen | Route | Auth |
|--------|-------|------|
| Landing page | `/` | Public |
| Signup | `/signup` | Public |
| Login | `/login` | Public |
| Onboarding wizard | `/onboarding` | Creator |
| Dashboard home | `/dashboard` | Creator |
| Tiers management | `/dashboard/tiers` | Creator |
| Posts management | `/dashboard/posts` | Creator |
| New/edit post | `/dashboard/posts/new` | Creator |
| Analytics | `/dashboard/analytics` | Creator |
| Settings: profile | `/dashboard/settings/profile` | Creator |
| Settings: payments | `/dashboard/settings/payments` | Creator |
| Settings: subscription | `/dashboard/settings/subscription` | Creator |
| Settings: privacy | `/dashboard/settings/privacy` | Creator |
| Public support page | `/[slug]` | Public |
| Thank-you page | `/[slug]/thanks` | Public |
| Gated post | `/post/[postId]` | Token |
| Privacy policy | `/privacy` | Public |
| Terms of service | `/terms` | Public |
| 404 | — | Public |
