# Features: FreelancerKit (MVP)

## MoSCoW Prioritization

### Must Have (5 features — MVP core)

These are the features without which FreelancerKit has no value. Each directly addresses the core pain: "I use 5 tools, and getting paid is painful."

#### 1. Client Management
- Add/edit/archive clients with contact info, company, notes
- Client list dashboard with search/filter
- Each client has a dedicated detail page showing all associated proposals, projects, invoices
- Client data stored locally (IndexedDB) with optional cloud sync

#### 2. Proposal & Contract Builder
- Create proposals from templates (pre-built: Web Development, Design, Photography, Consulting, Writing)
- Rich text editor for scope, deliverables, timeline, pricing
- Convert proposal → contract with e-signature field (typed signature for MVP)
- PDF export for proposals and contracts
- Status tracking: Draft → Sent → Viewed → Accepted → Rejected

#### 3. Invoice Generator & Payment Tracking
- Create invoices linked to clients and projects
- Line items with quantity, rate, tax, discount
- Auto-calculate totals and tax
- Status tracking: Draft → Sent → Viewed → Overdue → Paid → Partial
- Automatic payment reminders (configurable: 3 days, 7 days, 14 days after due date)
- Payment recording (manual mark-as-paid for MVP; Stripe integration is Should Have)
- Invoice numbering (auto-increment, customizable prefix)
- PDF export and email-ready view

#### 4. Project Tracker
- Create projects linked to clients (optionally from accepted proposals)
- Kanban board with customizable columns (default: To Do, In Progress, Review, Done)
- Task cards with title, description, due date, priority
- Project status overview: % complete, overdue tasks, upcoming deadlines
- Time tracking per task (start/stop timer + manual entry)
- Project-level notes and file attachments (local storage)

#### 5. Client Portal (Public-Facing)
- Each client gets a unique shareable URL (e.g., `/portal/[client-id]/[token]`)
- Client sees: active project status, pending proposals/contracts for review, outstanding invoices
- Client can: view & accept proposals, sign contracts (typed signature), view invoices
- Branded with freelancer's name/logo
- Read-only — client cannot modify data, only view and take actions (accept, sign, pay)
- No login required for client — access via secure token link

---

### Should Have (post-launch sprint 1 — important but not launch-blocking)

#### 6. Stripe Payment Integration
- Accept payments directly through invoices via Stripe Checkout
- Client clicks "Pay Now" on invoice → Stripe-hosted checkout → payment recorded automatically
- Supports one-time and deposit payments
- Webhook handling for payment confirmation
- Processing fees clearly shown to freelancer

#### 7. Recurring Invoices
- Set up recurring billing for retainer clients (weekly, biweekly, monthly)
- Auto-generate and send invoices on schedule
- Dashboard shows upcoming recurring invoices

#### 8. Dashboard & Analytics
- Overview dashboard: total revenue (this month/year), outstanding invoices, overdue amount
- Client breakdown: revenue per client, most profitable clients
- Monthly/yearly revenue chart
- Quick actions: create invoice, add client, view overdue

#### 9. Email Notifications
- Send invoices and reminders via email (Resend or Nodemailer)
- Proposal sent/viewed/accepted notifications
- Payment received confirmation
- Customizable email templates with branding

#### 10. Data Import/Export
- Import clients from CSV (supports FreshBooks, Wave, HoneyBook export formats)
- Export all data as JSON or CSV
- Backup/restore functionality for local data

---

### Could Have (v2 — nice to have, post-MVP)

#### 11. Custom Branding
- Custom logo on client portal
- Custom colors and fonts
- Custom domain for client portal (CNAME)
- Branded invoice and proposal templates

#### 12. Multi-Currency Support
- Invoice in any currency
- Auto-convert using exchange rates
- Per-client currency preference

#### 13. Expense Tracking
- Log business expenses
- Attach receipts (photo/PDF)
- Categorize expenses
- Profit/loss report (revenue - expenses)

#### 14. Calendar Integration
- Sync deadlines and milestones to Google Calendar / iCal
- Scheduling links for client meetings (basic Calendly alternative)

#### 15. Template Marketplace
- Community-contributed proposal/contract templates
- Industry-specific template packs
- User can share their own templates

---

### Won't Have (yet) — Explicitly Out of Scope for MVP

- **Team/collaboration features** — this is for SOLO freelancers
- **CRM/sales pipeline** — we're not a CRM, we start at proposal stage
- **Accounting/bookkeeping** — we do invoicing, not full accounting (no P&L, balance sheets, tax filing)
- **Chat/messaging** — use email. We don't replace Slack.
- **Mobile app** — web-first (responsive), native mobile is v2+
- **Offline-first/PWA** — local-first data model, but full offline mode is v2
- **AI features** — AI proposal writing, smart pricing suggestions are v2+
- **White-label/agency features** — solo only for now
- **Zapier/API integrations** — v2, CSV export covers data portability for MVP
- **Multi-user accounts** — single user per account for MVP

---

## Feature-Persona Mapping

| Feature | Sarah (dev) | Marco (photo) | Aisha (consultant) | Dev (new) | Linda (writer) |
|---------|:-----------:|:-------------:|:------------------:|:---------:|:--------------:|
| Client Management | Must | Must | Must | Must | Must |
| Proposals & Contracts | Must | Must | Must | Must | Nice |
| Invoicing & Reminders | Must | Must | Must | Nice | MUST |
| Project Tracker | Must | Nice | Must | Nice | Nice |
| Client Portal | Must | Must | Must | Nice | Nice |
| Stripe Payments | Want | Must | Must | Nice | Want |
| Recurring Invoices | Nice | No | MUST | No | Want |

Key insight: **Invoicing with auto-reminders** is the universal killer feature (Linda's #1, Aisha's #1 pain). The **Client Portal** is the "wow" factor that drives recommendations (Sarah, Marco, Aisha all mentioned it). **Proposals → Contract → Invoice flow** is the unique value chain no competitor does this cleanly at this price.

---

## MVP Scope Summary

- **5 Must Have features** (Client Management, Proposals/Contracts, Invoicing, Project Tracker, Client Portal)
- **Estimated screens:** 10 core screens (see USER-FLOW.md)
- **Estimated development:** 5-8 sessions
- **Core value delivered in:** 2 clicks (Dashboard → Create Invoice → Send)
