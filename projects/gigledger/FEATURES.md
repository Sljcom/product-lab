# Feature List: GigLedger

> Phase 4 — MVP Scope Definition (MoSCoW Method)

---

## Must Have (Core MVP)

### Income Tracking
- **M1: Multi-source income entry** — Add income manually with: date, amount, source (platform name), optional note. Sources can be anything the user names (DoorDash, Upwork, "Clients", "Etsy", etc.)
- **M2: Income source management** — Create, rename, and archive income sources. Dashboard shows active sources with monthly totals.
- **M3: Monthly income summary** — Total gross income across all sources per month, with breakdown by source. Chart showing month-over-month trend.

### Tax Estimates
- **M4: Real-time quarterly tax estimate (Owe-O-Meter)** — Based on entered income + estimated deductions, calculate: Self-Employment tax (15.3% on net SE income) + estimated federal income tax owed (using standard deduction, single/MFJ filing status). Show as running year-to-date total and per-quarter breakdown.
- **M5: Tax profile setup** — User provides: filing status (single/MFJ/HOH), W-2 income estimate (if any, for withholding offset), state (for state-level notes/disclaimer). No complex tax filing — just enough for SE tax estimation.
- **M6: Quarterly payment reminders** — Push notifications and email reminders 14 days, 7 days, and 1 day before each IRS quarterly deadline (April 15, June 15, Sept 15, Jan 15).

### Expense Tracking
- **M7: Expense entry** — Date, amount, category (from preset gig-worker categories), optional note, optional photo of receipt. Pre-set categories: Vehicle/Fuel, Phone/Data, Supplies, Equipment, Platform Fees, Home Office, Other.
- **M8: Expense summary** — Monthly expense totals by category. Running year-to-date totals.
- **M9: Net income calculation** — Gross income minus expenses = estimated net income (Schedule C net).

### Mileage Log
- **M10: Manual mileage entry** — Date, miles driven, purpose (auto-populated with "Business - Delivery" or user-named). IRS standard rate automatically applied to calculate deduction.
- **M11: Mileage deduction summary** — Running total of miles logged + dollar deduction value for the year.

### Export & Reports
- **M12: Annual income/expense report (PDF + CSV)** — One-tap export of: all income by source, all expenses by category, mileage total, estimated tax liability. Formatted for Schedule C reference. Titled "GigLedger Annual Report — [Year]".
- **M13: Quarterly summary export** — Export a single quarter's income/expense/tax estimate for quarterly review.

### Auth & Accounts
- **M14: Email/password authentication** — Sign up, log in, reset password. Supabase Auth.
- **M15: Account settings** — Email, password change, filing status update.
- **M16: Data export (GDPR)** — Full account data export as JSON.
- **M17: Account deletion (GDPR)** — Hard delete all user data with confirmation.

### Privacy & GDPR
- **M18: Cookie consent banner** — Accept/Reject equally visible. Analytics only after consent.
- **M19: Privacy policy page** — Clear, simple description of what's collected and why.

### Landing Page
- **M20: Marketing landing page** — Hero, value prop, features, pricing, FAQ, CTA. SEO-optimized.

---

## Should Have (Post-Launch Priority)

- **S1: Auto-mileage tracking** — Background GPS trip detection while driving. Start/stop via widget. (iOS/PWA limitation makes this tricky — defer to v2)
- **S2: Receipt photo storage** — Attach photos to expense entries. Store in Supabase Storage.
- **S3: Tax payment history** — Log quarterly payments made to IRS. Track what's been paid vs. remaining.
- **S4: State income tax estimates** — State-level SE tax and income tax estimates (varies by state — complex but high value).
- **S5: Multiple profiles** — Support couples/households with multiple gig income earners.

---

## Could Have (v2 Roadmap)

- **C1: Bank account linking (Plaid)** — Automatically import transactions from linked accounts, categorize as income or expense.
- **C2: Platform API integrations** — Connect DoorDash, Uber, Etsy APIs to auto-import income. (Requires OAuth integrations — significant development lift)
- **C3: Tax professional directory** — Browse GigLedger-verified CPAs who specialize in gig worker taxes. Referral model.
- **C4: Mileage via Google Maps** — Auto-calculate mileage from start/end addresses rather than manual miles entry.
- **C5: Multi-year historical view** — Year-over-year income trends and tax comparison.
- **C6: iOS/Android native app** — Native app with background GPS for auto-mileage. Web first, native later.

---

## Won't Have (Explicitly Out of Scope for MVP)

- **W1: Invoice generation** — Not in scope. FeedVault/InvoiceZen handle invoicing. GigLedger is income tracking only.
- **W2: Payroll / W-2 income tracking** — GigLedger tracks self-employment / gig income only. W-2 income is entered as a single annual estimate for withholding offset.
- **W3: Actual tax filing** — GigLedger is a tracker and estimator, not a tax filing tool. Partners with TurboTax/TaxAct via affiliate links.
- **W4: Bank account syncing at launch** — Requires Plaid ($0.30/user/mo), significant complexity. Manual entry is the MVP.
- **W5: Business entity support (LLC, S-Corp)** — GigLedger targets sole proprietors and single-member LLCs using Schedule C. Complex entity structures are out of scope.
- **W6: International markets** — US tax system only. International tax rules are too varied for MVP.

---

## GDPR & Privacy Checklist

- [x] No unnecessary data collection — only income/expense entries, tax profile, auth
- [x] Clear privacy policy page planned (/privacy)
- [x] Cookie consent banner planned (Accept + Reject equally visible)
- [x] Analytics deferred until consent given
- [x] localStorage: functional only (theme, preferences) — no tracking storage
- [x] Delete account & data export (M16, M17)
- [x] Input validation and sanitization planned (Zod)
- [x] Auth via Supabase Auth (established library)
- [x] Rate limiting on all public endpoints
- [x] HTTPS enforced (Vercel)
- [x] No secrets in client code
- [x] CORS configured correctly
- [x] SQL injection / XSS / CSRF protections via Supabase + Next.js

---

## MVP Complexity Assessment

**Must Have count:** 20 features
**Estimated dev sessions:** 4-6 sessions
**Technical complexity:** Medium — CRUD app with tax calculation logic and chart visualization
**Risk items:**
- Tax calculation accuracy (SE tax formula is well-documented — low risk)
- PDF export (use a library like jsPDF or Puppeteer-pdf — manageable)
- Push notifications (web push API — somewhat complex but standard)
