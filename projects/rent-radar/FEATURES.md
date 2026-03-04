# Feature List: RentRadar — MoSCoW Prioritization

## Must Have (MVP Core)

### Reviews & Search
- [ ] **Address search** — Search by property address or ZIP code; autocomplete via Google Maps API or Mapbox
- [ ] **Landlord/PM company search** — Search by landlord name or property management company name
- [ ] **Review submission form** — Write a review with: star rating (1-5), date range of tenancy, categories (maintenance, deposit, communication, noise, condition), free-text review body
- [ ] **Photo upload** — Attach up to 6 photos per review (stored in Supabase Storage)
- [ ] **Lease verification** — Upload a redacted lease page to get "Verified Tenant" badge on review; system extracts address + dates only, then deletes document
- [ ] **Anonymous reviews** — No name shown on reviews; reviewer identified only by tenure period
- [ ] **Review publishing workflow** — 48-hour moderation queue before a review is live (manual moderation for MVP)
- [ ] **Review feed on property page** — Sorted by recency; shows verified vs unverified badge

### Property Pages
- [ ] **Auto-created property pages** — When first review is submitted, a property page is created
- [ ] **Property summary stats** — Average rating, total reviews, maintenance score, deposit return score
- [ ] **Landlord profile** — If multiple properties under one landlord name, show aggregated stats
- [ ] **Address + map embed** — Show property on a map (Mapbox or Leaflet, not Google Maps for cost)

### User Accounts
- [ ] **Email sign-up / sign-in** — Supabase Auth (email + password, magic link)
- [ ] **Guest browsing** — Read all reviews without account; account required only to write reviews
- [ ] **Dashboard** — See your submitted reviews, manage your review drafts

### GDPR & Privacy
- [ ] **Cookie consent banner** — Equal Accept/Reject; no analytics until consent
- [ ] **Privacy policy page** — Clear, human-readable
- [ ] **Delete account** — Remove account and all associated reviews (permanently anonymize review text, delete photos)
- [ ] **Data export** — Export user's reviews and profile as JSON

### Landlord Tools (Basic)
- [ ] **Claim property** — Landlord can claim a property address (verified via utility bill or property deed upload — MVP: manual verification)
- [ ] **Respond to reviews** — Landlords can post one public response per review
- [ ] **"Verified Landlord" badge** — Shows on property page if landlord has claimed and verified

---

## Should Have (High Priority, Launch+1 Month)

- [ ] **Flagging / reporting** — Users and landlords can flag reviews as inappropriate; sends to moderation queue
- [ ] **Review voting** — "Helpful / Not helpful" on reviews to surface quality content
- [ ] **Email notifications** — Alert landlords when new review posted on their property
- [ ] **Saved properties list** — Users can save properties they're watching
- [ ] **Share review/property URL** — Easy share buttons (copy link, Twitter, WhatsApp)
- [ ] **Mobile-optimized** — Full mobile UX (write reviews on phone after move-out)
- [ ] **Neighborhood summary** — Aggregate safety/noise/transit notes from reviews

---

## Could Have (Post-Launch Features)

- [ ] **Move-in checklist** (Pro feature) — Customizable checklist for documenting unit condition on move-in day
- [ ] **Landlord contact history tracker** (Pro) — Log when you contacted landlord and response time
- [ ] **City landing pages** — SEO-optimized pages for top 50 cities (e.g., "/chicago" with stats)
- [ ] **Annual "Worst Landlord Reports"** — PR-driven data reports
- [ ] **Integrations** — Export to PDF for housing court cases, integration with tenant rights org referrals
- [ ] **Enterprise PMC dashboard** — Portfolio view, bulk claiming, team access

---

## Won't Have (Out of Scope for MVP)

- Background check services (regulatory complexity)
- Automated AI moderation (reliability concerns)
- Direct messaging between users
- Apartment listing functionality (compete with Zillow — not our game)
- Social features like following/followers
- Video attachments (storage costs)
- In-app legal advice

---

## GDPR & Safety Checklist

- [x] Collect only essential data (email for auth, review content, optional photos)
- [x] Cookie consent banner planned (Accept + Reject equal visibility)
- [x] Privacy policy page (/privacy)
- [x] Delete account + export data features
- [x] Lease document: extract address/dates only, delete after verification — never stored
- [x] Photos: stored in Supabase Storage with user-controlled deletion
- [x] Auth: Supabase Auth (established library)
- [x] Rate limiting on review submission (prevent spam flooding)
- [x] Input validation: max lengths, sanitization against XSS
- [x] No secrets in client code
- [x] HTTPS enforced (Vercel)
- [x] RLS (Row Level Security) on all Supabase tables
