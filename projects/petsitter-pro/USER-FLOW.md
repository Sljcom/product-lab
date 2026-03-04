# User Flow: PetSitter Pro

> Phase 4 — Critical User Journey

---

## New User Journey

### Step 1: Landing Page (/)
Hero: "Your pet sitting business, in your pocket." Highlights: photo report cards, online payments, self-booking link, $12/mo. CTA: "Start Free."

### Step 2: Sign Up (/signup)
Email + password. Business name optional (used on invoices/reports). Direct to dashboard.

### Step 3: First Dashboard Visit (/dashboard)
Empty state with friendly illustration of a dog and calendar. "Add your first client to get started." Prominent CTA.

---

## Core Loop: First Client + First Report

### Step 4: Add Client (/clients/new)
Form: client name, phone, email, address, emergency contact, access notes. Then immediately: "Add a pet?" flow.

### Step 5: Add Pet (/clients/[id]/pets/new)
Pet name, species (dog/cat/other), breed, age, vet info, feeding schedule, medications, behavior notes, photo (optional).

### Step 6: Schedule a Visit (/bookings/new)
- Select client → pet auto-fills
- Service type (drop-in/walk/overnight), date/time, duration
- Price (auto-suggests from service type defaults)
- Optional: recurring toggle

**Aha moment #1:** Calendar shows the visit. "My schedule is real now."

### Step 7: Complete a Visit → Send Report
- Tap visit on calendar → "Start Visit" records GPS/time
- During/after: add 1-5 photos + quick note
- "Send Report to [Client Name]" → auto-generates branded card, sends email with link
- Client sees: visit photos, date, pet name, visit note, sitter name

**Aha moment #2:** Client responds enthusiastically. Sitter realizes this is a differentiator.

---

## Payment Flow

### Step 8: Generate Invoice (/invoices/new)
- Select client, date range
- Auto-pulls completed visits with prices
- Preview invoice → send via email

### Step 9: Client Pays Online
- Client receives email with "Pay $X Online" button
- Clicks → Stripe Checkout (no account needed)
- Sitter gets notification: "Ashley Chen paid $120"

**Aha moment #3:** Payment arrives without chasing.

---

## Booking Link Flow

### Step 10: Share Booking Link
- Settings → "My Booking Link": prositter.app/book/ashley-martinez
- Sitter shares on Instagram bio, sends to new inquiry
- New client fills out request form (service, dates, pet info)
- Sitter gets notification, approves/declines

---

## Screens Summary

| Screen | Purpose |
|--------|---------|
| / | Landing page |
| /signup, /login | Auth |
| /dashboard | Calendar overview + quick stats |
| /clients | Client list |
| /clients/[id] | Client detail + pets + booking history |
| /clients/new | Add client (+ pet flow) |
| /pets/[id] | Pet profile detail |
| /bookings/new | Add booking |
| /bookings/[id] | Visit detail + report flow |
| /reports/[id] | View/send visit report |
| /invoices | Invoice list |
| /invoices/new | Generate invoice |
| /invoices/[id] | Invoice detail + payment status |
| /book/[slug] | Public client self-booking page |
| /settings | Account, business info, Stripe connect |
| /upgrade | Pro plan Stripe checkout |
| /privacy, /terms | Required pages |
