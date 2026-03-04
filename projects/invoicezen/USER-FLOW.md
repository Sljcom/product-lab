# User Flow: InvoiceZen

> Step-by-step user journeys from discovery to core value delivery

**Date:** 2026-02-18
**Phase:** 4 — Design & Feature Planning

---

## Screen Inventory

| # | Screen | Route | Description |
|---|--------|-------|-------------|
| 1 | Landing Page | `/` | Public marketing page — pitch, features, pricing, CTA |
| 2 | Sign Up | `/signup` | Email/password or magic link registration |
| 3 | Log In | `/login` | Email/password or magic link login |
| 4 | Onboarding | `/onboarding` | Business profile setup (first time only) |
| 5 | Dashboard | `/dashboard` | Revenue overview, invoice status counts, quick actions |
| 6 | Create Invoice | `/invoices/new` | Invoice creation form |
| 7 | Invoice Preview | `/invoices/[id]/preview` | Full invoice preview before sending |
| 8 | Invoice List | `/invoices` | All invoices with filters and search |
| 9 | Invoice Detail | `/invoices/[id]` | Single invoice view with actions (send, mark paid, duplicate, void) |
| 10 | Clients | `/clients` | Client list with search |
| 11 | Client Detail | `/clients/[id]` | Client profile with their invoice history |
| 12 | Settings | `/settings` | Business profile, invoice defaults, tax settings, account |
| 13 | Pricing / Upgrade | `/pricing` | Plan comparison, upgrade to Pro |
| 14 | Privacy Policy | `/privacy` | GDPR-compliant privacy policy |
| 15 | Public Invoice | `/i/[token]` | Public view of invoice for the recipient (no auth required) |

---

## Primary Flow: New User → First Invoice (60-Second Promise)

**Goal:** A new user signs up and creates their first professional invoice in under 60 seconds.

```
Landing Page → Sign Up → Onboarding → Create Invoice → Preview → Send
     /           /signup    /onboarding   /invoices/new   preview     ✉️
```

### Step-by-Step

1. **Landing Page** (`/`)
   - User sees headline: "Create a professional invoice in 60 seconds"
   - CTA button: "Start Free — No Credit Card"
   - Below: 3 feature highlights, pricing table (Free vs Pro), footer

2. **Sign Up** (`/signup`)
   - Form: Email + Password (or "Send Magic Link" toggle)
   - "Already have an account? Log in"
   - Google OAuth option (optional, post-MVP)
   - Submit → email verification (or magic link click) → redirect to onboarding

3. **Onboarding** (`/onboarding`) — First time only, ~30 seconds
   - Step 1: Business name (required) + Logo (optional, drag-drop or file picker)
   - Step 2: Business address + email + phone (pre-filled from signup email)
   - Step 3: Default currency + tax rate (optional, can skip)
   - "Save & Create My First Invoice" CTA
   - No step indicators or progress bars — it's fast enough that it doesn't matter

4. **Create Invoice** (`/invoices/new`) — ~30 seconds
   - **Client section:** Type client name → if new, minimal inline form (name, email). If saved, auto-complete.
   - **Line items:** Description + Quantity + Rate. "Add line item" button. Auto-calculate line total and invoice total.
   - **Details:** Invoice number (auto-generated), issue date (today), due date (30 days default, configurable), tax toggle
   - **Notes:** Optional text field for payment instructions, terms, or personal note
   - **Template:** Select from 2-3 templates (thumbnail previews)
   - Live preview panel on right (desktop) or "Preview" button (mobile)

5. **Invoice Preview** (`/invoices/[id]/preview`)
   - Full-size preview of the invoice as it will appear to the client
   - Actions: "Send via Email", "Download PDF", "Edit", "Save as Draft"
   - Send dialog: recipient email (pre-filled from client), optional message

6. **Send Confirmation**
   - "Invoice #INV-001 sent to sarah@client.com"
   - "View Invoice" | "Create Another" | "Go to Dashboard"

**Time estimate:** Registration (15s) + Onboarding (30s) + Create invoice (30s) + Send (10s) = **~85 seconds** first time. Under 60 seconds for subsequent invoices with saved clients.

