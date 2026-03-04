# ScreenBreak — Monetization Plan

## 1. Revenue Model

### Primary Revenue: Lifetime Premium Unlock ($9.99)

One-time payment unlocking advanced features. Positioned as "less than one month of RescueTime, but yours forever."

**Free Tier Includes:**
- Daily screen time tracking (top 10 sites)
- Basic category auto-detection (5 categories)
- Break reminders (20-20-20 rule)
- 3 micro-exercises per break
- Focus mode (block up to 5 sites)
- Daily summary notification

**Premium Unlock Includes:**
- Weekly/monthly trend analytics with heatmaps
- Unlimited focus mode blocklists + scheduled sessions
- Custom categories and classification rules
- 20+ animated micro-exercises
- Focus streaks and achievements
- Weekly wellness report
- Data export (CSV/JSON)
- Custom themes (5 themes)
- Smart break scheduling (adapts to your patterns)

### Secondary Revenue: Theme Packs ($2.99 each, future)

Visual customization packs for the extension popup and dashboard:
- "Forest Calm" — green nature theme
- "Ocean Deep" — blue water theme
- "Sunset Glow" — warm orange/pink theme
- "Midnight" — OLED-friendly dark theme

### Future Revenue: Team Wellness ($4.99/user/mo, future)

Company wellness feature where a team admin gets anonymized aggregate insights (not individual tracking):
- Team average screen time and break compliance
- Department-level wellness trends
- Suggested meeting-free blocks based on focus patterns

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Cost | Notes |
|---------|------|-------|
| Chrome Web Store developer account | $5 one-time | Required to publish |
| Domain (screenbreak.app or similar) | $12/year | For marketing landing page |
| Landing page hosting (Vercel) | $0 | Free tier |
| Payment processing (Stripe/Gumroad) | 2.9% + $0.30 per transaction | Only on premium sales |
| **Total startup cost** | **$17** | |

### Cost at Scale

| Installs | Premium Sales | Revenue | Stripe Fees | Net Revenue | Other Costs | Profit |
|----------|-------------|---------|-------------|-------------|-------------|--------|
| **1,000** | 60 | $599 | $36 | $563 | $1/mo | **$562** |
| **10,000** | 600 | $5,994 | $359 | $5,635 | $1/mo | **$5,634** |
| **50,000** | 3,000 | $29,970 | $1,798 | $28,172 | $1/mo | **$28,171** |
| **100,000** | 6,000 | $59,940 | $3,596 | $56,344 | $1/mo | **$56,343** |

**Key insight:** Browser extensions have near-zero marginal cost per user. All computation happens on the user's machine. The only backend needed is a license key validation (can be a simple serverless function on Vercel, $0).

### Monthly Burn Rate

- **Months 1-24:** $1/mo (domain only)
- **No scaling costs** — the extension runs entirely client-side

---

## 3. Revenue Projections

### Assumptions

- **Install-to-Premium conversion rate:** 5-8% (industry average for free Chrome extensions with premium: 3-7%)
- **Average Chrome Web Store organic installs for a well-positioned productivity extension:** 500-2,000/month after initial launch spike
- **Launch spike:** Product Hunt + Reddit + HN launch drives 2,000-5,000 installs in first month
- **Organic growth:** 15% MoM for first 6 months, slowing to 5-8% MoM

### Revenue at User Milestones

| Total Installs | Premium Sales (6%) | Revenue (cumulative) | Monthly Revenue (steady state) |
|---------------|-------------------|---------------------|-------------------------------|
| **1,000** | 60 | $599 | ~$150 |
| **5,000** | 300 | $2,997 | ~$500 |
| **10,000** | 600 | $5,994 | ~$800 |
| **50,000** | 3,000 | $29,970 | ~$2,500 |
| **100,000** | 6,000 | $59,940 | ~$3,000 |
| **500,000** | 30,000 | $299,700 | ~$5,000 |

### ARPU

- **Blended ARPU (all installs):** $0.60 lifetime
- **Paying user ARPU:** $9.99 lifetime
- **Monthly equivalent (12-month active life):** $0.83/mo per paying user

---

## 4. Break-Even Analysis

### Break-Even Points

| Milestone | Sales Needed | Installs Needed | Revenue | Timeline |
|-----------|-------------|----------------|---------|----------|
| Cover startup ($17) | 2 sales | ~35 installs | $19.98 | Week 1 |
| Cover Year 1 domain ($12) | 2 sales | ~35 installs | $19.98 | Week 1 |
| $500/month income | ~50 sales/month | ~850 installs/month | $500/mo | Month 3-4 |
| $2,000/month income | ~200 sales/month | ~3,300 installs/month | $2,000/mo | Month 8-12 |

