# Monetization Plan: PaletteSnap

## 1. Revenue Model

### Primary Revenue Stream: Freemium + One-Time Purchases

**Free Tier (always):**
- Upload 1 image per day
- Generate color palette (5 colors) + 2 font pairing suggestions
- Preview brand card in browser
- Share brand card as a link (hosted on palettesnap.com)

**One-Time Brand Kit Export ($4.99):**
- Download full brand kit as ZIP: PNG card, hex codes TXT, CSS variables file, font names and Google Fonts links
- No subscription, no account required — anonymous purchase
- Impulse buy: user generates their brand, loves it, pays $5 to download
- Estimated conversion: 15-25% of users who generate a kit

**Pro Plan ($3.99/mo or $29/yr):**
- Unlimited uploads and kit generations
- Save up to 50 brand kits (for multiple brands/clients)
- Export to CSS/Tailwind config variables
- Extended font library (premium Google Fonts pairings + font usage guides)
- High-res PNG + vector-safe export
- "Made for [Name]" branded card removal
- Priority generation during peak hours
- Target: freelancers who create brand kits for clients, power solopreneurs

### Secondary Revenue Stream: Affiliate / Referrals (Year 2)
- When users get font suggestions, link to Fontsource/Adobe Fonts for their chosen fonts
- When users want to apply their brand in Canva/Figma, affiliate or co-marketing partnerships
- Estimated: minimal at start, could add 5-10% to revenue at scale

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier | Paid | Notes |
|---------|-----------|------|-------|
| Vercel | 100GB/mo bandwidth | $20/mo Pro | MVP on free tier |
| Supabase | 500MB DB, 1GB storage | $25/mo Pro | For saved kits (Pro users) |
| Google Fonts API | Free | Free | No cost ever |
| Stripe | 2.9% + $0.30/txn | Same | Only on one-time purchases/subscriptions |
| Image processing | Client-side (free) | — | color-thief.js runs in browser |
| **MVP Total** | **$0/mo** | — | Fully free tier at launch |
| **At 1K MAU** | — | **$0** | Still on free tiers |
| **At 10K MAU** | — | **~$45/mo** | Supabase Pro if saving kits |
| **At 100K MAU** | — | **~$150/mo** | Vercel + Supabase Pro |

**Key advantage:** Color extraction is 100% client-side (no server processing costs). The app is essentially a static site + database for saved kits. Costs scale very slowly.

---

## 3. Revenue Projections

### Assumptions
- 25% of users who complete a full kit generation attempt to download it
- 15% of those complete the $4.99 one-time purchase (conversion on intent: ~4% of all sessions)
- 2% of MAU subscribe to Pro ($3.99/mo)
- Churn: 12%/mo Pro (typical SaaS tool churn)
- Average session-to-kit-generation: 60% (users who start actually generate something)

| Sessions/mo | Kit Generates | One-Time Purchases | Pro Subs | MRR |
|-------------|--------------|-------------------|----------|-----|
| 1,000 | 600 | 9 × $4.99 = $45 | 20 × $3.99 = $80 | **$125** |
| 5,000 | 3,000 | 45 × $4.99 = $225 | 100 × $3.99 = $399 | **$624** |
| 10,000 | 6,000 | 90 × $4.99 = $449 | 200 × $3.99 = $798 | **$1,247** |
| 50,000 | 30,000 | 450 × $4.99 = $2,246 | 1,000 × $3.99 = $3,990 | **$6,236** |
| 100,000 | 60,000 | 900 × $4.99 = $4,491 | 2,000 × $3.99 = $7,980 | **$12,471** |

---

## 4. Break-Even Analysis

| Metric | Value |
|--------|-------|
| Monthly fixed costs at MVP | $0 |
| Monthly fixed costs at 10K sessions | ~$45 |
| Monthly fixed costs at 100K sessions | ~$150 |
| Break-even (zero costs) | Immediate — first $4.99 purchase |
| Break-even (at $45/mo cost level) | ~10 one-time purchases/mo |
| Time to break-even | Month 1 (if launched well) |

**Essentially zero-cost to run** at MVP scale. Break-even is trivially easy.

---

## 5. Growth Strategy

### Acquisition Channels

