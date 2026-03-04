# User Flow: RentRadar

## Flow 1: Renter Researching a Property (Primary)

```
1. Landing page
   └─ Hero: "Research your next landlord before you sign"
   └─ Search bar: "Enter an address, landlord name, or ZIP code"

2. Search results page
   └─ List of matching properties
   └─ Each card: address, avg rating (stars), review count, verified badge count
   └─ Filter by: rating, review count, verified only, city

3. Property page
   └─ Header: address, avg rating, total reviews
   └─ Stats bar: Maintenance score | Communication | Deposit return | Condition
   └─ Map embed (Leaflet/Mapbox)
   └─ Review list (most recent first)
     └─ Each review: star rating, tenancy period, category scores, text, photos, verified badge
     └─ Landlord response (if any)
   └─ CTA: "Write a review for this property"

4. User reads reviews → makes decision (no account needed)
   └─ AHA MOMENT: Reads 5 verified reviews, sees maintenance response time data
   └─ Either: searches for more properties, or exits satisfied
```

**Key metric:** Time from search to reading first review < 10 seconds

---

## Flow 2: Renter Writing a Review (Content Creation)

```
1. Property page → "Write a Review" button
   └─ If not logged in → soft prompt: "Create a free account to submit your review"
   └─ Sign up: email + password (or magic link)

2. Review form
   └─ Step 1: Property details
     └─ Address confirmation (pre-filled if from property page)
     └─ "When did you live here?" date picker (move-in → move-out or "currently")
   └─ Step 2: Rate your experience
     └─ Overall: 1-5 stars (required)
     └─ Maintenance responsiveness: 1-5 stars
     └─ Communication: 1-5 stars
     └─ Deposit handling: 1-5 stars, dropdown "Did you get your deposit back?"
     └─ Condition on move-in: 1-5 stars
   └─ Step 3: Write your review
     └─ Text area: min 50 chars, max 2,000 chars
     └─ Upload photos (optional): up to 6, max 10MB each
   └─ Step 4: Verify your review (optional but recommended)
     └─ "Verify your tenancy to get a Verified badge"
     └─ Upload redacted lease page: "Cover your name and signature — we only read the address and dates"
     └─ Processing: address + date extraction → document deleted
   └─ Preview → Submit

3. Confirmation
   └─ "Your review is in moderation — typically 24-48 hours"
   └─ "Notify me when it's published" (checked by default)

4. Review published
   └─ Email notification
   └─ Review live on property page with "Verified Tenant" badge (if verified)
```

**Key metric:** Review submission completion rate > 60%

---

## Flow 3: Landlord Claiming a Property

```
1. Property page → "Are you the landlord? Claim this property"
   └─ Or: email notification when a new review is posted on their property

2. Sign up as Landlord (separate account type)
   └─ Email + password
   └─ Business name (optional)

3. Claim verification
   └─ Upload one: utility bill, property tax document, or deed showing address
   └─ Manual review (48-72 hours for MVP)

4. Claimed property dashboard
   └─ See all reviews for your property
   └─ "Respond" button on each review
   └─ Analytics: avg rating, trend over time, top complaints

5. Responding to a review
   └─ Click "Respond"
   └─ Text area: max 500 chars, one response per review
   └─ "Your response will appear publicly below the review"
   └─ Preview → Publish (no moderation delay — landlords are verified)
```

---

## Flow 4: New User Onboarding

```
1. Landing page
   └─ Hero + search bar
   └─ "How it works": 3 steps (Search → Read → Write)
   └─ Featured recent reviews (anonymized previews)
   └─ City statistics: "2,847 reviews in Chicago"

2. Email sign up
   └─ Email + password
   └─ Magic link option
   └─ GDPR consent: "By signing up you agree to our Privacy Policy. We never sell your data."

3. Onboarding tooltip (first review write)
   └─ "Your name is never shown. Only your tenancy period is visible."
   └─ Verification explainer: "The Verified badge shows future renters your review is from a real tenant."
```

---

## Flow 5: Mobile Review Submission

Key scenario: User moves out, still has phone in hand, immediately writes review.

```
1. Opens RentRadar on mobile
2. Searches their address (autofill from history)
3. Property page → "Write a Review"
4. Completes 4-step form on mobile (optimized touch inputs, large tap targets)
5. Optional: takes photos of unit condition right from their camera (final walkthrough moment)
6. Submits — gets confirmation
```

**Mobile requirements:**
- Bottom navigation (not top hamburger)
- Large touch targets (44px minimum)
- Camera access for photo upload
- Offline form draft saved locally (in case they submit later)
