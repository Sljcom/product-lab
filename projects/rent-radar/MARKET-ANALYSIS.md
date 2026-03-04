# Market Analysis: RentRadar

## Competitor Landscape

| Competitor | Focus | Strengths | Weaknesses | Pricing | Users/Reach |
|-----------|-------|-----------|------------|---------|-------------|
| ApartmentRatings.com | Apartment complex reviews | Large database, established, FTC-compliant review policies | **Landlord-biased** (paid by landlords), allows fake reviews, removed renter responses, "gets paid by landlords rather than renters" | Free for renters; B2B subscription for landlords | Millions of reviews |
| OpenIgloo | NYC-focused tenant reviews | 3M+ NYC renters, rent-stabilized filtering, trusted by tenants | **NYC only** — no national coverage; requires expansion to be a true competitor | Free for renters | 3M+ NYC users |
| Rate The Landlord (ratethelandlord.org) | Landlord-specific reviews | Community-driven, renter-first ethos | Minimal design, basic feature set, no verification, limited discovery | Free | Small, niche |
| WYL.co | Landlord + rental reviews | Founded 2013, first-mover | Very small, limited traction after 10+ years — suggests product-market fit challenges or insufficient marketing | Free | Small |
| Yelp / Google Reviews | General business reviews | Huge user base | Not designed for landlords/renters, reviews easily gamed, no tenancy verification | Free | Dominant but wrong category |
| Zillow / Apartments.com | Listing + light reviews | Massive reach, trusted brands | **Conflict of interest** — they're paid by landlords/property managers for listings; renter reviews are a secondary feature, not core product | Free listings, paid advertising | Dominant |

### Key Competitive Gaps

1. **No nationally-scaled, renter-first verified review platform** — OpenIgloo is the closest but NYC-only; ApartmentRatings has scale but is landlord-biased
2. **No photo evidence feature** — no existing platform allows attaching photos to reviews
3. **No fee transparency layer** — exactly what new laws (2025-2026) require landlords to provide
4. **Verification is missing** — anyone can post fake reviews on most platforms; lease verification is essentially unavailable
5. **No landlord accountability score** — most platforms show star ratings but no behavioral metrics (maintenance response time, deposit return rate, etc.)

## Market Size

- **TAM (Total Addressable Market):** ~44 million US renter households (Census Bureau) = 44M potential users. Global rental market adds another 100M+ in UK, Australia, Canada, Germany. TAM: $500M+ annually (at $10/yr average ARPU across renters + landlord premium subscriptions)
- **SAM (Serviceable Addressable Market):** English-speaking renters in the US, UK, Canada, Australia = ~70M renters. Realistically addressable in 5 years.
- **SOM (Serviceable Obtainable Market):** US renters in top 50 metros in years 1-3. If we reach 1% of US renters: 440,000 users. At $5/mo Pro conversion on 5%: 22,000 × $5 = $110K MRR = $1.32M ARR

### Renter Profile
- 22.4 million multifamily renter households — all-time high (2025)
- Renters ages 22-35 are the most active segment (move frequently, tech-native, reviews-culture)
- 56.4% of renters would write a negative review if fees were unclear/unexpected
- 41% of renters who renew cite landlord responsiveness as a key reason — landlord quality matters enormously

## Trends

### Why Now?
1. **Fee transparency legislation wave (2025-2026):** California AB1248, Colorado HB25-1004 (Feb 2026), NYC FARE Act, Massachusetts, Virginia — all mandating landlord fee disclosure. This puts renter rights in the news and creates tailwind for renter tools.
2. **Landlord Accountability Act of 2025 (H.R.206)** — Federal legislation introduced, raising public awareness of landlord accountability issues.
3. **Rental affordability crisis:** Median rents still 17.2% higher than 2019 despite 28 consecutive months of year-over-year decline. Financial stress drives renters to do more research.
4. **Trust economy maturity:** Renters are fully conditioned to use reviews (Glassdoor, Uber, Airbnb) — the behavior exists, just no renter-specific platform has captured it nationally.
5. **Reddit validation:** Posts asking for "Glassdoor for landlords" consistently get thousands of upvotes — a clear market signal.

### Market Direction
- Rental market **growing**: 506,000 new apartments came online in 2025; multifamily demand at all-time highs
- More renters, more moves, more need for landlord research before signing leases
- Renter rights movement gaining momentum (legislation, advocacy groups, media coverage)

## Our Differentiation

### vs. ApartmentRatings
- **We are renter-funded, not landlord-funded** — our business model aligns with renters, not against them
- We allow photo attachments; they don't
- We offer lease-based verification; they don't
- We show behavioral metrics (deposit return rate, maintenance speed); they show star ratings only

### vs. OpenIgloo
- **National coverage** from day one (OpenIgloo is NYC-only)
- Individual landlord search (not just building address)
- No-login anonymous browsing of reviews

### vs. Rate The Landlord / WYL
- **Superior design and UX** — current options look outdated; we build a product renters actually want to use
- Verification system to prevent fake reviews
- Photo evidence support
- Landlord response system for accountability and fairness

### Unique Angles
1. **Renter-verified reviews** — anonymized lease upload confirms residency without exposing personal data
2. **Landlord behavioral scoring** — maintenance response time score, deposit return rate, eviction history
3. **Fee radar** — tracks hidden fees by property (connects to new 2025-2026 transparency laws)
4. **Photo evidence** — attach photos to reviews (mold, broken fixtures, etc.)
5. **Landlord response portal** — landlords can respond publicly, which builds accountability + helps good landlords too

## Monetization

- **Model:** Freemium with B2B landlord subscriptions
- **Free for renters always** — reading reviews, writing reviews, searching properties
- **Pro for renters ($4.99/mo or $39/yr):** Unlimited saved properties, move-in checklist, landlord contact history tracker, priority review moderation
- **Landlord/Property Manager Pro ($19.99/mo per property):** Claim your property, respond to reviews, view analytics dashboard, badge "Responsive Landlord" status, dispute incorrect reviews
- **Enterprise/Portfolio ($99-299/mo):** Property management companies with 50+ units, bulk property claiming, analytics

### Revenue Path
- Month 1-6: Build renter user base (free)
- Month 6+: Convert active renters to Pro ($4.99/mo) — low price, high value
- Month 3+: Landlord/PM outreach for property claiming — they want to respond to bad reviews
- Year 2: Enterprise PMC subscriptions

## Phase 2 Gate Checklist

- [x] No dominant monopoly making this exact thing (ApartmentRatings has scale but is landlord-biased; OpenIgloo is NYC-only; no renter-first national platform)
- [x] Clear differentiation (renter-funded, verified reviews, photos, national coverage, behavioral scoring)
- [x] Realistic path to 1,000+ users in 6 months (viral via Reddit renter communities, Twitter housing advocates, local Facebook groups)
- [x] Viable monetization (dual-sided freemium: renter Pro + landlord Pro)
- [x] Buildable with web technologies (React + Supabase + Vercel, no special APIs needed)

**Phase 2 PASS — advancing to Phase 3**