**ScreenBreak is profitable from the first two sales.** The near-zero cost structure makes this one of the most capital-efficient product types possible.

---

## 5. Growth Strategy

### User Acquisition Channels

#### Organic (Primary)

1. **Chrome Web Store SEO** — Optimize listing for: "screen time tracker," "break reminder," "digital wellness," "focus mode," "productivity extension." These searches get thousands of monthly queries.
2. **Product Hunt Launch** — Browser extensions consistently perform well. "Free RescueTime alternative" angle.
3. **Reddit** — r/productivity (2.2M members), r/ADHD (1.5M), r/remotework, r/webdev, r/getdisciplined. These communities actively discuss screen time tools.
4. **Hacker News** — "Show HN: ScreenBreak — Free, privacy-first screen time tracker for your browser." Privacy-first angle resonates strongly.
5. **Twitter/X #buildinpublic** — Build in public, share metrics, attract indie hacker community.
6. **Tech Blogs** — Pitch to productivity bloggers, "best Chrome extensions" listicle writers.

#### Viral / Word-of-Mouth

1. **"I take X breaks per day" shareable cards** — Social proof that drives installs
2. **Focus streaks** — "I'm on a 30-day focus streak!" → shareable
3. **Corporate wellness recommendations** — HR teams recommend free tools to employees
4. **Browser extension review sites** — Chrome Stats, Extension Rank, etc.

### CAC and LTV

- **Organic CAC:** $0
- **LTV (paying user):** $9.99
- **LTV (blended):** $0.60
- **LTV:CAC:** Infinite (organic)

---

## 6. Competitive Pricing Research

| Competitor | Price | Model |
|-----------|-------|-------|
| RescueTime | $12/mo ($144/yr) | Subscription |
| Freedom | $8.25/mo ($99/yr) or $159 one-time | Subscription or one-time |
| Cold Turkey | $39 one-time | One-time |
| BlockSite Premium | $3.99/mo ($48/yr) | Subscription |
| Forest (mobile) | $3.99 one-time | One-time |
| **ScreenBreak** | **Free + $9.99 one-time** | **Freemium** |

**Pricing position:** Cheapest one-time option with the most comprehensive feature set. Free tier is more capable than most competitors' paid features.

---

## 7. Risk Factors

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Low conversion rate | Medium | Medium | $9.99 is impulse-buy territory. Free tier demonstrates value before asking for money. |
| Chrome policy changes | Low | High | Follow Manifest V3 guidelines strictly. No remote code execution. |
| Google builds this in | Medium | Medium | Built-in features are always basic. ScreenBreak offers depth and customization. |
| Extension fatigue | Low | Low | Wellness is a growing concern, not a fad. |
| Copycats | Medium | Low | First-mover + community + brand loyalty. Extensions are easy to copy but hard to market. |

---

## 8. Estimated Positive Return Timeline

| Month | Installs (cumulative) | New Premium | Revenue (month) | Revenue (cumulative) | Costs (month) | Net Position |
|-------|---------------------|-------------|-----------------|---------------------|---------------|-------------|
| **1** | 3,000 | 180 | $1,798 | $1,798 | $1 | **+$1,797** |
| **2** | 5,500 | 150 | $1,499 | $3,297 | $1 | **+$3,296** |
| **3** | 8,500 | 180 | $1,798 | $5,095 | $1 | **+$5,094** |
| **4** | 12,000 | 210 | $2,098 | $7,193 | $1 | **+$7,192** |
| **5** | 16,000 | 240 | $2,398 | $9,591 | $1 | **+$9,590** |
| **6** | 21,000 | 300 | $2,997 | $12,588 | $1 | **+$12,587** |
| **7** | 26,000 | 300 | $2,997 | $15,585 | $1 | **+$15,584** |
| **8** | 31,000 | 300 | $2,997 | $18,582 | $1 | **+$18,581** |
| **9** | 37,000 | 360 | $3,596 | $22,178 | $1 | **+$22,177** |
| **10** | 43,000 | 360 | $3,596 | $25,774 | $1 | **+$25,773** |
| **11** | 50,000 | 420 | $4,196 | $29,970 | $1 | **+$29,969** |
| **12** | 58,000 | 480 | $4,795 | $34,765 | $1 | **+$34,764** |
| **18** | 100,000 | 400/mo | $3,996/mo | ~$58,000 | $1 | **+$57,988** |
| **24** | 160,000 | 500/mo | $4,995/mo | ~$90,000 | $1 | **+$89,988** |

### Summary

- **Profitable from day 1** ($17 startup, first 2 sales cover it)
- **$1K+/month by Month 2**
- **$3K+/month by Month 6**
- **$35K+ cumulative Year 1**
- **$90K+ cumulative Year 2**
- **Near-zero ongoing costs** (all client-side)
