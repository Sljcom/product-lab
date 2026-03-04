# DebtFree — User Flow

> Step-by-step user journey from landing to core value delivery.

---

## Flow 1: New User — Landing to "Aha Moment"

**Goal:** Get user from landing page to seeing their debt-free date in under 3 minutes.

### Screen 1: Landing Page (`/`)
- **Hero:** "Turn Your Debt Into a Winnable Game" + mountain illustration with progress animation
- **Subheading:** "See your path to debt-free. Track progress. Celebrate wins."
- **CTA:** "Start Free — No Credit Card Required" (large green button)
- **Below fold:** Feature highlights (3 cards: Strategy Comparison, Beautiful Progress, Milestone Celebrations)
- **Social proof:** "X,000 users have tracked $X million in debt payoff" (once we have users)
- **Pricing preview:** Free / $2.99 Pro / $29.99 Lifetime
- **Footer:** Privacy Policy, Terms, About

### Screen 2: Sign Up (`/signup`)
- **Options:** Email + password OR Google OAuth (one-click)
- **Minimal fields:** Email, password (or Google). No name required. No phone number.
- **After sign-up:** Redirect to onboarding

### Screen 3: Onboarding — Add Your First Debt (`/onboarding`)
- **Step 1:** "Let's add your first debt" — form with:
  - Debt name (e.g., "Chase Visa")
  - Type (dropdown: Credit Card, Student Loan, Car Loan, Medical, Personal Loan, Mortgage, Other)
  - Current balance ($)
  - APR (%)
  - Minimum monthly payment ($)
  - Due date (day of month)
- **Step 2:** "Got more debts?" — "Add Another" button or "That's all for now"
- **Step 3:** "How much extra can you pay each month?" — slider or input ($0 - $1000)
- **Design:** Clean, card-based, one step at a time. Progress indicator at top.

### Screen 4: Strategy Comparison (`/onboarding/strategy`)
- **THE AHA MOMENT** — This is where users get hooked
- Shows side-by-side comparison:
  - **Snowball:** "Debt-free in X months. Total interest: $X. First win in X months."
  - **Avalanche:** "Debt-free in X months. Total interest: $X. Save $X vs snowball."
  - **Minimum Only:** "Debt-free in X months. Total interest: $X." (shown as the scary baseline)
- **Visual:** Bar chart or timeline showing the three paths
- **Interest savings callout:** "The avalanche method saves you $3,247 in interest!" (or whichever is better)
- **CTA:** "Choose Strategy" → Pick one → Continue to dashboard

### Screen 5: Dashboard (`/dashboard`) — First Load
- **Welcome state:** "Your debt-free journey starts today!"
- **Mountain visualization:** Mountain with current position marked (near the base)
- **Key stats:**
  - Total debt: $XX,XXX
  - Debt-free date: [DATE]
  - Days remaining: XXX
  - Strategy: Snowball/Avalanche
- **Next payment info:** "Pay $X to [Debt Name] by [Date]"
- **Quick action:** "Log a Payment" button prominently displayed

---

## Flow 2: Returning User — Log Payment & See Progress

### Screen 5: Dashboard (`/dashboard`) — Returning
- Same layout as above but with progress data
- **Mountain has moved up** since last visit — satisfying visual
- **Stats updated:** Total paid, percentage complete, days remaining
- **"Log Payment" CTA** is primary action

### Screen 6: Log Payment (`/dashboard` → modal)
- **Modal/sheet overlay** (not a new page)
- Select debt from dropdown (pre-selected if only one upcoming)
- Enter amount paid
- Date (defaults to today)
- Optional note
- **"Log Payment" button**
- **After logging:** Mountain animation advances + stats update + check for milestone

### Screen 7: Milestone Celebration (overlay)
- **Triggered automatically** when payment pushes past a milestone threshold
- **Full-screen confetti animation** with badge graphic
- **Message:** "You just hit 25%! You've paid off $14,250 of your $57,000 debt!"
- **Badge earned:** "Quarter Crushed" (or similar)
- **Share button:** "Share This Win" → generates a beautiful card with stats for social media
- **"Keep Going" button** → dismiss and return to dashboard

---

## Flow 3: Strategy & What-If Exploration

