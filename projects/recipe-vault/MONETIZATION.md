# Monetization Plan: RecipeVault

## 1. Revenue Model

### Primary Revenue Stream: Pro Subscriptions
**Free tier** (permanent, unlimited recipes):
- Unlimited recipes with title, ingredients, instructions, photos, tags, notes
- Ingredient scaling (any serving count)
- 7-day meal calendar
- Auto-generated grocery list from meal plan
- Full-text search across recipe collection
- Offline access (localStorage-first)
- Recipe print view (browser print dialog — basic)

**Pro tier — $3.99/month or $29/year ($2.42/mo — 39% discount):**
- Cloud sync across all devices (web + mobile browser simultaneously)
- Shareable recipe links — `/recipe/[slug]` with public view option
- Beautiful PDF export: stylized recipe card with custom cover art and branding
- Recipe collections: curated "cookbooks" beyond tag system (e.g., "Holiday Recipes," "Mom's Kitchen")
- "I made this" cooking log — timestamp + notes on each cook; streak tracking
- URL recipe import: paste a recipe URL and auto-parse title/ingredients/instructions
- Priority support

### What's Free Forever
The viral growth mechanism depends on RecipeVault being genuinely excellent without payment:
- Unlimited recipes (no 25-recipe cap like Paprika or most competitors)
- All core cooking tools: scaling, planning, grocery list
- Offline support — works without internet

---

## 2. Cost Analysis

### Infrastructure Costs

| Service | Free Tier | 1K MAU | 10K MAU | 100K MAU |
|---------|-----------|--------|---------|---------|
| **Supabase** (DB + Auth + Storage) | Free (500MB) | Free | $25/mo (Pro) | $200/mo |
| **Supabase Storage** (recipe photos) | Free (1GB) | Free | $5/mo | $50/mo |
| **Vercel** (hosting) | Free | Free | Free | $20/mo |
| **Stripe** (payment processing) | 2.9% + 30¢ | ~$4 | ~$40 | ~$400 |
| **Domain + SSL** | $12/year | $1/mo | $1/mo | $1/mo |
| **Total Monthly Burn** | ~$0 | ~$5/mo | ~$71/mo | ~$671/mo |

### Key Cost Observations
- Supabase Storage for recipe photos is the key scaling cost — need CDN optimization for photos at scale
- Recipe photo storage: assume avg 3 photos per recipe × 500KB each = 1.5MB per recipe. At 100K users × 20 recipes avg = 3TB storage → Supabase Storage at $0.021/GB = $63/mo (manageable)
- Offline-first architecture reduces server load significantly at small scale
- No AI API costs — ingredient parsing is done client-side with regex/parsing logic

---

## 3. Revenue Projections

### Assumptions
- **Free-to-Pro conversion rate:** 3% (cooking apps have slightly higher conversion than games; users invest emotionally in their recipe collection)
- **Annual plan uptake:** 50% of Pro subscribers choose annual ($29/year)
- **Monthly churn:** 4% (cooking apps have great retention — people keep their recipes active)
- **ARPU (blended monthly):** ~$2.80 (mix of $3.99 monthly and $2.42 effective annual)

### Revenue at Key User Milestones

| Metric | 1K MAU | 5K MAU | 10K MAU | 50K MAU |
|--------|--------|--------|---------|---------|
| Pro subscribers (3%) | 30 | 150 | 300 | 1,500 |
| Monthly revenue (ARPU $2.80) | $84/mo | $420/mo | $840/mo | $4,200/mo |
| Annual run rate | $1,008/yr | $5,040/yr | $10,080/yr | $50,400/yr |
| Infrastructure costs | ~$5/mo | ~$25/mo | ~$71/mo | ~$371/mo |
| **Net monthly profit** | **$79/mo** | **$395/mo** | **$769/mo** | **$3,829/mo** |

---

## 4. Break-Even Analysis

**Monthly fixed costs at 10K MAU scale:** ~$71/mo
**Break-even Pro subscribers needed:** 26 subscribers ($71 ÷ $2.80 blended ARPU)
**Break-even MAU needed:** 26 ÷ 3% = ~870 MAU

**Break-even at ~1,000 MAU** — extremely achievable in month 1 of launch.

**TypeTown vs RecipeVault monetization comparison:**
- TypeTown: Break-even at ~4,000 MAU; higher ARPU ($3.80 vs $2.80) due to competitive players
- RecipeVault: Break-even at ~1,000 MAU; lower ARPU but stronger retention and emotional investment

---

## 5. Growth Strategy

### Acquisition Channels

