# Monetization Plan: ScrollGuard

## 1. Revenue Model

### Primary Revenue Stream: Freemium Subscription

| Tier | Price | Features |
|------|-------|----------|
| **Free** | $0 | Basic browsing tracking (last 7 days), content categorization, daily summary, 3 content budgets |
| **Pro** | $2.99/mo or $24.99/yr | Unlimited history, unlimited budgets, weekly email reports, trend analysis (30/90/365 day views), cross-device sync (encrypted), "Attention Report" weekly digest, export data, custom categories, nudge customization |

### Secondary Revenue Streams
1. **Lifetime purchase** ($59.99 one-time) — appeals to privacy-conscious users who don't want recurring charges. Captures revenue from users who would otherwise never subscribe.
2. **Team/workplace plans** (future, $4.99/user/mo) — companies offer ScrollGuard as a digital wellness perk. B2B expansion path after consumer product-market fit is proven.
3. **Referral bonuses** — "Share your improvement" viral loop. Users who share progress cards on social media get 1 week Pro free per referral signup.

### Why No Ads
- A privacy-first tool that shows ads would destroy trust instantly
- The product tracks browsing — showing ads based on browsing data would be a privacy violation
- Subscription-only model reinforces the "we don't sell your data" message

## 2. Cost Analysis

### Infrastructure Costs (Monthly)

| Service | Cost at 1K Users | Cost at 10K Users | Cost at 100K Users |
|---------|------------------|-------------------|---------------------|
| Chrome Web Store | $5 one-time | $5 one-time | $5 one-time |
| Hosting (Vercel — dashboard) | $0 | $20/mo | $100/mo |
| Database (Supabase — sync) | $0 | $25/mo | $75/mo |
| Email service (weekly reports) | $0 | $10/mo | $50/mo |
| Domain + misc | $15/yr | $15/yr | $15/yr |
| **Total monthly** | **~$2** | **~$56** | **~$226** |

### Key Cost Advantage
ScrollGuard's architecture is local-first. The extension does all tracking and categorization on-device. The cloud backend is only needed for:
- Pro feature: cross-device sync (small JSON payloads)
- Pro feature: weekly email reports
- Auth + subscription management

This means costs scale slowly — most free users cost $0/month since they never hit the backend.

## 3. Revenue Projections

**Assumptions:**
- Free-to-paid conversion: 6% (lower than typical SaaS due to "nice-to-have" nature)
- Annual vs monthly split: 40% annual, 60% monthly
- Monthly churn: 5% (moderate — digital wellness has lower stickiness than work tools)
- Blended ARPU (paid users): $2.70/mo (weighted avg of monthly + annual)

| Users | Paid (6%) | Monthly Revenue | Annual Revenue | Total MRR | Costs | Net MRR |
|-------|-----------|-----------------|---------------|-----------|-------|---------|
| 1K | 60 | $162 | - | $162 | $2 | **+$160** |
| 5K | 300 | $810 | - | $810 | $30 | **+$780** |
| 10K | 600 | $1,620 | - | $1,620 | $56 | **+$1,564** |
| 50K | 3,000 | $8,100 | - | $8,100 | $150 | **+$7,950** |
| 100K | 6,000 | $16,200 | - | $16,200 | $226 | **+$15,974** |

## 4. Break-Even Analysis

- **Break-even at ~50 total users** — 3 paid users × $2.99/mo = $8.97 > $2/mo infrastructure cost
- Extremely low break-even due to local-first architecture (near-zero marginal cost per free user)
- The challenge isn't break-even — it's reaching meaningful revenue
- **$1,000 MRR milestone requires ~5,500 total users** (330 paid)
- **$10,000 MRR milestone requires ~60,000 total users** (3,600 paid)

## 5. Growth Strategy

### Organic Channels (Primary — $0 CAC)
1. **Chrome Web Store SEO** — Keywords: "screen time tracker," "browsing tracker," "content diet," "digital wellness." The Web Store has built-in discovery.
2. **Reddit** — r/nosurf (250K+), r/productivity (2.5M+), r/getdisciplined (1.5M+), r/digitalminimalism (100K+). Authentic community engagement, not ads. Posts about digital wellness regularly get 10-50K upvotes.
3. **Product Hunt launch** — Digital wellness category is active. Browser extensions do well on PH (low friction = high tryout rate).
4. **SEO** — Blog content: "How I reduced my Reddit scrolling by 50%," "Your content diet: what you're really feeding your brain," "I tracked my browsing for 30 days — here's what I found." Long-tail keywords with growing search volume.
5. **Social sharing** — "Attention Report" cards shareable to Twitter/Instagram. "I improved my content diet this week" progress sharing. Built-in viral loop.

