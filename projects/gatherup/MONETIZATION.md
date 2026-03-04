# Monetization Plan: GatherUp

**Date:** 2026-02-17

---

## 1. Revenue Model

### Primary Revenue: Freemium Subscription

| Plan | Price | Includes |
|------|-------|----------|
| **Free** | $0 | Unlimited events, up to 25 guests/event, basic RSVP tracking, dietary preference collection, potluck list, photo sharing, basic event themes |
| **Pro Monthly** | $4.99/mo | Unlimited guests, post-event cost splitting, premium event themes, thank-you notes, recurring events, event analytics, priority support |
| **Pro Annual** | $39.99/yr ($3.33/mo) | Everything in Pro Monthly at 33% discount |
| **Per-Event Premium** | $2.99/event | Pro features for a single event (for occasional hosts who don't want a subscription) |

### Why This Pricing

- **Free tier is generous** — 25 guests covers 90% of casual events (dinner parties 6-12, game nights 6-10, birthday parties 15-25). Users don't feel constrained.
- **$4.99/mo sits below the "latte threshold"** — affordable for budget-conscious hosts. Below Punchbowl ($6.99-12.99/mo), far below Luma ($59-69/mo).
- **Per-event option** is unique — addresses the "I don't want another subscription" objection. Perfect for someone who hosts 2-3 big parties a year.
- **Annual plan** provides a predictable revenue base and reduces churn.

### Secondary Revenue Streams (Post-MVP)

| Stream | Revenue Model | Timeline |
|--------|--------------|----------|
| **Premium themes marketplace** | One-time purchase ($1.99-4.99 per theme pack) | Month 6 |
| **Venue/vendor recommendations** | Affiliate commission (10-15% referral fee) | Month 9 |
| **Photo prints** | Integration with print-on-demand (commission) | Month 12 |
| **Gift registry affiliate** | Links to gift registries (affiliate commission) | Month 12 |

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier Limit | When We Need to Pay | Cost When Paid |
|---------|----------------|---------------------|----------------|
| **Supabase** | 500MB DB, 50K MAU, 2GB bandwidth | >50K active users | $25/mo (Pro) |
| **Vercel** | 100GB bandwidth, 100K invocations | >100K visits/mo | $20/mo (Pro) |
| **Stripe** | 2.9% + $0.30 per transaction | Always (scales with revenue) | Variable |
| **Domain** | N/A | Day 1 | $12/year |
| **Email (Resend)** | 3,000 emails/mo free | >3,000 emails/mo | $20/mo |
| **Image storage (Supabase)** | 1GB included | >1GB photos | Included in Supabase Pro |

### Monthly Burn Rate by User Level

| Users | DB/Hosting | Email | Stripe Fees | Total Monthly Cost |
|-------|-----------|-------|-------------|-------------------|
| **100 users** | $0 (free tiers) | $0 | $0 (minimal paid users) | **~$1/mo** (domain amortized) |
| **1,000 users** | $0 (free tiers) | $0 | ~$5 | **~$6/mo** |
| **10,000 users** | $45 (Supabase + Vercel Pro) | $20 | ~$50 | **~$115/mo** |
| **50,000 users** | $95 (Supabase + Vercel + storage) | $50 | ~$250 | **~$395/mo** |
| **100,000 users** | $195 (scaled infrastructure) | $100 | ~$500 | **~$795/mo** |

### Third-Party Service Costs
- Stripe: 2.9% + $0.30 per transaction (standard, scales with revenue)
- No expensive API costs (unlike AI-powered products)
- No physical goods/inventory
- No SMS costs (web-based notifications, email for reminders)

---

## 3. Revenue Projections

### Assumptions
- **Freemium conversion rate:** 2.5% (industry benchmark for consumer apps: 1-3%)
- **Annual plan adoption:** 40% of paid users choose annual (60% monthly)
- **Per-event purchases:** 5% of active free users buy per-event at least once per year
- **Monthly churn (subscription):** 5% (industry average for consumer subscriptions)
- **ARPU (Average Revenue Per User):** $0.15/mo across all users (free + paid blended)

### Revenue by User Count

| Metric | 1K Users | 5K Users | 10K Users | 50K Users | 100K Users |
|--------|----------|----------|-----------|-----------|------------|
| **Free users** | 975 | 4,875 | 9,750 | 48,750 | 97,500 |
| **Paid subscribers** | 25 | 125 | 250 | 1,250 | 2,500 |
| — Monthly ($4.99/mo) | 15 | 75 | 150 | 750 | 1,500 |
| — Annual ($39.99/yr = $3.33/mo) | 10 | 50 | 100 | 500 | 1,000 |
| **Per-event purchases** | ~49 events/yr | ~244/yr | ~488/yr | ~2,438/yr | ~4,875/yr |
| **Monthly subscription revenue** | $108 | $542 | $1,083 | $5,417 | $10,833 |
| **Annual subscription revenue** | $400/yr | $2,000/yr | $4,000/yr | $20,000/yr | $40,000/yr |
| **Per-event revenue** | $147/yr | $731/yr | $1,463/yr | $7,313/yr | $14,625/yr |
| **Total Monthly Revenue** | ~$154 | ~$770 | ~$1,539 | ~$7,694 | ~$15,388 |
| **Total Annual Revenue** | ~$1,843 | ~$9,217 | ~$18,433 | ~$92,167 | ~$184,333 |

### Revenue Math Detail

**Monthly subscriber revenue (per month):**
- Monthly subscribers: 60% of paid × $4.99 = e.g., at 10K users: 150 × $4.99 = $748.50
- Annual subscribers: 40% of paid × $3.33/mo equivalent = e.g., at 10K users: 100 × $3.33 = $333
- Per-event: 5% of free × 1 purchase/year × $2.99 ÷ 12 = e.g., at 10K users: 488 × $2.99 ÷ 12 = $121.50
- **Total at 10K users: ~$1,203/mo before Stripe fees**

*(Note: Stripe takes 2.9% + $0.30 per transaction, reducing net revenue by approximately 6-8%)*

---

## 4. Break-Even Analysis

### Fixed Monthly Costs by Stage

| Stage | Monthly Cost | When |
|-------|-------------|------|
| **Pre-launch** | ~$1/mo (domain only) | Month 0 |
| **Early (0-1K users)** | ~$5/mo | Month 1-3 |
| **Growth (1K-10K users)** | ~$115/mo | Month 4-8 |
| **Scale (10K-50K users)** | ~$395/mo | Month 9-18 |

### Break-Even Points

| Scenario | Users Needed | Paid Subscribers | Monthly Revenue | Monthly Cost | Timeline |
|----------|-------------|-----------------|-----------------|-------------|----------|
| **Covers infrastructure** | 1,000 | 25 | ~$154/mo | ~$5/mo | Month 3-4 |
| **Covers infra + email** | 5,000 | 125 | ~$770/mo | ~$115/mo | Month 6-8 |
| **Sustainable (covers everything + time)** | 25,000 | 625 | ~$3,847/mo | ~$250/mo | Month 12-18 |
| **Profitable (covers opportunity cost)** | 50,000+ | 1,250+ | ~$7,694/mo | ~$395/mo | Month 18-24 |

**Key insight:** Infrastructure break-even is very early (~1,000 users) because free-tier services keep costs near-zero. The real break-even question is "when does revenue justify the time invested?" At $4K-8K/month (25K-50K users), this becomes a meaningful side revenue or fundable business.

---

## 5. Growth Strategy

### User Acquisition Channels

| Channel | Strategy | CAC Estimate | Expected Volume |
|---------|----------|-------------|----------------|
| **Viral loop** | Every event exposes 10-50 guests who see GatherUp | $0 (organic) | Primary growth driver |
| **SEO** | "Best Evite alternative," "potluck organizer app," "RSVP with dietary" | $0 (organic) | 500-2K visitors/mo at month 6 |
| **Product Hunt** | Launch for early adopter traction | $0 | 500-2K signups in launch week |
| **Reddit** | Organic posts in r/hosting, r/party, r/dinnerparty, r/frugal | $0 | 200-500 users/mo |
| **TikTok/Instagram** | "Dinner party TikTok" content, event planning tips | $0-50/mo (boosted posts) | 100-500 users/mo |
| **Referral program** | "Invite a friend to host, both get 1 month Pro free" | ~$4.99 per referral | High-quality leads |
| **Partnerships** | Food bloggers, recipe sites, lifestyle influencers | $50-200 per partner | Variable |

### Viral Coefficient Modeling

| Metric | Conservative | Moderate | Optimistic |
|--------|-------------|----------|-----------|
| Average guests per event | 12 | 18 | 25 |
| Guests who see GatherUp brand | 100% | 100% | 100% |
| Guests who visit event page | 80% | 85% | 90% |
| Guests who later host own event | 3% | 5% | 8% |
| **Viral coefficient (K)** | 0.29 | 0.77 | 1.80 |
| **Growth type** | Slow linear | Near-viral | Exponential |

At K > 1.0 (optimistic), each event creates more than one new host — true viral growth. Even at K = 0.5-0.8 (moderate), growth compounds meaningfully over 12 months.

### Customer Acquisition Cost (CAC) & Lifetime Value (LTV)

| Metric | Value | Notes |
|--------|-------|-------|
| **CAC (organic/viral)** | ~$0.50-1.00 | Most users come from event links (free) + SEO |
| **CAC (paid, if used)** | ~$3-5 | Social ads targeting event planners |
| **LTV (free user)** | $0.50 | Exposure value + occasional per-event purchase |
| **LTV (monthly subscriber)** | $49.90 | Average 10-month retention × $4.99/mo |
| **LTV (annual subscriber)** | $79.98 | Average 2-year retention × $39.99/yr |
| **Blended LTV** | ~$3.75 | Weighted across free (97.5%) and paid (2.5%) |
| **LTV:CAC ratio** | 3.8-7.5x | Healthy (benchmark: 3:1 minimum) |

---

## 6. Competitive Pricing Research

| Competitor | Pricing Model | Annual Cost (for casual host) | Notes |
|-----------|--------------|------------------------------|-------|
| **Partiful** | Free (VC-funded) | $0 | Unsustainable long-term. Will eventually monetize. |
| **Evite** | Freemium + per-event | $0-100 (varies by event) | Free tier has aggressive ads. Premium per-event pricing. |
| **Paperless Post** | Pay-per-invite (coins) | $30-150 (depending on events) | Confusing coins pricing. Expensive for casual use. |
| **Punchbowl** | Subscription | $84-156/year ($6.99-12.99/mo) | Expensive for occasional hosts. |
| **Apple Invites** | Requires iCloud+ | $12-156/year (iCloud+ cost) | Apple-only. Host must have subscription. |
| **Luma** | Freemium + enterprise | $0-828/year ($0-69/mo) | Overkill for casual events. |
| **RSVPify** | Subscription | $72/year | Professional/wedding focus. |
| **Splitwise** (indirect) | Freemium | $36/year ($3/mo Pro) | Only does expense splitting. |
| **GatherUp** | Freemium | **$0-49.99/year** | Free core with generous limits. Pro for power users. |

### Pricing Positioning
GatherUp sits **below Punchbowl and RSVPify** but offers more features. It's **above Partiful** (which is free) but with a sustainable revenue model. The per-event option ($2.99) is unique — no competitor offers "pay only when you need Pro features."

---

## 7. Risk Factors

### Monetization Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Partiful stays free indefinitely** | High | Differentiate on features (dietary, cost split, thank-you), not price. Partiful will monetize eventually. |
| **Low conversion rate (<1%)** | High | Generous free tier drives volume. Per-event purchases supplement subscriptions. Optimize upgrade prompts at high-value moments (e.g., when host needs >25 guests). |
| **Churn from seasonal usage** | Medium | Recurring events feature keeps users engaged. Annual plans lock in revenue. Post-event features (photos, thank-you) create engagement loops. |
| **Apple/Google build better** | Medium | Web-first approach works everywhere. Full lifecycle integration is complex — big companies usually build simpler tools. |
| **Price sensitivity in target market** | Medium | Free tier covers most needs. Paid features are genuinely valuable (cost splitting alone saves users the $3/mo Splitwise Pro cost). |

### Market Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Social event frequency continues declining** | Low | Trend is rebounding post-pandemic. Dinner party renaissance is a strong tailwind. |
| **"Good enough" with group texts** | Medium | Position as the next step up: "Group texts plan parties. GatherUp makes parties happen." |
| **Crowded market** | Medium | No one does the full lifecycle. Differentiation is real and defensible. |

---

## 8. Estimated Positive Return Timeline

### Month-by-Month Projection (Conservative)

| Month | Users | Paid Users | Monthly Revenue | Monthly Cost | Net Position | Cumulative |
|-------|-------|-----------|-----------------|-------------|-------------|-----------|
| **0 (Pre-launch)** | 0 | 0 | $0 | $1 | -$1 | -$1 |
| **1** | 200 | 3 | $15 | $1 | +$14 | +$13 |
| **2** | 500 | 8 | $40 | $2 | +$38 | +$51 |
| **3** | 1,000 | 20 | $100 | $5 | +$95 | +$146 |
| **4** | 2,000 | 45 | $225 | $10 | +$215 | +$361 |
| **5** | 3,500 | 80 | $400 | $50 | +$350 | +$711 |
| **6** | 5,000 | 125 | $625 | $115 | +$510 | +$1,221 |
| **7** | 7,000 | 175 | $875 | $130 | +$745 | +$1,966 |
| **8** | 10,000 | 250 | $1,250 | $150 | +$1,100 | +$3,066 |
| **9** | 14,000 | 350 | $1,750 | $200 | +$1,550 | +$4,616 |
| **10** | 18,000 | 450 | $2,250 | $250 | +$2,000 | +$6,616 |
| **11** | 23,000 | 575 | $2,875 | $300 | +$2,575 | +$9,191 |
| **12** | 30,000 | 750 | $3,750 | $350 | +$3,400 | +$12,591 |
| **18** | 60,000 | 1,500 | $7,500 | $500 | +$7,000 | +$38K |
| **24** | 100,000 | 2,500 | $12,500 | $800 | +$11,700 | +$100K+ |

### Key Milestones

| Milestone | Target | When |
|-----------|--------|------|
| Infrastructure break-even | Revenue > hosting costs | Month 1 (almost immediate) |
| First $1K month | $1,000 MRR | Month 8 |
| First $5K month | $5,000 MRR ($60K ARR) | Month 14-16 |
| Meaningful side income | $3K-5K/mo net | Month 12-18 |
| Full sustainability | $10K+/mo net | Month 18-24 |

### Total Investment Required

| Category | Cost | Notes |
|----------|------|-------|
| **Infrastructure (Year 1)** | ~$1,200 | Supabase, Vercel, domain, email (mostly free tier first 6 months) |
| **Marketing (Year 1)** | $0-500 | Organic-first strategy. Optional boosted social posts. |
| **Legal (privacy policy, terms)** | $0 | Self-generated, can pay for review later |
| **Total Year 1 investment** | **$0-1,700** | Well under $1,000 budget constraint for months 1-6 |

---

## Summary

GatherUp has a viable freemium business model targeting a growing market with clear differentiation. The unique combination of dietary preference collection, post-event cost splitting, potluck coordination, and thank-you notes creates a product that replaces 3-5 separate tools with one integrated experience.

**Key numbers:**
- Break-even on infrastructure: Month 1 (near-zero costs at small scale)
- First $1K MRR: ~Month 8
- $5K MRR ($60K ARR): ~Month 14-16
- Total investment needed: Under $1,000 for first 6 months
- LTV:CAC ratio: 3.8-7.5x (healthy)

**Biggest risk:** Partiful adding lifecycle features. **Biggest opportunity:** Being the first to nail the full event lifecycle while Partiful chases growth without revenue.
