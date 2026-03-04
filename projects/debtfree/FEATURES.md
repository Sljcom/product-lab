# DebtFree — Feature Specification (MoSCoW)

---

## Must Have (MVP Core — Launch-Blocking)

### 1. Debt Management
- **Add/edit/delete debts** — Name, type (credit card, student loan, car loan, medical, personal, mortgage, other), balance, APR, minimum payment, due date
- **Debt categories** — 7 categories with distinct icons/colors
- **Multiple debts** — Free tier: 3 debts. Pro: unlimited
- **Manual balance updates** — Log payments and balance changes manually (no bank connection)
- **Payment logging** — Record each payment with amount, date, notes

### 2. Strategy Engine (Client-Side)
- **Snowball method** — Pay minimums on all, throw extra at smallest balance first
- **Avalanche method** — Pay minimums on all, throw extra at highest interest rate first
- **Custom priority** — User picks the order manually
- **Strategy comparison view** — Side-by-side: snowball vs avalanche showing total interest paid, months to payoff, and monthly payment schedule
- **Extra payment calculator** — "What if I add $X/mo extra?" — recalculates payoff timeline and interest savings
- **Debt-free date** — Clear countdown: "You'll be debt-free on [DATE]" with days remaining
- **Interest savings** — "You'll save $X in interest with this strategy vs. minimum payments"

### 3. Progress Visualization
- **Mountain progress view** — Primary visualization: a mountain where the peak is $0 debt. User climbs the mountain as they pay off debt. Smooth animations on each payment.
- **Progress bar per debt** — Percentage paid off with dollar amounts
- **Overall progress dashboard** — Total debt remaining, total paid, percentage complete, debt-free countdown
- **Before/after stats** — "When you started: $57K. Now: $42K. You've paid $15K!"

### 4. Milestone & Celebration System
- **Milestone triggers** — First payment logged, 10% paid off, 25%, 50%, 75%, each individual debt paid off, all debt paid off
- **Celebration animation** — Confetti burst + badge award on milestone hit
- **Badge collection** — Earned badges displayed on profile (First Step, Halfway Hero, Debt Destroyer, etc.)
- **Shareable milestone cards** — Beautiful, branded cards with progress stats designed for social media sharing (PNG/image format)

### 5. User Accounts & Auth
- **Email/password sign-up** — Simple, no complex requirements
- **Google OAuth** — One-click sign-up
- **Session management** — Stay logged in on device
- **Profile** — Name (optional), avatar selection, debt-free goal date
- **Data encryption** — All debt data encrypted at rest in Supabase

### 6. Landing Page & Marketing
- **Landing page** — Hero section, value proposition, social proof, pricing, CTA to sign up
- **Pricing page** — Free vs Pro comparison, lifetime option prominently displayed
- **Privacy policy page** — Clear, simple, GDPR-compliant
- **Cookie consent** — Accept/Reject equally visible, no dark patterns
- **SEO-optimized** — Meta tags, Open Graph, structured data for search

### 7. Subscription & Payment
- **Stripe integration** — Monthly ($2.99), annual ($24.99), lifetime ($29.99)
- **Free trial** — No trial needed (free tier is the trial)
- **Upgrade/downgrade flow** — Seamless in-app upgrade from free to Pro
- **Payment receipts** — Email receipt on purchase
- **Cancel subscription** — Self-service cancellation, no tricks

### 8. Responsive Design
- **Mobile-first** — Primary usage is on phone
- **Desktop layout** — Wider dashboard layout for desktop users
- **PWA-ready** — Installable on home screen, offline-capable for viewing (not syncing)
- **Touch-friendly** — Large tap targets, swipe gestures where appropriate

### 9. Privacy & Compliance
- **GDPR compliance** — Cookie consent, data export, account deletion
- **Data export** — Export all debt data as JSON/CSV
- **Delete account** — Full data deletion with confirmation
- **No tracking without consent** — Analytics deferred until cookie consent given
- **No bank connections** — Privacy by design

---

## Should Have (Important, Not Launch-Blocking — Sprint 2)

### 10. What-If Scenarios (Pro)
- **Lump sum payment** — "What if I throw my $2K tax refund at my debt?"
- **Income change** — "What if I increase my monthly payment by $200?"
- **New debt added** — "What happens to my timeline if I take a $5K personal loan?"
- **Side-by-side comparison** — Current plan vs modified plan

### 11. Payment Reminders
- **Due date reminders** — Push notification / email X days before each debt's due date
- **Customizable timing** — 1 day, 3 days, 1 week before
- **Payment streak** — Track consecutive on-time payments

### 12. Community Feed (Pro)
- **Anonymous journey sharing** — Share milestones to community feed (no real name required)
- **Reactions** — Heart/celebrate reactions on others' milestones
- **Journey stats** — See aggregate: "DebtFree users have paid off $X million in debt together"
- **No commenting initially** — Reactions only to keep it positive (reduces moderation burden)

### 13. Amortization Tables
- **Full payment schedule** — Month-by-month breakdown of principal vs interest for each debt
- **Total interest by debt** — Lifetime interest cost for each debt
- **PDF/CSV export** — Export payment schedule for records

### 14. Dark Mode
- **System preference detection** — Auto-switch based on OS setting
- **Manual toggle** — Override system preference
- **All visualizations support both themes**

---

## Could Have (Nice to Have — Post-Launch)

### 15. Debt-Free Timer Widget
- **Home screen widget** (if native app wrapping) — Shows days until debt-free
- **Browser extension** — New tab page showing countdown

### 16. AI Coaching Prompts
- **Weekly insights** — Rule-based (not LLM): "You're ahead of schedule by 2 weeks!" or "Adding $30/mo would save you $500 in interest"
- **Strategy recommendations** — Based on user's actual numbers, suggest optimal approach

### 17. Family/Household Sharing
- **Shared dashboard** — Partner/spouse can view and update the same debt list
- **Combined debt view** — See total household debt and combined payoff strategy

### 18. Post-Payoff Mode
- **Emergency fund tracker** — After debt-free, track building an emergency fund
- **Net worth tracker** — Simple net worth calculation (assets - debts)
- **Victory lap** — Special "Debt-Free!" celebration and shareable graphic

### 19. Integration / Import
- **CSV import** — Import debts from a spreadsheet
- **Loan servicer statement import** — Parse common loan statement PDFs (stretch goal)

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Bank connections** — No Plaid, no open banking, no auto-sync. Privacy-first, manual entry only.
- **Full budgeting** — Not a budget app. No expense categories, income tracking, or budget goals.
- **Investment tracking** — Not a wealth management tool.
- **Credit score monitoring** — No credit bureau integrations.
- **Bill negotiation** — Not a bill reduction service.
- **Debt consolidation/refinancing** — No lending products. (Affiliate links to partners are post-MVP secondary revenue.)
- **Tax features** — No tax deduction calculations or filing help.
- **Multi-currency** — USD only for MVP. International support later.
- **Native mobile apps** — PWA first. Native iOS/Android wrapping is post-validation.
- **Automated payments** — We never touch the user's money. They make payments through their bank/servicer.
- **Social login beyond Google** — Email + Google covers 95% of users.

---

## Feature Count Summary

| Priority | Count | Status |
|----------|-------|--------|
| Must Have | 9 feature groups (~35 individual features) | MVP Launch |
| Should Have | 5 feature groups | Sprint 2 (weeks 2-4 post-launch) |
| Could Have | 5 feature groups | Post-Launch backlog |
| Won't Have | 11 items | Explicitly excluded |
