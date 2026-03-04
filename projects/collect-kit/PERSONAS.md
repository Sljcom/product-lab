# Persona Testing: CollectKit

## Persona 1: Marcus, 34 — The Card Collector

**Profile:**
- Age: 34, software engineer, suburban dad
- Hobby: Sports card collector (NFL + NBA) for 5 years — started during COVID
- Collection size: ~600 cards across two binders; ~$3,000 estimated value
- Tech comfort: High — uses apps daily, comfortable with subscriptions
- Current tools: Photos app for pictures, spreadsheet for tracking, Facebook groups for trading
- Monthly spend on hobby: $100-200/month on packs + singles

**Goals & Frustrations:**
- Wants to know the real-time value of his entire collection without scanning 600 cards individually
- Frustrated that CollX keeps misidentifying cards and has inaccurate prices
- Wants to find trade partners without paying marketplace fees just to browse
- Wishes he could show off his collection to friends ("my shelf" link he could share)

**Discovery:** Reddit post in r/tradingcards — "Built an app that tracks all your cards across categories, with a public collection profile"

**Simulated Journey:**
1. Sees Reddit post, clicks — "Oh interesting, shows the actual UI"
2. Registers in 30 seconds (email + password)
3. Adds first card by searching: "PSA 9 Patrick Mahomes 2017 Rookie" — finds it in database, adds condition + purchase price
4. Adds 10 more — "This is fast, I like it"
5. Goes to his public profile page — shares it to Twitter: "Here's my collection"
6. Browses trade feed — finds another user with an Aaron Rodgers he wants, marks it as offer
7. **Aha moment:** "I can see my total collection value changing as market moves"
8. Month 2: Free tier at 200 items — "I have 600 cards, I need to upgrade"
9. Pays $5.99/mo — "Way cheaper than CollX and this actually works"

**Would they pay?** YES — at $5.99/mo, this replaces CollX ($10/mo) with a better product. Marcus is already paying for a hobby subscription.

**Objections:**
- "Does it have my cards in the database?" → Critical — database coverage must be deep for sports cards
- "Will the prices be accurate?" → Must source from eBay sold listings or community pricing
- "What if the app dies?" → CSV export mitigates lock-in fear

**Verdict:** 5/5 — Tries it, pays for Pro, becomes core user

---

## Persona 2: Elena, 28 — The Vinyl Obsessive

**Profile:**
- Age: 28, graphic designer, Brooklyn apartment
- Hobby: Vinyl records collector — 180 records (mostly 70s/80s rock + indie)
- Tech comfort: High — design background, appreciates beautiful apps
- Current tools: Discogs for tracking + marketplace, spreadsheet for "want list"
- Monthly spend: $50-100 on records at local shops

**Goals & Frustrations:**
- Uses Discogs but hates the dated UI and the fact there are no images on most listings
- Wants a more visual "shelf" view of her collection (show the album art grid)
- Gets frustrated that Discogs marketplace has poor buyer protection
- Wants to discover other collectors who love the same artists

**Discovery:** Someone in r/vinyl shares their CollectKit collection link — "wow this is gorgeous, what is this?"

**Simulated Journey:**
1. Clicks shared collection link — sees a beautiful grid of album artwork
2. Signs up to create her own — "I've been wanting something like this since forever"
3. Searches "Fleetwood Mac Rumours 1977 UK press" — finds it, adds it
4. Adds 20 records over 20 minutes — "importing from Discogs would be faster"
5. Reaches out to support: "Can I import from Discogs?" — currently on roadmap (Pro feature)
6. Public profile: shares her "vinyl shelf" to Instagram story — 3 friends sign up
7. At 200 records (close to limit), upgrades to Pro for Discogs sync + unlimited
8. **Aha moment:** "This is the beautiful Discogs replacement I always wanted"

**Would they pay?** YES — Elena is actively frustrated with Discogs and wants to pay for a better experience. $5.99/mo is less than she spends on one record.