**Organic (Primary):**
- **Sharable recipe links** (Pro) — when someone shares a RecipeVault recipe link, the viewer sees a beautiful recipe page with a "Save to RecipeVault" prompt. Classic viral loop.
- **PDF recipe card export** — exported cards have a subtle "Made with RecipeVault" watermark on free tier → every printed card is an ad
- **"Family recipe digitization" angle** — market RecipeVault as the place to preserve grandma's handwritten recipes digitally. High emotional resonance, high shareability.
- **Pinterest** — recipe content is native to Pinterest; boards linking to RecipeVault recipe pages = organic SEO traffic
- **Meal prep communities** (Reddit: r/MealPrepSunday, r/EatCheapAndHealthy) — share a RecipeVault weekly meal plan as a community post

**Content/SEO:**
- "How to organize recipes digitally" (300K monthly searches)
- "Best recipe manager app 2026" (active comparison queries)
- Individual recipe pages (if public) are naturally SEO-indexable — long-tail traffic from dish names

**App Stores:**
- Progressive Web App (PWA) with "Add to Home Screen" — App Store equivalent UX without submission friction
- Eventually: native wrapper (Capacitor) for iOS/Android App Store presence

### Unit Economics

| Metric | Value |
|--------|-------|
| **CAC** | ~$0 (organic/viral — recipe sharing, PDF cards) |
| **LTV** | $2.80/mo × 1/4% churn = ~$70 lifetime |
| **LTV:CAC Ratio** | ~70:0 (organic) |
| **Payback Period** | Month 1 |

---

## 6. Competitive Pricing Research

| Product | Price | Positioned As |
|---------|-------|---------------|
| Paprika (iOS) | $5 one-time | Premium recipe manager |
| Mealime Pro | $6/mo | Meal planning subscription |
| AnyList Pro | $12/year | Grocery + recipe |
| BigOven Pro | $3/mo | Recipe database |
| Crouton | $15/year | iOS recipe manager |
| Plan to Eat | $8/mo | Recipe + meal planning |

**RecipeVault's pricing position ($3.99/mo or $29/yr):**
- Cheaper than Mealime and Plan to Eat
- Comparable to BigOven Pro but far better UX
- Better deal than Crouton (more features, cross-platform)
- Annual plan ($29/yr = $2.42/mo) is extremely competitive

The key differentiation: competitors charge for features RecipeVault gives free (unlimited recipes, scaling, basic meal planning). RecipeVault charges Pro only for sync + sharing + community features — users who invest deeply naturally want these.

---

## 7. Risk Factors

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Users satisfied with free tier (no conversion) | High | Medium | Build sharing and family features that create pull to Pro |
| Photo storage costs spike at scale | Medium | Medium | Enforce image compression, lazy load, consider Cloudflare Images |
| Paprika releases a major redesign | Low | High | Ship fast; RecipeVault's web + offline + free tier are structural advantages |
| URL recipe import (Pro feature) breaks on recipe site changes | High | Low | Clearly marked as "best effort"; manual entry always works |
| App Store competition from well-funded apps | Medium | Medium | PWA avoids App Store discoverability problem; web-first strategy |

---

## 8. Month-by-Month Projection to Profitability

| Month | Users (MAU) | Pro Subs | Monthly Revenue | Monthly Costs | Net |
|-------|-------------|---------|-----------------|---------------|-----|
| Month 1 (launch) | 500 | 15 | $42 | $5 | **+$37** |
| Month 2 | 1,200 | 36 | $101 | $5 | **+$96** |
| Month 3 | 2,500 | 75 | $210 | $5 | **+$205** |
| Month 4 | 4,000 | 120 | $336 | $25 | **+$311** |
| Month 6 | 7,000 | 210 | $588 | $40 | **+$548** |
| Month 9 | 12,000 | 360 | $1,008 | $60 | **+$948** |
| Month 12 | 20,000 | 600 | $1,680 | $100 | **+$1,580** |
| Month 18 | 40,000 | 1,200 | $3,360 | $250 | **+$3,110** |
| Month 24 | 70,000 | 2,100 | $5,880 | $440 | **+$5,440** |

**Key milestones:**
- **Profitable from Month 1** — minimal infrastructure cost at launch
- **$1K/mo revenue by Month 9** — at 360 Pro subscribers (~12K MAU)
- **$5K/mo by Month 24** — strong indie product ($70K ARR)
- **$100K ARR** — at ~150K MAU with 3% conversion (4,500 Pro subs × $2.80 × 12 = $151K ARR)

**Positive return timeline:** Month 1. RecipeVault has extremely low startup costs and high user retention (people keep their recipe collections long-term).
