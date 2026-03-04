# User Flow: FreelancerKit (MVP)

## Core Screens (10)

1. **Landing Page** (`/`) — Marketing page with value prop, pricing, CTA
2. **Auth Page** (`/auth`) — Sign up / Sign in
3. **Dashboard** (`/dashboard`) — Overview with quick stats and actions
4. **Clients List** (`/clients`) — All clients with search/filter
5. **Client Detail** (`/clients/[id]`) — Single client view with all associated items
6. **Proposal/Contract Editor** (`/documents/new`, `/documents/[id]`) — Create/edit proposals and contracts
7. **Invoices List** (`/invoices`) — All invoices with status filters
8. **Invoice Editor** (`/invoices/new`, `/invoices/[id]`) — Create/edit invoices
9. **Project Board** (`/projects/[id]`) — Kanban board for a project
10. **Client Portal** (`/portal/[clientId]/[token]`) — Public-facing client view (no auth required)

Supporting pages (not counted as core):
- `/privacy` — Privacy policy
- `/terms` — Terms of service
- `/settings` — Account settings, branding, preferences

---

## Primary User Journey: New Freelancer Onboarding

**Goal:** Get a freelancer from signup to sending their first invoice in under 5 minutes.

### Step 1: Landing Page (`/`)
- **Headline:** "Stop paying $40/month for 5 separate tools."
- **Sub:** "Proposals, contracts, invoicing, project tracking, and a client portal — all in one tool. Pay once, use forever."
- **CTA:** "Get Started Free" → Auth page
- **Secondary:** "See Pricing" → scroll to pricing section
- **Social proof:** Testimonials, "Trusted by X freelancers" counter
- **Pricing section:** Free (3 clients) / Pro $99 (unlimited) / Pro+ $149 (custom branding)

### Step 2: Auth Page (`/auth`)
- **Sign Up:** Email + password (Supabase Auth)
- **Onboarding questions** (optional, skippable):
  - "What do you do?" (Web Dev, Design, Photography, Writing, Consulting, Other)
  - "How many clients do you have?" (1-3, 4-10, 10+)
- Purpose: Pre-selects templates and personalizes empty states

### Step 3: Dashboard (`/dashboard`) — First Visit
- **Empty state with guided actions:**
  1. "Add your first client" → Client creation form
  2. "Create your first invoice" → Invoice editor
  3. "Set up your profile" → Settings (name, logo, payment info)
- **After data exists, shows:**
  - Revenue this month / this year
  - Outstanding invoices (amount + count)
  - Overdue invoices (amount + count, highlighted red)
  - Recent activity feed (proposals sent, invoices paid, etc.)
  - Quick action buttons: + Client, + Invoice, + Proposal

**Aha moment target: 2 clicks from dashboard to sending an invoice.**

### Step 4: Add First Client (`/clients` → modal or inline form)
- **Fields:** Name, Email, Company (optional), Phone (optional), Notes (optional)
- **Minimal friction** — only Name and Email required
- After creation → redirect to Client Detail page

### Step 5: Client Detail Page (`/clients/[id]`)
- **Header:** Client name, company, contact info, edit button
- **Tabs or sections:**
  - **Overview:** Quick stats (total invoiced, total paid, outstanding balance)
  - **Proposals & Contracts:** List of all proposals/contracts for this client
  - **Invoices:** List of all invoices with status badges
  - **Projects:** List of projects for this client
  - **Notes:** Free-text notes area
- **Actions:** + New Proposal, + New Invoice, + New Project, Share Client Portal Link

---

## Critical Flow 1: Proposal → Contract → Invoice

This is FreelancerKit's killer flow — the connected pipeline that no competitor at this price does well.

### Step A: Create Proposal (`/documents/new?type=proposal&client=[id]`)
- Pre-linked to client
- Template selector (Web Development, Design, Photography, Consulting, Writing, Blank)
- **Editor sections:**
  - Cover (freelancer name/logo, client name, date, proposal title)
  - Scope of Work (rich text)
  - Deliverables (checklist with descriptions)
  - Timeline (milestones with dates)
  - Pricing (line items: description, quantity, rate, subtotal)
  - Terms & Conditions (pre-filled from template)
- **Actions:** Save Draft, Preview, Send to Client
- **"Send to Client"** → generates a client portal link, copies to clipboard, optionally emails

### Step B: Client Views & Accepts Proposal (Client Portal)
- Client opens link → sees professional proposal with freelancer branding
- Can scroll through all sections
- **"Accept Proposal"** button → confirmation modal → proposal status changes to "Accepted"
- Freelancer gets notification (in-app badge)

### Step C: Convert to Contract (`/documents/[id]` → "Convert to Contract" button)
- Auto-populates contract from proposal data (scope, deliverables, pricing, timeline)
- Adds contract-specific sections: payment terms, cancellation policy, IP ownership, confidentiality
- Template-based (industry-specific)
- **E-signature:** Client signs via typed signature on client portal
- Status: Draft → Sent → Signed

### Step D: Auto-Generate Invoice
- When contract is signed, system prompts: "Create invoice from this contract?"
- Pre-fills line items from proposal/contract pricing
- Freelancer reviews, adjusts if needed, sends
- **The entire flow: Proposal → Contract → Invoice without re-entering data**

