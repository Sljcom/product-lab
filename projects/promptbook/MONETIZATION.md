# Monetization Plan — Promptbook

## 1. Revenue Model

### Primary Revenue Streams

**A. Pro Subscription — $4/month (or $36/year, save 25%)**
- Unlimited prompt storage (vs 50 prompts free)
- Folder/collection organization (vs flat list on free)
- AI-powered auto-categorization (suggests tags based on content)
- Browser extension (one-click save from ChatGPT/Claude/Gemini)
- CSV/JSON export (portability)
- Priority sync and backup

**B. Teams Subscription — $15/user/month**
- Everything in Pro
- Shared prompt library for the whole team
- Admin/editor/viewer roles
- Company-wide prompt templates
- Usage analytics (which prompts get used most)
- Dedicated onboarding support

### Secondary Revenue Streams (Post-Launch)
- **Prompt packs marketplace (Phase 2):** Verified creator prompts sold through Promptbook with 70/30 split (creator/platform). Not launch scope — but a logical extension once community builds.
- **Browser extension Pro feature:** Chrome + Firefox extension that lets you save prompts directly from ChatGPT/Claude without visiting Promptbook. Adds stickiness.

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier | Paid | Our Usage |
|---------|-----------|------|-----------|
| Supabase | 500MB DB, 2GB storage, 50K MAU | $25/mo (Pro) | Free tier until 10K users; $25/mo after |
| Vercel | 100GB bandwidth | $20/mo (Pro) | Free until significant traffic |
| Stripe | 2.9% + 30¢ per transaction | Per transaction | No fixed cost — takes % |

**Monthly burn rate at various user levels:**
- **100 users:** $0/mo (free tiers cover everything)
- **1K users:** $0-25/mo (Supabase may hit free limits)
- **10K users:** $25-50/mo (Supabase Pro + Vercel Pro)
- **100K users:** $100-300/mo (scaling Supabase, CDN)

**Stripe fees on $4/mo subscription:**
- 2.9% + 30¢ = $0.42 per transaction
- Net per Pro user per month: $4.00 - $0.42 = **$3.58**

---

## 3. Revenue Projections

### Key Assumptions
- Freemium conversion rate: 3-5% (industry benchmark for productivity tools: 2-5%)
- Monthly churn: 5% (typical for solo SaaS)
- Growth: primarily viral (public prompt gallery sharing), Product Hunt, Reddit
- Average revenue per user (ARPU): $4/mo initially, growing as teams tier matures

### Monthly Revenue by User Count

| Users | Paying (4%) | MRR | ARR |
|-------|-------------|-----|-----|
| 1,000 | 40 | $160 | $1,920 |
| 5,000 | 200 | $800 | $9,600 |
| 10,000 | 400 | $1,600 | $19,200 |
| 25,000 | 1,000 | $4,000 | $48,000 |
| 50,000 | 2,000 | $8,000 | $96,000 |

**Teams uplift:** If 10% of paying users are on Teams ($15/mo):
- At 50K users: 200 paying on Pro ($3.2K) + 100 on Teams ($1.5K) + corrections = ~$9.5K MRR

---

## 4. Break-Even Analysis

**Monthly costs at scale:**
- Infrastructure: $0-50/mo (heavily free-tiered)
- Stripe fees: 10.5% of revenue
- Domain: $15/year = $1.25/mo

**Break-even:** ~25 paying users ($100/mo) covers all fixed costs comfortably.

**At 5 paying users:** covers domain. Near-zero overhead.

**Real break-even for "worth it as a side project":** 50 paying users = $200/mo = $2,400/year ARR. Achievable within 3 months of launch.

---

## 5. Growth Strategy

### User Acquisition
1. **Product Hunt launch:** Target top-5 day-of launch, get 500-2K email signups
2. **Reddit:** Post to r/ChatGPT (11M members), r/ClaudeAI, r/MachineLearning, r/productivity with genuine posts about prompt organization
3. **Twitter/X:** Viral "my best prompts" sharing from public prompt galleries — each shared page is a marketing touchpoint
4. **YouTube creators:** Reach out to AI tutorial YouTubers to feature Promptbook in "how I organize my prompts" content
5. **Newsletter drops:** Bensbites.co, The Rundown, TLDR AI — these newsletters reach 100K-300K AI enthusiasts
6. **SEO:** "ChatGPT prompt library", "best AI prompts for [role]", "how to save ChatGPT prompts" — all high-intent, low-competition

### Viral Mechanics
- Public prompt gallery pages: share your library → others discover Promptbook
- "Prompt of the week" community feature
- Twitter card embeds showing prompt stats (used X times, shared by Y people)

### Estimated CAC
- Organic (Reddit/Twitter/Product Hunt): $0 true CAC
- Newsletter sponsorship: ~$500 for 1-2 newsletters, ~100-300 signups = $1.67-5 per lead
- **Target CAC:** <$5 for organic channels

### LTV:CAC Ratio
- Monthly churn 5% → average customer lifetime = 20 months
- ARPU $4/mo × 20 months = **LTV = $80**
- At CAC $0-5: **LTV:CAC = 16:1 to infinity** (excellent)

---

## 6. Competitive Pricing Research

| Competitor | Price | What You Get |
|------------|-------|-------------|
| AIPRM (Chrome extension) | $9-49/mo | ChatGPT-only, community prompts, ugly UX |
| Braintrust (enterprise) | $0-custom | Developer tool, version control, A/B testing |
| Notion (generic) | $8-16/mo | No prompt-specific features |
| God of Prompt | $47-97 one-time | Static prompt packs, no organization tool |

**Our position:** $4/mo is 2x cheaper than AIPRM with better UX and cross-tool support. Premium to Notion (more value-add). Better than one-time purchases (we provide ongoing value, organization, sync).

---

## 7. Risk Factors

1. **Market education:** Some users don't realize they need prompt management until they feel the pain. Mitigate with content marketing.
2. **AI companies building this natively:** ChatGPT/Claude could add "save prompt" features. Mitigate by supporting ALL tools, not just one — they won't share prompt data across competitors.
3. **Low willingness to pay:** Power users may not pay $4/mo. Mitigate with generous free tier that creates habit, then upgrade for power features.
4. **Competition from Notion AI features:** Notion could add prompt-specific templates. Mitigate with deeper prompt-specific UX (one-click copy, model tagging, browser extension).

---

## 8. Estimated Return Timeline

| Month | Users | Paying | MRR | Costs | Net |
|-------|-------|--------|-----|-------|-----|
| 1 (Launch) | 200 | 6 | $24 | $5 | +$19 |
| 2 | 500 | 15 | $60 | $5 | +$55 |
| 3 | 1,000 | 30 | $120 | $25 | +$95 |
| 6 | 3,000 | 100 | $400 | $25 | +$375 |
| 9 | 8,000 | 280 | $1,120 | $50 | +$1,070 |
| 12 | 15,000 | 550 | $2,200 | $50 | +$2,150 |
| 18 | 30,000 | 1,200 | $4,800 | $100 | +$4,700 |
| 24 | 60,000 | 2,500 | $10,000 | $200 | +$9,800 |

**Key milestones:**
- Month 1: Cover domain cost. Proof of concept.
- Month 3: $120/mo MRR — beer money. Worth continuing.
- Month 6: $400/mo MRR — covers a developer's hobby time.
- Month 12: $2,200/mo MRR — meaningful side income. Invest in marketing.
- Month 24: $10K/mo MRR — full-time income potential for a solo founder.

**These projections assume modest organic growth only. A single viral moment (newsletter, Twitter, Product Hunt) could dramatically compress the timeline.**