**Objections:**
- "Will all my records be in the catalog?" → Discogs has 50M+ releases; our database must rival this eventually
- "Can I import from Discogs?" → Pro feature — bulk import from Discogs wantlist CSV
- "Does it have marketplace features?" → Not at launch, trade matching only (no payments)

**Verdict:** 4/5 — Tries it, loves design, may delay Pro until Discogs import is ready

---

## Persona 3: Trevor, 42 — The Multi-Category Collector

**Profile:**
- Age: 42, middle school teacher, rural Ohio
- Hobbies: Collects vintage toys (He-Man, GI Joe), comics (Bronze Age), and some sports cards
- Collection: 400+ items across 3 categories, worth ~$8,000-15,000
- Tech comfort: Medium — uses smartphone, comfortable with apps, not a power user
- Current tools: Different apps per category (can't find one that does it all), Google Sheets for overview
- Monthly spend: $200 on new acquisitions, attends 2-3 conventions/year

**Goals & Frustrations:**
- The fragmentation is his biggest pain: "I use three apps and a spreadsheet just to know what I have"
- Wants ONE place to see his entire collection value
- Would love to find other people who collect vintage toys + comics specifically
- Has had items stolen — wants photo documentation for insurance purposes

**Discovery:** Reddit post in r/comicbookcollecting — "Finally a collector app that works for comics AND cards AND toys"

**Simulated Journey:**
1. Sees post, clicks — "Finally someone built this"
2. Signs up, starts adding a comic: "Amazing Spider-Man #121" — finds it, adds grade, value
3. Adds some He-Man figures — also in database (surprised)
4. Sets up his portfolio overview — sees combined value for first time: $9,400
5. **Aha moment:** "Oh wow I can finally see what my whole collection is worth in one place"
6. Hits 200 item limit quickly — upgrades immediately without hesitation
7. Exports CSV for insurance documentation — was the trigger he needed

**Would they pay?** YES — Trevor is the exact power user who will upgrade immediately. His use case (insurance documentation, multi-category) perfectly justifies Pro.

**Objections:**
- "Is my niche in the database?" — Vintage toys and Bronze Age comics are less common. Must partner with Comic Vine API, GCD, or Open Library for data.
- "What about condition grading?" — CGC/PSA grades should be supported fields
- "Will my collection data be safe?" — "Can export to CSV anytime" reassures him

**Verdict:** 5/5 — Tries it, immediately upgrades for insurance documentation value alone

---

## Persona 4: Jordan, 19 — The Pokemon Grinder

**Profile:**
- Age: 19, college sophomore, lives in dorms
- Hobby: Pokemon TCG — plays competitively + collects vintage Base Set cards
- Collection: ~80 high-value cards (Base Set charizard, shadowless cards)
- Tech comfort: Very high — Discord native, uses multiple apps
- Current tools: TCGPlayer for prices, Discord for trading, spreadsheet for tracking
- Monthly spend: Variable ($0-500/month on cards)
- Price sensitivity: HIGH — every dollar counts for a student

**Goals & Frustrations:**
- Needs accurate real-time pricing to know when to buy/sell
- Currently uses TCGPlayer + eBay manually to check prices
- Wants to track his portfolio performance over time (is he ahead or behind?)
- Active trader — needs to find trade partners quickly

**Discovery:** Pokemon subreddit sidebar or Discord bot recommendation

**Simulated Journey:**
1. Hears about CollectKit from Discord server recommendation
2. Signs up free — adds his 80 cards in 20 minutes
3. Checks portfolio value: $4,200 — shares screenshot to Discord
4. Looks at trade matching — finds someone with a PSA 9 Blastoise he wants
5. Uses it daily to check value of specific cards
6. **Conflict:** Hits 200 card limit (he'll have more cards soon)
7. **Decision point:** Is $5.99/mo worth it for a student? Maybe waits

**Would they pay?** MAYBE — Jordan is a high-engagement user but price-sensitive. He might stay on free tier longer. The value unlocked by Pro (value history, export) is less compelling for his 80-card collection.

**Objections:**
- "I can already check prices on TCGPlayer for free" → CollectKit adds portfolio tracking + community they don't have
- "$5.99/mo is $72/year — I could buy a pack with that" → Valid for students
- "I need accurate Pokemon card pricing" → Must integrate with eBay/TCGPlayer data

**Verdict:** 3/5 — Tries it, uses free tier regularly, maybe converts in 6 months when collection grows

---

## Persona 5: Carmen, 52 — The Vintage Toy Reseller

**Profile:**
- Age: 52, retired accountant, buys/sells vintage toys at flea markets + eBay
- Collection: 300+ items actively rotating (buys low, sells high)
- Tech comfort: Medium — uses eBay, Facebook Marketplace, basic smartphone apps
- Current tools: eBay seller account, physical notebook for purchase prices
- Monthly revenue: $500-1,500 from reselling
- Goal: Maximize profit, know exact purchase price and current value of each item

**Goals & Frustrations:**
- Needs to know what she paid vs. what it's worth NOW — physical notebook is error-prone
- No easy way to see which items in her inventory have appreciated the most
- Wants to sell directly to collectors (skip eBay 12.9% fees)
- Has been burned by accepting trades where the other party's item was misrepresented

**Discovery:** Facebook Group for vintage toy resellers — "anyone else use CollectKit? It's like a free inventory manager"

**Simulated Journey:**
1. Sees recommendation in Facebook group
2. Signs up — "If it's free, why not try"
3. Adds 10 vintage toys from recent flea market haul — notes purchase price per item
4. Sees current estimated values — potential profit calculated automatically
5. Lists several as "For Trade" — looking for cash offers from collectors
6. **Aha moment:** "This is basically a free inventory manager for my reselling business"
7. At 200 item limit, upgrades for unlimited + CSV export (for her records)
8. Uses CSV export for tax documentation

**Would they pay?** YES — Carmen is a small business operator. $5.99/mo is a legitimate business expense when she earns $500-1,500/month from selling.

**Objections:**
- "I need eBay selling integration" → Not in MVP (out of scope) — she'll still list on eBay but track here
- "Is vintage toy pricing data accurate?" → Must note that pricing is community-sourced and indicative

**Verdict:** 4/5 — Tries it as inventory manager, pays for Pro for unlimited + CSV export

---

## Persona Testing Results

| Persona | Would Try | Would Pay | Notes |
|---------|-----------|-----------|-------|
| Marcus (card collector) | YES | YES ($5.99/mo) | CollX replacement motivation |
| Elena (vinyl obsessive) | YES | YES ($5.99/mo) | Discogs replacement motivation |
| Trevor (multi-category) | YES | YES (immediate) | Insurance documentation + portfolio |
| Jordan (Pokemon grinder) | YES | MAYBE (free user) | Price-sensitive student |
| Carmen (reseller) | YES | YES ($5.99/mo) | Inventory management value |

**5/5 would try** — the cross-category pitch resonates across all collector types
**4/5 would pay** — Jordan is the holdout (student + price-sensitive)
**1 showstopper objection** (identified): Database coverage must be comprehensive for each category from day one — if cards/vinyl/toys aren't in the database, the product fails immediately

## Phase 3 Gate Check

- [x] At least 3 of 5 personas would realistically try the product — **5/5 would try**
- [x] At least 2 personas would pay or become regular users — **4/5 would pay**
- [x] No showstopper objections that can't be addressed — Database coverage is hard but solvable (partner with existing APIs: TCDB for cards, Discogs for vinyl, Open Library for books, Comic Vine for comics, eBay product catalog for toys)
- [x] Value proposition explainable in one sentence — "Track your entire collection in one beautiful place, see what it's worth, and find people to trade with."

**PHASE 3 GATE: PASS**