**SEO (Primary Driver):**
- "color palette generator from image" — high volume, moderate competition
- "brand color palette for small business" — commercial intent
- "font pairing for brand" — underserved keyword
- "instant brand kit online" — low competition, growing search volume
- Long-tail: "[industry] color palette" (e.g., "bakery color palette", "tech startup color palette")
- Content strategy: "10 color palettes for [industry]" articles with PaletteSnap embeds

**Product Hunt Launch:**
- Single launch generates 500-5,000 signups on day 1
- Position: "Instant brand kit for non-designers — upload a photo, get your brand in 30 seconds"
- Expected: Top 5 of the day = 2,000-10,000 visits

**Reddit:**
- r/entrepreneur, r/smallbusiness, r/startups, r/etsy, r/webdev
- Share as "I built this because I needed it" post — authentic, viral in these communities
- Demo in comments: "I just snapped a photo of my product and it generated my entire brand palette"

**Twitter/X / LinkedIn:**
- Before/after content: "I spent 30 seconds on PaletteSnap and have my brand now"
- Tag target communities: #solopreneur, #smallbusiness, #buildinpublic

**Word of Mouth:**
- Shareable brand card URL on palettesnap.com → every download = marketing impression
- "Made with PaletteSnap" attribution on free tier cards (removed on Pro)

### CAC
- Organic only at launch: effectively $0
- Content/SEO investment: ~$0-50/mo in tools
- Expected blended CAC: < $2 (almost entirely organic)

### LTV
- One-time buyer: $4.99 (single transaction)
- Pro subscriber: $3.99/mo × 8 month avg tenure = $31.92 LTV
- Blended LTV (70% one-time, 30% Pro): ~$13

### LTV:CAC Ratio: 13:1 (excellent for organic-first growth)

---

## 6. Competitive Pricing Research

| Product | Price | What You Get |
|---------|-------|-------------|
| Coolors.co Pro | $3/mo | Palette only, more palettes |
| Canva Pro | $14.99/mo | Whole design platform (overkill) |
| Looka Brand Subscription | $96/yr | Logo + brand kit (but you need their logo) |
| Adobe Creative Cloud | $59.99/mo | Everything (massive overkill) |
| Freelance designer (brand kit) | $500-3,000 one-time | Full branding package |
| **PaletteSnap one-time** | **$4.99** | Complete brand kit download |
| **PaletteSnap Pro** | **$3.99/mo** | Unlimited kits + exports |

**Positioning:** Cheapest full-brand-kit option on the market. Underprice on purpose at launch to drive volume and word-of-mouth.

---

## 7. Risk Factors

**Risk 1: Low barrier to copy**
- A developer could clone the core feature in a weekend
- Mitigation: Win on design, brand, SEO, community trust — not technical moat. First-mover brand recognition matters.

**Risk 2: Canva adds instant brand-from-image feature**
- Canva has brand kit but it requires manual input. If they add image-to-brand pipeline, it's a threat.
- Mitigation: We can move faster on UX refinements; our tool is a single-purpose tool vs. their bloated platform

**Risk 3: Low ARPU**
- Average revenue per user is low ($4.99 one-time or $3.99/mo)
- Mitigation: Need volume. 100K sessions/mo is realistic with SEO + Product Hunt. At scale, $12K MRR is strong for a solo product.

**Risk 4: Font pairing is subjective**
- Users may disagree with auto-suggested fonts
- Mitigation: Show 3 different pairing options; let user swap fonts from a curated list

---

## 8. Month-by-Month Projection to Profitability

| Month | Sessions/mo | Revenue | Costs | Net |
|-------|-------------|---------|-------|-----|
| 1 | 500 | $25 | $0 | +$25 |
| 2 | 1,500 | $75 | $0 | +$75 |
| 3 | 3,000 | $200 | $0 | +$200 |
| 6 | 8,000 | $600 | $45 | +$555 |
| 12 | 25,000 | $2,000 | $100 | +$1,900 |
| 18 | 60,000 | $5,500 | $150 | +$5,350 |
| 24 | 100,000 | $12,000 | $200 | +$11,800 |

*Profitable from day one (literally month 1 with just 5 one-time purchases)*
*$11,800/mo net at month 24 — strong indie product revenue*
*Path to $1M ARR: ~100K sessions/mo sustained = achievable with SEO investment*
