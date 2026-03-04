# User Flow: CashPulse

## Critical User Journey: First-Time User to Regular User

### Screen 1: Landing Page
- Hero section: "See where your money goes" with animated thermometer illustration
- Feature highlights: Visual budgets, Privacy-first, Quick entry, No bank linking
- Single CTA: "Start Tracking — No Account Needed"
- Secondary CTA: "How it works" scrolls to feature grid
- No signup wall — user goes directly into the app

### Screen 2: Onboarding (First-Time Only)
- 3-step onboarding wizard (skippable):
  1. **Choose your currency** — USD (default), EUR, GBP, etc.
  2. **Pick 3 starter categories** — From a grid of common categories with icons. Pre-selected: Food, Transport, Entertainment. User can swap.
  3. **Set your first budget** — Set monthly spending limit for each chosen category. Helper text: "Don't overthink it — you can change this anytime."
- "Get Started" button takes user to the Dashboard

### Screen 3: Dashboard (Home)
- **Top bar:** Current month, total spent, total remaining
- **Budget thermometers:** Grid of category progress bars (the hero visualization)
  - Each thermometer shows: category icon, name, spent/budget, fill level with color
  - Tap a thermometer → goes to Category Detail screen
- **Quick Stats section:**
  - Spending donut chart (this month by category)
  - Daily spending bar chart (last 7 days)
  - vs. Last Month: "+12% more on food" type insights
- **FAB (Floating Action Button):** "+" button in bottom-right to add transaction
- **Bottom navigation:** Dashboard | Transactions | Add (+) | Insights | Settings

### Screen 4: Add Transaction (Modal/Sheet)
- **Amount input:** Large numpad-style input (mobile-optimized)
- **Category selector:** Grid of category icons (tap to select)
- **Description:** Optional text field (e.g., "Coffee at Blue Bottle")
- **Date:** Defaults to today, tap to change
- **Type toggle:** Expense (default) / Income
- **Save button:** Adds transaction, shows brief confirmation toast, returns to dashboard
- **"Add Another" link:** Clears form for next entry
- Total time: 5-10 seconds per transaction

### Screen 5: Transaction History
- **Scrollable list:** Most recent first
- **Each row:** Category icon, description, amount (red for expenses, green for income), date
- **Filter bar:** Category dropdown, date range picker, search field
- **Tap a transaction:** Opens edit modal (can change amount, category, description, date)
- **Swipe left:** Delete with confirmation
- **Pull to refresh:** Not needed (local data) but included for UX familiarity

### Screen 6: Category Detail
- **Header:** Category icon, name, budget thermometer (large)
- **Spending chart:** This month's daily spending in this category
- **Transaction list:** Only transactions in this category
- **Edit budget:** Change the monthly limit
- **Trend:** Month-over-month comparison (Pro)

### Screen 7: Insights (Pro feature — teaser in free)
- **Free tier:** Shows "Unlock Insights with Pro" with preview of what they'd see
- **Pro tier:**
  - Spending trends per category (sparklines over 6 months)
  - Month-over-month comparison dashboard
  - Top spending categories ranked by growth rate
  - Unusual spending alerts
  - Sankey flow diagram (future)

### Screen 8: Settings
- **Profile:** Currency, budget period (monthly/weekly)
- **Categories:** Manage categories (add, edit, delete, reorder)
- **Data:** Export (CSV/JSON), Import (CSV), Clear all data
- **Appearance:** Dark mode toggle
- **Privacy:** Privacy policy link, cookie preferences
- **Account:** Pro upgrade CTA, manage subscription (if Pro)
- **About:** Version, credits

### Screen 9: Privacy Policy
- Full GDPR-compliant privacy policy
- What we collect (nothing in free tier, encrypted sync data in Pro)
- How data is stored (local IndexedDB, optional encrypted Supabase)
- User rights (export, delete, revoke consent)

### Screen 10: 404 / Not Found
- Custom illustration (empty wallet or piggy bank)
- "This page doesn't exist" with link back to dashboard

---

## Key Flows

### Adding a Transaction (Primary Flow)
```
Dashboard → Tap "+" FAB → Amount → Category → (Optional: description, date) → Save → Dashboard (updated thermometer)
```
**Target time: 5-10 seconds**

### Checking Budget Status (Primary Flow)
```
Dashboard → See all thermometers at a glance → Tap one → Category detail with spending breakdown
```
**Target time: 2 seconds to status awareness**

### First "Aha Moment"
```
After ~5-7 days of daily entry → Dashboard thermometer shows Food at 70% on day 7 → "I'm already at 70% and it's only the first week"
```
**This is the viral moment — users share screenshots of this realization**

### Exporting Data
```
Settings → Data → Export → Choose CSV or JSON → Download file
```

### Upgrading to Pro
```
Dashboard → See "Unlock Insights" teaser → Tap → Pro features preview → Subscribe → Stripe checkout → Confirmation
```