---

## Secondary Flow: Returning User → Create Invoice

**Goal:** A returning user creates and sends an invoice quickly.

```
Log In → Dashboard → Create Invoice → Preview → Send
/login    /dashboard   /invoices/new   preview     ✉️
```

1. **Log In** (`/login`) — Email/password or magic link (5s if remembered)
2. **Dashboard** (`/dashboard`) — Quick glance at stats. Click "New Invoice" button (prominent, top-right or center CTA)
3. **Create Invoice** — Select saved client (auto-complete), add line items, confirm details (20-30s)
4. **Preview & Send** — Preview, send via email (10s)

**Time estimate:** ~30-45 seconds from login to sent.

---

## Secondary Flow: Track Payments

**Goal:** User checks who's paid and who hasn't. Marks invoices as paid.

```
Dashboard → Invoice List → Invoice Detail → Mark Paid
/dashboard   /invoices      /invoices/[id]    ✓
```

1. **Dashboard** — Shows outstanding amount, overdue count. Click "Overdue (3)" or "Outstanding ($2,450)"
2. **Invoice List** — Filtered to show overdue or outstanding. Color-coded status badges (green=paid, yellow=sent, red=overdue, gray=draft)
3. **Invoice Detail** — Full invoice view. Prominent "Mark as Paid" button. Record payment date.
4. **Confirmation** — Status updates to "Paid" with green badge. Dashboard recalculates.

---

## Secondary Flow: Manage Clients

**Goal:** User views a client's invoice history, edits their details, or adds a new client.

```
Clients → Client Detail → Invoice History
/clients   /clients/[id]    (embedded)
```

1. **Clients** (`/clients`) — Searchable list of all clients. Shows name, email, total invoiced, outstanding balance.
2. **Client Detail** (`/clients/[id]`) — Client profile (name, email, address, phone). Below: all invoices for this client, sorted by date. Quick stats: total invoiced, total paid, total outstanding.
3. **Actions:** Edit client info, create new invoice (pre-populated with this client), archive client.

---

## Secondary Flow: Revenue Dashboard

**Goal:** User checks how their business is doing financially.

```
Dashboard
/dashboard
```

1. **Revenue Dashboard** — Single screen with:
   - **Top row:** Total revenue (this month), Total revenue (this year), Outstanding amount, Overdue amount
   - **Chart:** Monthly revenue bar chart (last 12 months)
   - **Invoice status:** Donut chart or status pills showing counts (Draft, Sent, Viewed, Paid, Overdue)
   - **Recent invoices:** Last 5 invoices with status badges
   - **Quick actions:** "New Invoice", "View All Invoices", "View Clients"

---

## Public Flow: Client Views Invoice

**Goal:** Invoice recipient views and downloads the invoice without needing an account.

```
Email link → Public Invoice View
              /i/[token]
```

1. **Email received** — Professional email with invoice summary (amount, due date, from business name). "View Invoice" button.
2. **Public Invoice** (`/i/[token]`) — Full invoice rendered in the browser. No InvoiceZen signup required. Actions: "Download PDF", "Print". Footer shows payment instructions from the invoice notes.
3. **If InvoiceZen badge is on (Free tier):** Small "Created with InvoiceZen — Create your own invoices for free" link in footer. This is the viral loop.

---

## Error States & Edge Cases

| Scenario | Handling |
|----------|----------|
| User hits 5 invoice/month limit (Free) | Show upgrade prompt with comparison. "You've used 5 of 5 free invoices this month. Upgrade to Pro for unlimited invoicing at $3.99/mo." |
| Email delivery fails | Show error toast: "Invoice email could not be sent. Download the PDF and send it manually." Retry button. |
| No clients saved yet | Empty state on Clients page: "Add your first client" CTA. Inline client creation also available in invoice form. |
| No invoices yet | Dashboard shows welcome message: "Create your first invoice in 60 seconds" with prominent CTA. |
| Invoice already paid, user tries to mark paid again | Disable button, show "Already marked as paid on [date]" |
| Overdue invoice | Auto-update status from "Sent" to "Overdue" when due date passes. Red badge. Show on dashboard. |
