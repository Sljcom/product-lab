# User Flow: ContractSnap

> Step-by-step user journey from landing to core value delivery

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Flow 1: New User Onboarding (Landing → First Contract)

### Screen 1: Landing Page (`/`)

**Purpose:** Convert visitors to signups. "Create a contract in 60 seconds" promise.

**Elements:**
- Hero: headline, subheading, CTA button ("Start Free — No Credit Card")
- Social proof: "Join 1,000+ freelancers who get paid on time" (aspirational)
- How it works: 3-step visual (Pick Template → Fill in Details → Send & Sign)
- Template showcase: preview cards for NDA, Service Agreement, SOW, etc.
- Pricing section: Free (3/mo) vs Pro ($4.99/mo) comparison
- FAQ section: legal validity, security, comparisons
- Footer: links to privacy policy, terms

**Actions:** Click "Start Free" → Signup page

### Screen 2: Signup (`/signup`)

**Purpose:** Create an account with minimal friction.

**Elements:**
- Email + password form (or magic link toggle)
- "Sign up with Google" option (Supabase social auth)
- Link to login for existing users

**Actions:** Submit → Business Profile Setup

### Screen 3: Business Profile Setup (`/onboarding`)

**Purpose:** Collect business info for auto-populating contracts.

**Elements:**
- Business name (required)
- Your name (required)
- Email (pre-filled from signup)
- Phone (optional)
- Address (optional — street, city, state, zip)
- Logo upload (optional — drag & drop or click)
- "Skip for now" option — all fields editable in Settings later

**Actions:** Save → Dashboard (with a "Create Your First Contract" prompt)

### Screen 4: Dashboard (`/dashboard`)

**Purpose:** Overview of all contracts and quick actions.

**Elements:**
- Welcome message (first visit): "Create your first contract in 60 seconds"
- Stats row: Total Contracts, Pending Signatures, Signed This Month
- Quick action button: "+ New Contract"
- Recent contracts list (empty state: illustration + CTA)
- Status filter tabs: All, Draft, Sent, Signed, Expired

**Actions:** Click "+ New Contract" → Template Selection

### Screen 5: Template Selection (`/contracts/new`)

**Purpose:** Choose the right template for the job.

**Elements:**
- Template cards in a grid (each with icon, name, one-line description)
  - NDA — "Protect confidential information"
  - Freelance Service Agreement — "Define scope, deliverables, and payment"
  - Scope of Work — "Detail project milestones and timeline"
  - Consulting Agreement — "Set retainer or project terms"
  - General Service Contract — "Simple agreement for any service"
- Each card shows a mini-preview on hover

**Actions:** Click a template → Contract Builder

### Screen 6: Contract Builder (`/contracts/new/[template]`)

**Purpose:** Guided form to fill in contract details. The core experience.

**Layout:** Two-pane on desktop (form left, live preview right). Single-pane on mobile (form, with "Preview" button).

**Form Sections (varies by template, example: Freelance Service Agreement):**

**Section 1: Client Details**
- Select existing client (dropdown) or "Add New Client"
- Client name, email, company (optional)

**Section 2: Project Details**
- Project name / description
- Deliverables (multi-line or bullet list)
- Start date, end date

**Section 3: Payment Terms**
- Total amount
- Payment schedule (upfront %, milestone %, completion %)
- Currency (USD default, selector for Pro)
- Late payment penalty (optional)

**Section 4: Terms & Conditions**
- Template provides pre-written terms appropriate to the contract type
- Custom terms field (Pro feature — free users see it locked with upgrade prompt)
- Cancellation clause (configurable: 7/14/30 day notice)

**Section 5: Review**
- Full contract preview (PDF-style render)
- Edit any section
- "Save as Draft" or "Send for Signature"

**Actions:**
- "Save as Draft" → Saved to dashboard as Draft status
- "Send for Signature" → Email modal → Contract sent

### Screen 7: Send Contract Modal

**Purpose:** Send the contract to the client for signature.

**Elements:**
- To: client email (pre-filled from client details)
- Personal message (optional — "Hi Sarah, here's the contract for our project...")
- Preview of what the email will look like
- "Send" button

**Actions:** Send → Contract status changes to "Sent" → Redirect to contract detail view

---

## Flow 2: Client Signing Experience

### Screen 8: Public Contract View (`/c/[token]`)

**Purpose:** Client views and signs the contract. No login required.

**Elements:**
- ContractSnap header bar (minimal — logo + "Secure Document" indicator)
- Full contract content rendered (scrollable)
- "I have read and agree to the terms" checkbox
- Signature canvas (draw with mouse/finger)
- "Sign Contract" button
- Footer: "Powered by ContractSnap"