### Screen 8: Strategy Page (`/strategy`)
- **Current strategy** highlighted
- **Comparison view:** Snowball vs Avalanche vs Current with all metrics
- **What-If section (Pro):**
  - "What if I add $X/mo extra?" → slider with live recalculation
  - "What if I make a $X lump sum payment?" → input with live recalculation
  - Shows: New debt-free date, interest saved, time saved
- **Switch strategy button** — Confirm switch with impact preview

### Screen 9: Debt Detail (`/debts/[id]`)
- **Individual debt view** with:
  - Balance progress bar (started at $X, now at $X)
  - Payment history (list of logged payments)
  - Interest paid so far
  - Estimated payoff date for this specific debt
  - Amortization schedule (Pro — table showing month-by-month principal vs interest)

---

## Flow 4: Profile & Settings

### Screen 10: Profile (`/profile`)
- **Badge showcase** — All earned badges displayed in a grid
- **Journey stats:** Total paid, days on journey, debts conquered, interest saved
- **Shareable profile card** — "My DebtFree Journey" with stats (for social sharing)

### Screen 11: Settings (`/settings`)
- **Account:** Email, password change, Google link/unlink
- **Subscription:** Current plan, upgrade to Pro, manage billing (Stripe portal)
- **Notifications:** Email reminders on/off, reminder timing
- **Data:** Export data (JSON/CSV), Delete account
- **Theme:** Light/Dark mode toggle
- **Cookie preferences:** Manage consent settings
- **Privacy policy** link

---

## Flow 5: Upgrade to Pro

### Screen 12: Pricing Page (`/pricing`)
- **3-column layout:** Free / Pro Monthly / Pro Lifetime
- **Feature comparison table** with checkmarks
- **Lifetime prominently highlighted:** "Most Popular — Pay Once, Use Forever"
- **CTA per plan:** "Current Plan" (free) / "Upgrade — $2.99/mo" / "Get Lifetime — $29.99"

### Screen 13: Checkout (Stripe)
- **Stripe Checkout** — redirect to Stripe-hosted payment page
- **After payment:** Redirect to dashboard with "Welcome to Pro!" celebration
- **Pro badge** appears on profile

---

## Flow 6: Community (Should Have — Sprint 2)

### Screen 14: Community Feed (`/community`)
- **Feed of anonymous milestones** — Other users' achievements
- **Reactions:** Heart/celebrate button on each milestone
- **Aggregate stat:** "Together, DebtFree users have paid off $X in debt"
- **Your milestones** — Highlighted in the feed with "You" badge

---

## Navigation Structure

```
Landing (/) ─── Sign Up (/signup) ─── Onboarding (/onboarding)
                Login (/login)              │
                                            ▼
                              Dashboard (/dashboard)  ← Primary
                              ├── Log Payment (modal)
                              ├── Milestone Celebration (overlay)
                              │
                              Strategy (/strategy)
                              ├── What-If Scenarios (Pro)
                              │
                              Debts (/debts)
                              ├── Debt Detail (/debts/[id])
                              │
                              Profile (/profile)
                              ├── Badge Collection
                              │
                              Community (/community) [Sprint 2]
                              │
                              Settings (/settings)
                              ├── Subscription Management
                              ├── Data Export / Delete Account
                              │
                              Pricing (/pricing)
                              │
                              Privacy Policy (/privacy)
```

---

## Key UX Principles

1. **3-minute onboarding** — From landing to seeing debt-free date in under 3 minutes
2. **One primary CTA per screen** — Never overwhelm. Dashboard = "Log Payment." Strategy = "Choose Strategy."
3. **Celebrate everything** — Every payment matters. Show the mountain move. Show stats improve. Make it feel good.
4. **No jargon** — Never say "amortization" to a user. Say "payment schedule." Never say "APR" without context. Show interest in dollars, not percentages.
5. **Mobile-first** — 70%+ of users will be on phones. Every screen must be excellent on a 375px viewport.
6. **Progressive disclosure** — Free tier shows the basics. Pro features are visible but gently gated ("Unlock with Pro").
7. **Share-worthy design** — Every milestone card, every progress screenshot should look beautiful enough to post on TikTok/Instagram.
