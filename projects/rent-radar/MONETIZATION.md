# Monetization Plan: RentRadar

## 1. Revenue Model

### Primary Revenue Streams

**Stream 1: Renter Pro Subscription ($4.99/mo or $39/yr)**
- Target: Active renters, frequent movers
- Features: Unlimited saved properties, move-in checklist, landlord contact history, priority moderation, ad-free experience
- Conversion rate target: 3-5% of MAU (low price = low barrier)

**Stream 2: Landlord/Property Manager Pro ($19.99/mo per property)**
- Target: Individual landlords (1-10 units) who want to manage their reputation
- Features: Claim property, public response to reviews, analytics dashboard, "Verified Responsive" badge, dispute system
- Motivation: Even one bad review costs landlords tenants; $20/mo to manage reputation is cheap
- Conversion rate target: 5-10% of claimed properties

**Stream 3: Enterprise Property Management ($99–299/mo)**
- Target: Property management companies (50+ units)
- Features: Bulk property claiming, portfolio analytics, dedicated response tools, white-glove onboarding
- Sales motion: Direct outreach to PMCs

### Secondary Revenue Streams

**Stream 4: Featured Placement (opt-in, transparent)**
- "Verified Landlord" badges that appear in search results for landlords who complete their profile and respond to reviews
- Clear disclosure: "Landlord has claimed this property and maintains a complete profile"
- Ethics: Not pay-to-hide-reviews — just pay-to-be-featured as responsive

**Stream 5: Data/Insights Reports (Year 2+)**
- Anonymized aggregate reports for housing advocacy groups, journalists, real estate researchers
- "Worst landlord cities in America" type annual reports = PR + revenue

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier | Paid Tier | Notes |
|---------|-----------|-----------|-------|
| Supabase | 500MB DB, 50K MAU | $25/mo (Pro) | Need Pro at ~1K-5K active users |
| Vercel | 100GB bandwidth | $20/mo (Pro) | Scale as needed |
| Supabase Storage | 1GB free | $0.021/GB | Photos attached to reviews |
| Resend (email) | 100/day free | $20/mo (50K emails) | Verification emails, notifications |
| Stripe | 2.9% + $0.30/transaction | Same | No monthly fee |
| **Total at MVP** | **$0** | **—** | Free tier covers early months |
| **Total at 1K users** | — | **~$45/mo** | Supabase Pro + Vercel Pro |
| **Total at 10K users** | — | **~$150/mo** | +storage, email scaling |
| **Total at 100K users** | — | **~$800/mo** | Supabase Team + storage surge |

### Third-Party Service Costs
- Photo storage: ~$0.021/GB (Supabase Storage) — at 1MB avg photo, 100K photos = $2.10/mo negligible
- Review moderation: Manual at MVP, scale to automated + human review team at 10K+ reviews/mo

---

## 3. Revenue Projections

### Assumptions
- 5% of MAU are Renter Pro ($4.99/mo)
- 7% of claimed properties have Landlord Pro ($19.99/mo)
- 1 property claim per 50 reviews (landlords claim when they see reviews)
- Churn: 10%/mo Renter Pro, 5%/mo Landlord Pro (landlords are stickier)
- ARPU: Renter Pro $4.99; Landlord Pro $19.99; blended ~$8 across paying users

### Monthly Revenue Estimates

| Users (MAU) | Reviews | Claimed Properties | Renter Pro Subs | Landlord Pro | Total MRR |
|-------------|---------|-------------------|-----------------|--------------|-----------|
| 1,000 | 500 | 10 | 50 × $4.99 = $249 | 1 × $19.99 = $20 | **$269/mo** |
| 5,000 | 2,500 | 50 | 250 × $4.99 = $1,247 | 4 × $19.99 = $80 | **$1,327/mo** |
| 10,000 | 5,000 | 100 | 500 × $4.99 = $2,495 | 7 × $19.99 = $140 | **$2,635/mo** |
| 50,000 | 25,000 | 500 | 2,500 × $4.99 = $12,475 | 35 × $19.99 = $700 | **$13,175/mo** |
| 100,000 | 50,000 | 1,000 | 5,000 × $4.99 = $24,950 | 70 × $19.99 = $1,400 | **$26,350/mo** |

*At 100K MAU + Enterprise tier kicking in: projected $35K-50K MRR*

---

## 4. Break-Even Analysis

| Metric | Value |
|--------|-------|
| Monthly fixed costs at launch | $0 (free tier) |
| Monthly fixed costs at 5K MAU | ~$45 |
| Monthly fixed costs at 50K MAU | ~$300 |
| Break-even point (MAU) | ~100-200 users (very low — minimal infrastructure cost) |
| Break-even MRR needed | <$50/mo |
| Projected time to break-even | Month 2-3 (with even 10 Renter Pro subscribers) |

**This is an extremely capital-efficient business.** Infrastructure costs are essentially zero at MVP scale. Break-even happens with fewer than 20 paying users.