---

## Critical Flow 2: Invoice & Get Paid

### Create Invoice (`/invoices/new?client=[id]`)
- **Header:** Invoice number (auto), date, due date (default: Net 30, configurable)
- **Client:** Pre-selected or choose from list
- **Line items:** Description, Quantity, Rate, Amount (auto-calc)
- **Add line item** button for multiple items
- **Subtotal, Tax (configurable %), Discount (optional), Total**
- **Notes:** Payment instructions, thank you message
- **Actions:** Save Draft, Preview, Send

### Invoice List (`/invoices`)
- Sortable/filterable table
- Status filter tabs: All | Draft | Sent | Overdue | Paid
- Columns: Invoice #, Client, Amount, Status, Due Date, Sent Date
- **Overdue invoices highlighted** with red badge and days overdue
- Bulk actions: Send reminder, Export as CSV

### Payment Reminder System
- Automatic reminders at configurable intervals (default: 3, 7, 14 days after due date)
- Reminder shows in client portal as alert banner
- Email reminder (if email notifications enabled — Should Have feature)
- Freelancer can manually trigger a reminder at any time
- **Linda's aha moment:** "It reminded my client for me and they paid the next day."

### Mark as Paid
- Manual: Click invoice → "Mark as Paid" → enter payment date and method
- Automatic (Should Have): Stripe webhook confirms payment → auto-updates status
- Partial payments supported: record amount paid, remaining balance shown

---

## Critical Flow 3: Project Management

### Create Project (`/projects/new?client=[id]`)
- **Title, Client, Description, Start Date, Deadline**
- Optional: Link to proposal/contract
- Creates with default Kanban columns: To Do, In Progress, Review, Done

### Project Board (`/projects/[id]`)
- **Kanban view** (drag-and-drop cards between columns)
- **Task cards:** Title, description, due date, priority (Low/Medium/High), time tracked
- **Add task** inline (click "+" at top of any column)
- **Task detail** slide-over: full description, time log, notes, subtasks
- **Time tracker:** Start/Stop button on each task, manual time entry option
- **Project header:** Client name, deadline, progress bar (% tasks done), total time logged

### Client Sees Project on Portal
- Client portal shows simplified project view:
  - Overall progress bar
  - List of deliverables with status (Pending / In Progress / Ready for Review / Completed)
  - No Kanban complexity — just a clean status list

---

## Client Portal Flow (Public-Facing)

### Access (`/portal/[clientId]/[token]`)
- No login required — secure token in URL
- Token is unique per client, rotatable by freelancer
- Simple, clean layout with freelancer's name/logo

### Portal Sections
1. **Active Project(s):** Progress bar, deliverable status list, timeline
2. **Documents:** Pending proposals to review/accept, contracts to sign
3. **Invoices:** Outstanding invoices with amounts and due dates, payment status for past invoices
4. **Actions available:**
   - Accept proposal
   - Sign contract (typed signature)
   - View/download invoice PDF
   - (Should Have) Pay invoice via Stripe

### Design Principles for Portal
- **Mobile-first** — clients often check on their phone
- **Minimal** — no navigation complexity, just the relevant information
- **Branded** — freelancer's name and logo displayed
- **Trust signals** — clean design = professional freelancer

---

## Settings Flow (`/settings`)

### Profile
- Name, email, business name
- Logo upload
- Default payment terms (Net 15, Net 30, Net 45, custom)
- Currency preference
- Invoice number prefix and starting number

### Reminder Settings
- Enable/disable automatic reminders
- Reminder schedule (days after due date: first, second, third reminder)
- Reminder message template

### Data Management
- Export all data (JSON)
- Delete account (with confirmation — GDPR requirement)

---

## Edge Cases & Empty States

| Screen | Empty State Message | CTA |
|--------|-------------------|-----|
| Dashboard (new user) | "Welcome to FreelancerKit! Let's set up your first client." | + Add Client |
| Clients list (empty) | "You don't have any clients yet. Add your first one." | + Add Client |
| Client detail (no invoices) | "No invoices for this client yet." | + Create Invoice |
| Invoices (empty) | "You haven't created any invoices yet. Create one in under 2 minutes." | + Create Invoice |
| Projects (empty) | "No projects yet. Start tracking your work." | + Create Project |
| Client portal (nothing pending) | "All caught up! No pending items right now." | — |

---

## Value Delivery Speed

| Action | Clicks from Dashboard | Time |
|--------|----------------------|------|
| Create and send an invoice | 2 clicks (+ form fill) | < 2 minutes |
| Create a proposal | 2 clicks (+ form fill) | < 5 minutes |
| View outstanding balance | 0 clicks (on dashboard) | Instant |
| Share client portal link | 2 clicks (client → share) | < 30 seconds |
| Check overdue invoices | 1 click (invoices → overdue tab) | < 10 seconds |

**Core value (knowing what's owed and sending reminders) is on the dashboard at first glance. Creating an invoice is 2 clicks away. This meets the "3 clicks to core value" requirement with room to spare.**