**Mobile optimization:** Full-width signature canvas, large touch targets.

**Actions:** Draw signature + check agreement + click "Sign" → Confirmation screen

### Screen 9: Signing Confirmation

**Purpose:** Confirm the contract has been signed successfully.

**Elements:**
- Check mark animation
- "Contract Signed Successfully"
- "A copy has been sent to your email"
- Download signed PDF button
- ContractSnap promo: "Need to send your own contracts? Try ContractSnap free"

---

## Flow 3: Contract Management

### Screen 10: Contract Detail (`/contracts/[id]`)

**Purpose:** View a specific contract's full details and history.

**Elements:**
- Contract status badge (Draft/Sent/Viewed/Signed/Expired)
- Client info summary
- Full contract content (rendered)
- Action buttons:
  - Draft: "Edit" / "Send for Signature" / "Delete"
  - Sent: "Resend" / "Copy Link" / "Void"
  - Signed: "Download PDF" / "Duplicate"
- Audit trail timeline (created → sent → viewed → signed, with timestamps and IPs)

### Screen 11: Contracts List (`/contracts`)

**Purpose:** Browse and manage all contracts.

**Elements:**
- Search bar (search by client name, contract title)
- Status filter tabs: All, Draft, Sent, Signed, Expired
- Sort: newest first (default), oldest, by client name
- Contract rows: client name, template type, date, status badge, amount
- Pagination (20 per page)

---

## Flow 4: Client Management

### Screen 12: Clients List (`/clients`)

**Purpose:** Manage saved client profiles.

**Elements:**
- Client cards/rows: name, email, company, contract count
- Search and filter
- "+ Add Client" button
- Click client → Client detail (contracts for this client, edit info)

### Screen 13: Client Detail (`/clients/[id]`)

**Purpose:** View a client's profile and their contracts.

**Elements:**
- Client info (editable): name, email, company, phone, address, notes
- List of contracts with this client (filtered from all contracts)
- "Create Contract for [Client Name]" shortcut button

---

## Flow 5: Settings

### Screen 14: Settings (`/settings`)

**Purpose:** Manage account, business profile, and preferences.

**Tabs/Sections:**
- **Business Profile** — Edit business name, email, phone, address, logo
- **Account** — Change password, change email
- **Subscription** — Current plan, upgrade/downgrade, billing history
- **Data & Privacy** — Export data (JSON/CSV), delete account (with confirmation)
- **Notification Preferences** — Email notifications for views, signatures, expirations

### Screen 15: Privacy Policy (`/privacy`)

**Purpose:** GDPR-compliant privacy policy.

**Elements:** Static page with privacy policy content. Linked from footer and cookie consent banner.

---

## Error States

| Scenario | Screen | Handling |
|----------|--------|----------|
| Invalid/expired contract link | Public view `/c/[token]` | "This contract is no longer available. It may have expired or been voided." |
| Already signed contract | Public view `/c/[token]` | "This contract has already been signed." Show signed status + download PDF. |
| Network error during signing | Public view | "Couldn't save your signature. Please try again." Retry button. |
| Monthly limit reached (free) | Contract builder | "You've used your 3 free contracts this month. Upgrade to Pro for unlimited." Upgrade CTA. |
| Email send failure | Send modal | "Couldn't send the email. Check the address and try again." Retry with option to copy shareable link instead. |
| Signup with existing email | Signup | "An account with this email already exists. Log in instead?" |

---

## Screen Count Summary

| # | Screen | Route | Auth Required |
|---|--------|-------|---------------|
| 1 | Landing Page | `/` | No |
| 2 | Signup | `/signup` | No |
| 3 | Login | `/login` | No |
| 4 | Onboarding | `/onboarding` | Yes |
| 5 | Dashboard | `/dashboard` | Yes |
| 6 | Template Selection | `/contracts/new` | Yes |
| 7 | Contract Builder | `/contracts/new/[template]` | Yes |
| 8 | Contract Detail | `/contracts/[id]` | Yes |
| 9 | Contracts List | `/contracts` | Yes |
| 10 | Clients List | `/clients` | Yes |
| 11 | Client Detail | `/clients/[id]` | Yes |
| 12 | Settings | `/settings` | Yes |
| 13 | Privacy Policy | `/privacy` | No |
| 14 | Public Contract View | `/c/[token]` | No |
| 15 | Signing Confirmation | `/c/[token]/signed` | No |

**Total: 15 screens (12 auth-required, 3 public)**
