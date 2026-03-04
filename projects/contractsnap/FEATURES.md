# Feature Plan: ContractSnap

> MoSCoW feature prioritization for the dead-simple contract builder MVP

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Must Have (MVP Launch — Core Value)

These features deliver the "create a contract in 60 seconds" promise. All required for launch.

1. **User Authentication** — Email/password signup and login with Supabase Auth. Magic link option for passwordless login. Session management. Forgot password flow.

2. **Business Profile Setup** — Business name, email, phone, address. Saved once, auto-populated on every contract. Optional logo upload (Supabase Storage).

3. **Contract Templates** — 5 core templates:
   - **NDA (Non-Disclosure Agreement)** — Mutual or one-way confidentiality
   - **Freelance Service Agreement** — General service contract with scope, deliverables, payment
   - **Scope of Work (SOW)** — Detailed project scope, timeline, milestones
   - **Consulting Agreement** — Retainer or project-based consulting terms
   - **General Service Contract** — Simple agreement for any service provider

4. **Guided Contract Builder** — Step-by-step form that asks plain-English questions. No legal jargon. Each template has a different set of guided fields relevant to that contract type. Auto-populates business info from profile. Auto-generates professional contract text from inputs.

5. **Client Management** — Create, edit, delete client profiles (name, email, address, company). Saved for reuse across contracts. Quick-select when creating a contract.

6. **PDF Generation** — Generate downloadable PDF of the completed contract. Clean, professional layout. Both parties' information, all terms, signature lines.

7. **E-Signature** — Canvas-based signature capture in the browser. Works on desktop (mouse) and mobile (finger/stylus). Legally binding under ESIGN Act and UETA. Captures IP address and timestamp for audit trail.

8. **Contract Sending** — Send contract via email with a unique link. Recipient views the contract online and can sign directly. Both parties receive a signed PDF copy via email.

9. **Contract Status Tracking** — Status badges: Draft, Sent, Viewed, Signed, Expired. Dashboard shows counts by status. Manual status override for edge cases.

10. **Contract Dashboard** — At-a-glance view: total contracts, pending signatures, recently signed, contracts expiring soon. Simple list of all contracts with search and status filter.

11. **Public Contract View** — Shareable link (`/c/[token]`) where the recipient views and signs the contract. Works without login. Mobile-responsive.

12. **Audit Trail** — Every contract stores: creation timestamp, send timestamp, view timestamp, signature timestamps (both parties), IP addresses, user agents. Accessible from contract detail view.

13. **Privacy Policy Page** — GDPR-compliant privacy policy accessible from every page.

14. **Cookie Consent Banner** — Accept/Reject equally visible. Analytics only after consent.

15. **Responsive Design** — Fully functional on mobile, tablet, and desktop. Mobile-first approach — Marcus needs to send contracts from his phone.

---

## Should Have (Important — Add in First Update)

1. **Custom Terms Field** — Free-text area on every template to add custom clauses or special conditions. Addresses Persona Objection #2.

2. **Contract Duplication** — One-click duplicate an existing contract. Change client/dates/amounts. Faster than creating from scratch.

3. **Automated Expiration** — Contracts expire if not signed within a configurable timeframe (default: 14 days). Auto-update status to "Expired."

4. **PDF Download (Unsigned)** — Download an unsigned PDF for in-person meetings or printing. Addresses Persona Objection #4.

5. **Delete Account & Data Export** — GDPR compliance: users can delete their account and export all data as JSON/CSV.

6. **Remove ContractSnap Branding** (Pro) — Free contracts include "Made with ContractSnap" footer. Pro users remove it.

---

## Could Have (Post-Launch — Nice to Have)

1. **Contract Analytics** (Pro) — Average time-to-signature, signing rate, which clients sign fastest/slowest.

2. **Client Portal** — Clients view all their contracts in one place via a unique link. No login required.

3. **Additional Template Packs** — Creative Pro Pack, Consulting Pack, Real Estate Pack, Event Pack ($9.99 each).

4. **Stripe Payment Integration** — Embed payment link in contract. Client signs AND pays in one flow.

5. **Team Plan** — Multiple users under one business account. Shared templates and client list. ($12.99/mo for up to 5 users.)

6. **Contract Versioning** — Track revisions. See what changed between v1 and v2 of a contract.

7. **Automated Signature Reminders** (Pro) — Email reminders for unsigned contracts (3-day, 7-day intervals).

8. **InvoiceZen Integration** — Create an invoice directly from a signed contract. Pre-fill client info and amounts.

---

## Won't Have (Explicitly Out of Scope)

1. **Full Document Editor** — We don't build a Google Docs competitor. Templates + guided fields only.
2. **Legal Advice** — We are not lawyers. Templates come with a disclaimer.
3. **Notarization** — Out of scope. Contracts are e-signed, not notarized.
4. **Multi-Language Contracts** — English only for MVP. Localization is a future consideration.
5. **API Access** — No public API for MVP. Future consideration for enterprise.
6. **Physical Signature Handling** — No scanning/uploading of handwritten signatures on paper.
7. **Blockchain/Smart Contracts** — Not relevant for standard freelancer agreements.

---

## Feature-to-Tier Mapping

| Feature | Free | Pro ($4.99/mo) |
|---------|------|----------------|
| Contract creation | 3/month | Unlimited |
| All 5 core templates | Yes | Yes |
| Client management | Unlimited | Unlimited |
| PDF generation | Yes | Yes |
| E-signature | Yes | Yes |
| Email sending | Yes | Yes |
| Contract tracking | Yes | Yes |
| Audit trail | Yes | Yes |
| ContractSnap branding | On contract | Removable |
| Custom terms field | No | Yes |
| Contract analytics | No | Yes |
| Automated reminders | No | Yes |
| Priority support | No | Yes |
