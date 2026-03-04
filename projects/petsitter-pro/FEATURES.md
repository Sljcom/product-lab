# Feature List: PetSitter Pro

> Phase 4 — MVP Scope (MoSCoW Method)

---

## Must Have

### Client & Pet Management
- **M1: Client profiles** — Name, address, phone, email, emergency contact, billing notes, key/access info
- **M2: Pet profiles** — Pet name, species, breed, age, vet name/phone, vaccination notes, feeding schedule, medication (name, dose, timing), special notes, behavior notes
- **M3: Client list view** — Searchable list of all clients with quick-access to pet profiles and contact

### Booking & Calendar
- **M4: Booking calendar** — Month/week view of scheduled visits. Color-coded by service type.
- **M5: Add booking** — Service type (drop-in, walk, overnight), date/time, duration, client + pet, price
- **M6: Recurring bookings** — Set a service to repeat daily/weekly/custom for regular clients
- **M7: Client self-booking link** — A shareable URL (e.g., prositter.app/book/ashley-martinez) where clients can request bookings. Sitter approves/declines.

### Visit Reports
- **M8: Photo visit report** — After a visit, add 1-5 photos + a brief note. Auto-generates a shareable card with pet name, visit date, photos, and note. Sends via email/link to client.
- **M9: GPS check-in/out** — Record start and end of visit with location timestamp (trust signal for clients). Shown on visit report.
- **M10: Report history** — View past visit reports per client/pet

### Invoicing & Payments
- **M11: Invoice generation** — Auto-generate invoice from completed bookings for a date range. Shows: client name, service dates, service types, prices, total.
- **M12: Invoice delivery** — Send invoice via email with a "Pay Online" button. Client clicks, pays via Stripe (no account required for client).
- **M13: Record manual payment** — Log cash/check payments. Mark invoice as paid.
- **M14: Payment history** — Per-client payment history with outstanding balance indicator
- **M15: Stripe payment processing** — Accept card payments from clients. Stripe standard fees apply. Sitter receives funds in 2-3 business days.

### Auth & Account
- **M16: Email auth** — Sign up, login, password reset via Supabase Auth
- **M17: Account settings** — Name, business name (shown on invoices/reports), contact info, logo upload

### Privacy & GDPR
- **M18: Data export (GDPR)** — Export all client, booking, and invoice data as CSV/JSON
- **M19: Account deletion** — Hard delete all data with confirmation
- **M20: Cookie consent** — Accept/Reject banner before any analytics. Privacy policy page.
- **M21: Privacy policy + Terms** — Required pages

### Landing Page
- **M22: Marketing landing page** — Hero, features, pricing, testimonials-style, FAQ, CTA

---

## Should Have

- **S1: Push/email appointment reminders** — Send clients automatic 24hr reminder before their booking
- **S2: Service type templates** — Define standard services (30-min walk $20, 1-hr walk $30, overnight $75) for quick booking
- **S3: Client portal** — A web page where each client can view their upcoming bookings, view past reports, and pay outstanding invoices
- **S4: Business dashboard** — Monthly revenue, upcoming bookings count, pending invoices
- **S5: Mobile app (PWA)** — Progressive Web App manifest + offline capability so sitters can use it without signal

---

## Could Have

- **C1: iCal sync** — Export schedule to Google Calendar, Apple Calendar
- **C2: Branded report cards** — Custom logo/color on visit reports (matches sitter's brand)
- **C3: Tip collection** — Allow clients to add an optional tip when paying
- **C4: Contract e-sign** — Simple service agreement for new clients to sign before first booking
- **C5: Multi-sitter accounts** — Add 1-2 additional sitters for small teams (post-MVP)

---

## Won't Have (Explicitly Out of Scope)

- **W1: Marketplace/client acquisition** — Not building a Rover competitor. This is software for sitters who already have clients.
- **W2: Payroll** — Solo-sitter focus; no employee management
- **W3: Complex scheduling (routes/optimization)** — Not targeting dog walking companies with 50+ daily walks
- **W4: Boarding management (kennel software)** — Out of scope for MVP; target is visit-based services
- **W5: Mobile native app** — Web + PWA first; native iOS/Android app post-revenue milestone

---

## GDPR Checklist

- [x] Minimal data collection — only what's needed to run the business (client info, bookings, payments)
- [x] Privacy policy page planned (/privacy)
- [x] Cookie consent banner planned (equally visible Accept/Reject)
- [x] Analytics deferred until consent
- [x] Data export (M18)
- [x] Account deletion (M19)
- [x] Auth via Supabase Auth
- [x] Client payment data never stored — handled entirely by Stripe
- [x] HTTPS (Vercel)
- [x] Zod input validation on all forms and API routes
- [x] RLS on all Supabase tables

---

## Phase 4 Gate Check

- [x] MVP delivers clear value users would pay for — client management + photo reports + invoicing + payments at $12/mo
- [x] Revenue model realistic — $12/mo × 1,000 paid users = $12K MRR; profitable from Day 1
- [x] Defensible angle — price gap + mobile-first + photo reports + Rover-escape appeal
- [x] MVP scope achievable — 22 Must Haves, standard CRUD + Stripe + photo upload, 4-6 dev sessions
- [x] Tech stack realistic — Next.js + Supabase + Stripe (same as other projects, well-known)
- [x] Safety checklist addressed

**Phase 4 PASS**