### Paid Channels (Later — after PMF)
6. **YouTube sponsorships** — Productivity YouTubers (Ali Abdaal, Matt D'Avella, Thomas Frank type audiences). ~$50-200 per sponsorship for micro-influencers. High intent audience.
7. **Podcast ads** — Productivity and self-improvement podcasts. Similar audience.

### Estimated CAC
- Organic channels: $0-1 (content marketing + community)
- Paid channels: $3-8 per install, $50-130 per paid conversion
- **Blended CAC target: $2-5** (heavily organic-weighted)

### LTV Calculation
- Pro monthly: $2.99 × 8 months avg retention = $23.92
- Pro annual: $24.99 × 1.3 avg renewals = $32.49
- Lifetime: $59.99 (one-time)
- **Blended paid LTV: ~$28**
- **LTV:CAC ratio: ~6-14:1** (healthy)

## 6. Competitive Pricing Research

| Competitor | Price | What You Get | Our Positioning |
|-----------|-------|-------------|-----------------|
| RescueTime Free | $0 | Basic tracking, limited history | ScrollGuard Free = better visualization, content categories |
| RescueTime Premium | $6.50-12/mo | Full tracking, focus sessions, goals | ScrollGuard Pro at $2.99 = 54-75% cheaper, better UX |
| Freedom | $3.33-8.99/mo | Website/app blocking, cross-device | Different approach entirely — we track, they block |
| Opal | $20/mo or $100/yr | iOS screen time + blocking | Different platform (iOS vs Chrome). We're 85% cheaper. |
| Cold Turkey | $39-59 one-time | Extreme blocking | Different approach — nuclear vs mindful |
| ActivityWatch | Free (open-source) | Raw activity data | We add visualization, budgets, nudges, reports on top |

### Price Positioning
- **Below RescueTime** — $2.99 vs $6.50-12. Competitive on price.
- **Far below Opal** — $2.99 vs $20/mo. Massively undercut.
- **Above free tools** — ActivityWatch is free but lacks visualization, budgets, reports. ScrollGuard adds the "coaching layer."
- **Lifetime option** — $59.99 is competitive with Cold Turkey ($39-59) and appeals to privacy users who want no recurring billing.

## 7. Risk Factors

1. **"Nice-to-have" problem** — Digital wellness is aspirational, not urgent. Conversion rates (6%) are lower than productivity tools (10-15%). Risk: users install, use for 2 weeks, forget about it. Mitigation: streaks, weekly reports, progress visualization to maintain engagement.

2. **Privacy backlash** — "This extension tracks your browsing" sounds alarming. Even if all data is local, the perception matters. Mitigation: open-source core (optional), clear privacy messaging, "Local-First" badge prominently displayed, no account required for basic tracking.

3. **Chrome Manifest V3 constraints** — New Chrome extension APIs limit background processing. Tab tracking (which URL is active and for how long) should work fine under MV3, but any content-level analysis (what subreddit, what YouTube video) may be harder. Mitigation: stick to domain-level + path-level categorization, avoid deep content analysis.

4. **Low switching cost** — Users can uninstall any time. No data lock-in (which is a feature, not a bug — but means low retention moat). Mitigation: weekly email reports create habit + anticipation; historical trends become valuable over time (can't easily recreate 6 months of data elsewhere).

5. **Platform dependency** — Chrome-only at launch. If Google changes extension policies, blocks screen-time-adjacent extensions, or promotes their own solution, ScrollGuard is at risk. Mitigation: plan Firefox extension as second platform. Diversify.

6. **Market ceiling** — Unlike SaaS tools that businesses adopt, ScrollGuard is a personal tool. Total addressable revenue may be capped at a few million ARR. Mitigation: B2B expansion (workplace wellness) could unlock higher revenue ceiling.

## 8. Estimated Positive Return Timeline

| Period | Users | Paid Users | MRR | Costs | Net | Cumulative |
|--------|-------|-----------|-----|-------|-----|------------|
| **Month 1** (launch) | 500 | 30 | $81 | $2 | +$79 | +$79 |
| **Month 3** | 2,000 | 120 | $324 | $15 | +$309 | +$467 |
| **Month 6** | 5,000 | 300 | $810 | $30 | +$780 | +$2,807 |
| **Month 12** | 15,000 | 900 | $2,430 | $65 | +$2,365 | +$16,997 |
| **Month 18** | 30,000 | 1,800 | $4,860 | $100 | +$4,760 | +$45,557 |
| **Month 24** | 50,000 | 3,000 | $8,100 | $150 | +$7,950 | +$93,257 |

**Key milestones:**
- **Profitable from Month 1** — near-zero infrastructure costs
- **$1,000 MRR by Month 5** — ~3,700 total users
- **$5,000 MRR by Month 18** — ~31,000 total users
- **$10,000 MRR by Month 24+** — ~60,000 total users

Growth is organic-heavy with low marketing spend. The timeline is achievable but requires consistent Reddit/community engagement and Chrome Web Store SEO.

## Comparison to Other Pipeline Ideas

| Metric | ScrollGuard | SkillSprint | DraftTable |
|--------|------------|------------|------------|
| **ARPU (paid)** | $2.70/mo | $3.50/mo | $4.50/mo |
| **Conversion rate** | 6% | 7-10% | 12-15% |
| **Content cost** | $0 (no content) | HIGH (ongoing curation) | LOW (AI-generated) |
| **Infrastructure cost** | VERY LOW (local-first) | LOW | MEDIUM (AI API costs) |
| **Break-even** | ~50 users | ~500 users | ~800 users |
| **Revenue at 10K users** | $1,620/mo | $2,950/mo | $6,800/mo |
| **Revenue at 50K users** | $8,100/mo | $14,750/mo | $34,000/mo |
| **Existential risk** | Chrome policy changes | Duolingo enters market | Low |
| **Build complexity** | MEDIUM (extension + dashboard) | MEDIUM (PWA + content) | HIGH (AI integration) |

**Conclusion:** ScrollGuard has the lowest costs and fastest break-even of any pipeline idea, but also the lowest per-user revenue. It's a volume play — needs 50K+ users to generate meaningful income. The "nice-to-have" risk makes conversion harder. Strongest as a portfolio product alongside higher-ARPU tools.
