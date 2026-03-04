# Feature Plan: InvoiceZen

> MoSCoW feature prioritization for the dead-simple invoice generator MVP

**Date:** 2026-02-18
**Phase:** 4 — Design & Feature Planning

---

## Must Have (MVP Launch — Core Value)

These features deliver the "create an invoice in 60 seconds" promise. All required for launch.

1. **User Authentication** — Email/password signup and login with Supabase Auth. Magic link option for passwordless login. Session management.

2. **Business Profile Setup** — Business name, logo upload, address, email, phone, tax ID (optional). Saved once, auto-populated on every invoice.

3. **Client Management** — Create, edit, delete client profiles (name, email, address, phone). Saved for reuse across invoices. Quick-search clients when creating invoices.

4. **Invoice Creation** — The core feature. Add client (from saved or new), add line items (description, quantity, rate), set due date, add notes/terms. Auto-calculate totals. Auto-generate sequential invoice numbers.

5. **Invoice Templates** — 2-3 clean, professional templates. Apply business logo and brand color. Preview before sending.

6. **PDF Generation** — Generate downloadable PDF of the invoice. Clean, professional layout matching the chosen template.

7. **Invoice Sending** — Send invoice via email directly from InvoiceZen (transactional email). Include PDF attachment and web link to view online.

8. **Payment Status Tracking** — Mark invoices as Draft, Sent, Viewed, Paid, or Overdue. Manual status updates. Dashboard shows counts by status.

9. **Revenue Dashboard** — At-a-glance view: total revenue this month/year, outstanding amount, overdue amount, number of invoices by status. Simple bar chart of monthly revenue.

10. **Invoice History** — List all invoices with filters (status, client, date range). Search invoices. View, duplicate, or void past invoices.

11. **Tax Calculation** — Optional tax rate applied to invoice totals. Configurable per invoice or as a default.

12. **Responsive Design** — Fully functional on mobile, tablet, and desktop. Mobile-first approach — Marcus needs to invoice from his phone in the client's driveway.

13. **Privacy Policy Page** — GDPR-compliant privacy policy accessible from every page.

14. **Cookie Consent Banner** — Accept/Reject equally visible. Analytics only after consent.

---

## Should Have (Important — Add in First Update)

These enhance the experience but aren't launch-blocking.

1. **Automated Payment Reminders** (Pro) — Automatic email reminders for overdue invoices. Configurable schedule (e.g., 3 days, 7 days, 14 days after due date). Gentle, professional reminder templates.

2. **Recurring Invoices** (Pro) — Set up invoices that auto-generate on a schedule (weekly, monthly, quarterly). Essential for Priya's retainer clients.

3. **CSV/PDF Bulk Export** (Pro) — Export invoice data as CSV for tax prep. Bulk download PDFs for record-keeping.

4. **Remove InvoiceZen Badge** (Pro) — Free invoices include a small "Created with InvoiceZen" footer. Pro users can remove it for fully branded invoices.

5. **Duplicate Invoice** — One-click duplicate an existing invoice (change client/date/amounts). Faster than creating from scratch for similar jobs.

6. **Multi-Currency Support** (Pro) — Select currency per invoice (USD, EUR, GBP, CAD, AUD, etc.). Display currency symbol correctly.

---

## Could Have (Post-Launch — Nice to Have)

1. **Stripe Payment Integration** — Let clients pay invoices directly via Stripe link embedded in the invoice. No cut from InvoiceZen — just convenience.

2. **Invoice Estimates/Quotes** — Create estimates that can be converted to invoices when approved. Common workflow for service businesses.

3. **Custom Template Editor** — Choose fonts, layouts, colors beyond the 2-3 defaults. Premium template marketplace.

4. **Client Portal** — Clients can view all their invoices in one place, download PDFs, and see payment history. Reduces "can you resend that invoice?" emails.

5. **Team Plan** — Multiple users under one business account. Shared client list and invoice history. For small agencies.

6. **Expense Tracking (Light)** — Simple expense log to complement invoice income. Not full accounting — just "I spent $50 on supplies for this project."

7. **Late Fees** — Automatically calculate and add late fees to overdue invoices based on configurable percentage.

8. **Invoice Analytics** — Deeper insights: average time to payment, best/worst paying clients, revenue by client, seasonal trends.

---

## Won't Have (Explicitly Out of Scope — Never)

These are the features InvoiceZen will **never** add. This is our competitive moat — simplicity.

1. **General Ledger / Double-Entry Bookkeeping** — We are not accounting software. Period.
2. **Chart of Accounts** — No. Use QuickBooks if you need this.
3. **Bank Reconciliation** — Connecting to bank feeds is accounting territory.
4. **Payroll** — Completely different product. Not our lane.
5. **Inventory Management** — We invoice for services, not track warehouse stock.
6. **Project Management** — No task lists, timelines, or Gantt charts. Use Notion or Linear.
7. **Time Tracking** — Dedicated time trackers (Toggl, Harvest) do this better. We accept time as input for line items but don't track it.
8. **Tax Filing / Tax Reports** — We calculate tax on invoices. We don't file taxes or generate tax forms.
9. **Multi-Company Support** — One account = one business. Keep it simple.
10. **Purchase Orders** — B2B procurement is a different market entirely.
11. **Financial Forecasting / Budgeting** — Not our domain. Revenue dashboard shows past and present, not future projections.

---

## Feature-to-Tier Mapping

| Feature | Free | Pro ($3.99/mo) |
|---------|------|----------------|
| Invoice creation | 5/month | Unlimited |
| Client management | Unlimited | Unlimited |
| PDF generation | Yes | Yes |
| Email sending | Yes | Yes |
| Payment tracking | Yes | Yes |
| Revenue dashboard | Yes | Yes |
| Invoice history | Yes | Yes |
| Tax calculation | Yes | Yes |
| Templates | 2 templates | 3+ templates |
| InvoiceZen badge | On invoice | Removable |
| Automated reminders | No | Yes |
| Recurring invoices | No | Yes |
| CSV/PDF export | No | Yes |
| Multi-currency | No | Yes |
| Priority support | No | Yes |
