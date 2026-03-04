# User Flow: GigLedger

> Phase 4 — Critical User Journey: Landing → Core Value

---

## New User Journey (First-Time Visitor)

### Step 1: Landing Page (/)
- **What they see:** Hero with headline "Finally know what you owe — before tax time surprises you." Subheadline highlights multi-source income, quarterly estimates, mobile-first. CTA: "Start Free — No credit card".
- **Key trust signals:** "No bank account required", "Your data stays yours", pricing shown clearly (Free + $5/mo Pro).
- **Action:** Clicks "Start Free"

### Step 2: Sign Up (/signup)
- **What they see:** Simple form — email + password. Option to "Continue with Google" (OAuth via Supabase).
- **No lengthy onboarding here** — just get them to the dashboard quickly.
- **Action:** Submits form → email verification → redirected to onboarding.

### Step 3: Tax Profile Setup (/onboarding/tax-profile)
- **What they see:** 3 simple questions:
  1. "What's your filing status?" (Single / Married Filing Jointly / Head of Household)
  2. "Do you also have a regular job with a W-2?" (Yes → "Enter your estimated annual W-2 income" / No)
  3. "What state do you live in?" (dropdown — used for disclaimer about state taxes)
- **Microcopy:** "This helps us estimate your quarterly taxes. You can update this anytime."
- **Action:** Submits → redirect to dashboard.

### Step 4: Dashboard First Visit (/dashboard)
- **What they see:** Empty state with an illustration (person looking at an empty ledger, friendly) and the text: "Add your first income source to see what you owe." 
- **Prominent CTA:** "+ Add Income Source" button.
- **Owe-O-Meter widget visible but empty:** Shows "Add income to calculate" with a progress ring at 0%.
- **Action:** Clicks "+ Add Income Source"

---

## Core Loop: Adding Income

### Step 5: Add Income Source (/income/sources/new)
- **Modal or inline form:**
  - "Name your income source" — text input (placeholder: "DoorDash", "Upwork clients", "Etsy shop")
  - "What type?" — selector: Rideshare / Delivery / Freelance Clients / Marketplace / Other
- **Action:** Saves → returns to dashboard with source card appearing.

### Step 6: Log Income Entry
- **What they see:** After adding a source, a "+ Log Income" button appears on the source card.
- **Income entry form:**
  - Date (defaults to today)
  - Amount ($ numeric input, large and prominent)
  - Optional note
- **Action:** Submits → dashboard updates immediately.

### Step 7: Aha Moment — Owe-O-Meter Updates
- **What they see:** The Owe-O-Meter immediately updates to show:
  - Estimated SE Tax (15.3% on net): **$XXX**
  - Estimated Federal Income Tax: **$XXX** (offset by W-2 withholding if entered)
  - **Total estimated quarterly payment: $XXX**
  - Next deadline date highlighted
- **Emotional reaction:** "Oh — so I need to set aside $X. Now I know."
- **Next prompt:** "Want us to remind you 2 weeks before your next payment? [Enable Reminders]"

---

## Repeat User Journey (Weekly Use)

### Step 8: Weekly Income Logging
- **Home dashboard:** Shows current month's income total per source, Owe-O-Meter running total, days until next quarterly deadline.
- **Quick action:** Floating "+ Log" button for fast income/expense entry.
- **Action:** Log this week's DoorDash payout, log mileage, done in under 2 minutes.

### Step 9: Expense Logging
- **Access:** Bottom nav → "Expenses" tab or "+ Log Expense" from dashboard.
- **Expense form:**
  - Category (chips: Vehicle, Phone, Supplies, Equipment, Platform Fee, Home Office, Other)
  - Amount
  - Date
  - Optional: Note, Photo
- **Running total updates** on expenses page and in net income calculation.

### Step 10: Mileage Logging
- **Access:** Bottom nav → "Mileage" tab or from dashboard.
- **Mileage form:**
  - Miles driven (number input)
  - Date
  - Purpose (dropdown: "Business - Delivery", "Business - Client", custom)
- **Auto-calculated:** Shows deduction value (miles × $0.67 IRS rate 2024 — updated annually).

---

## Quarterly Tax Flow

### Step 11: Quarterly Deadline Notification
- **14 days before deadline:** Push notification + email: "Q2 payment due June 15. Based on your income, you owe approximately $XXX."
- **7 days before:** Second reminder with more urgency: "7 days until your Q2 estimated tax payment is due."
- **1 day before:** Final reminder.

### Step 12: Quarterly Review Page (/tax/quarterly)
- **What they see:** Breakdown of the quarter:
  - Gross income by source
  - Deductions (mileage, expenses)
  - Net income
  - SE Tax calculation
  - Federal income tax estimate
  - **Recommended payment amount**
  - Link to IRS Direct Pay (external)
- **Export option:** "Export Q2 Summary" → PDF download.

---

## Upgrade Flow (Free → Pro)

### Step 13: Paywall Encounter
- **Trigger:** User tries to add a 4th income source (free limit: 3) or accesses "Quarterly Tax Estimate" (Pro-only: shown grayed out in free tier with lock icon).
- **Paywall modal:**
  - "Unlock GigLedger Pro for $5/mo"
  - Shows what they get: unlimited sources, quarterly estimates, reminders, Schedule C export, mileage tracking
  - Monthly plan / Annual plan toggle ($5/mo vs $3.75/mo billed annually = $45/yr)
  - CTA: "Upgrade to Pro" → Stripe Checkout
- **Action:** Completes Stripe checkout → Pro features unlocked, confirmation screen.

---

## Year-End Flow

### Step 14: Year-End Export (/tax/year-end)
- **Access:** Banner appears in dashboard in January: "Your 2025 Schedule C summary is ready."
- **What they see:**
  - Full year income by source
  - Full year expenses by category
  - Total mileage + deduction value
  - Net profit/loss
  - Estimated total SE tax
- **Export:** "Download 2025 Tax Summary (PDF)" + "Download CSV"
- **Microcopy:** "Share this with your tax preparer or use it in TurboTax/TaxAct."

---

## Settings & Account

### Settings (/settings)
- Account: Email, password change
- Tax Profile: Update filing status, W-2 income estimate, state
- Notifications: Toggle quarterly reminders, email preferences
- Plan: Current plan, upgrade/downgrade, billing portal (Stripe Customer Portal)
- Data: Export all data (JSON), Delete account (with confirmation modal)

---

## Screens Summary

| Screen | Purpose |
|--------|---------|
| / | Marketing landing page |
| /signup, /login, /reset-password | Auth |
| /onboarding/tax-profile | First-time tax profile setup |
| /dashboard | Home — Owe-O-Meter, income summary, quick actions |
| /income | Income list by source + all entries |
| /income/sources/new | Add new income source |
| /expenses | Expense entries + category totals |
| /mileage | Mileage log + deduction total |
| /tax/quarterly | Quarterly breakdown + recommended payment |
| /tax/year-end | Annual summary + Schedule C export |
| /upgrade | Pro upgrade with Stripe |
| /settings | Account, notifications, plan, data |
| /privacy | Privacy policy |
| /terms | Terms of service |