---

## 5. Growth Strategy

### User Acquisition

**Organic / Viral (Month 1-6):**
- Reddit: r/renting, r/Tenant, r/personalfinance, r/LegalAdvice — these communities actively ask for this product
- Twitter/X: housing advocates, renter rights orgs (hundreds of thousands of followers)
- TikTok/Instagram: "How I found out my future landlord was a nightmare" content format — viral potential
- Word of mouth: Every bad rental experience becomes a review = organic content creation
- SEO: "reviews of [landlord name]" and "[address] reviews" are zero-competition long-tail keywords at launch

**Community Partnerships (Month 3-12):**
- Renter rights organizations (National Housing Alliance, local tenant unions)
- Law school tenant clinics — recommend RentRadar to clients
- College housing offices — students moving off-campus are ideal users

**Landlord Side (Month 3+):**
- Email landlords when reviews are posted ("Your property has been reviewed — claim it to respond")
- PMC outreach: Property management association conferences and newsletters

### Estimated Customer Acquisition Cost (CAC)
- Organic: ~$0 (Reddit/Twitter posts)
- Content marketing: $50-200/mo for content creation → 200-1,000 organic signups/mo = **$0.05-$0.25 CAC**
- Paid (if needed): Google Ads on "bad landlord review" keywords — estimated $1-3 CPC, 5% CTR-to-signup = **$20-60 CAC**

### Lifetime Value (LTV)
- Renter Pro: $4.99/mo × 12 month avg tenure = **$59.88 LTV**
- Landlord Pro: $19.99/mo × 24 month avg tenure = **$479.76 LTV**
- **LTV:CAC ratio:** Renter: 59:1 organic, 1:1 paid (fine with organic). Landlord: 480:1 — excellent

---

## 6. Competitive Pricing Research

| Competitor | Renter Pricing | Landlord Pricing |
|-----------|----------------|-----------------|
| ApartmentRatings | Free | B2B subscription (exact price undisclosed, estimated $50-200/property/mo) |
| OpenIgloo | Free | Not disclosed |
| Glassdoor (comparable) | Free | $500+/mo for employer branding |
| Trustpilot (comparable) | Free | $250-1,000+/mo for business tier |
| **RentRadar positioning** | **Free + $4.99 Pro** | **$19.99/property — undercutting competitors** |

**Pricing rationale:** We're positioned as affordable-first to drive volume. Landlord Pro at $19.99 is a fraction of what reputation management typically costs ($200-500+/mo on other platforms), making it an easy buy for landlords who care about their reputation.

---

## 7. Risk Factors

**Risk 1: Legal challenges from landlords**
- Defamation threats are possible. Mitigation: Clear moderation policy, verification system reduces fake/false reviews, landlord response system, legal review of ToS
- Precedent: Glassdoor has survived similar challenges — user review platforms have strong Section 230 protections in US

**Risk 2: Gaming the review system**
- Landlords posting fake positive reviews. Mitigation: Lease verification, IP analysis, review velocity monitoring, community flagging
- Renters coordinating fake negative reviews. Mitigation: Same verification + moderation

**Risk 3: Cold start — no reviews = no value**
- Mitigation: Target high-density rental markets (NYC, LA, Chicago, Boston) first. Partner with r/nyc, r/chicago tenant communities for initial review flood. Offer $5 Amazon gift card for first 1,000 verified reviews.

**Risk 4: ApartmentRatings or Zillow builds this feature**
- If ApartmentRatings pivots to renter-funded model, they have scale advantage
- Mitigation: Move fast on trust features they can't easily replicate (verified reviews, renter-first branding)

**Risk 5: Privacy/GDPR issues with lease upload**
- Mitigation: Never store full lease documents — just extract building address + date to verify residency. Build clear privacy policy. All verification data deleted after use.

---

## 8. Estimated Positive Return Timeline

| Month | Users (MAU) | Reviews | MRR | Monthly Costs | Net Monthly |
|-------|-------------|---------|-----|---------------|-------------|
| 1 | 500 | 200 | $0 | $0 | -$0 |
| 2 | 1,200 | 500 | $50 | $0 | +$50 |
| 3 | 2,500 | 1,000 | $175 | $45 | +$130 |
| 6 | 7,000 | 3,000 | $600 | $100 | +$500 |
| 12 | 20,000 | 10,000 | $2,000 | $200 | +$1,800 |
| 18 | 45,000 | 25,000 | $6,000 | $350 | +$5,650 |
| 24 | 80,000 | 50,000 | $15,000 | $600 | +$14,400 |

*Month 2: Break-even (low cost base makes this trivial)*
*Month 12: ~$1,800/mo net — covering solo founder's costs*
*Month 24: $14,400/mo net — profitable indie product*

**Cumulative investment needed:** Under $100 (domain + first month Supabase Pro). Recovers in month 2.
**Path to $1M ARR:** 80K MAU with 5% Pro conversion. Achievable in 24-36 months with consistent growth.
