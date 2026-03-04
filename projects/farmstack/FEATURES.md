# FarmStack — Feature Planning (MoSCoW)

**Phase 4 completed:** 2026-02-17

---

## Must Have (MVP — Required for Launch)

### Core Farming Loop
- **Plot grid** — 4×4 starter farm grid, each plot individually plantable
- **Seed selection** — 5 starter crops (Tomato, Carrot, Wheat, Strawberry, Corn)
- **Planting** — click/tap plot → select seed → plant
- **Growth timer** — crops grow over real time (2-10 minutes per crop type)
- **Harvesting** — tap ready crop to harvest, adds to inventory
- **Inventory** — track harvested crops, crafted goods, seeds in stock
- **Seed shop** — buy more seeds with earned coin (all starter seeds available)

### Progression System
- **Zones** — 3 unlockable zones in MVP: Starter Farm → River Zone → Meadow
- **Zone unlock milestones** — unlock by reaching harvest count milestones (e.g., harvest 50 crops total)
- **XP system** — each harvest/craft gives XP, levels up farm (cosmetic + new recipes)
- **Daily quests** — 3 daily quests that refresh at midnight (e.g., "Harvest 10 tomatoes", "Craft 3 tomato sauces")
- **Quest rewards** — coins, bonus seeds, XP

### Crafting
- **Crafting table** — combine harvested crops into goods (Tomato Sauce, Berry Jam, Flour, Cornmeal)
- **Crafting recipes** — 8 MVP recipes using the 5 starter crops
- **Sell goods** — sell crafted goods for more coin than raw crops

### Economy
- **Coin** — single currency (no dual currency / premium currency in free version)
- **Market** — sell crops/goods at fluctuating prices (prices shift daily)
- **Buy seeds** — basic coin expenditure

### Persistence & Account
- **localStorage persistence** — farm state saved in browser (no account needed for MVP)
- **Export/Import save** — allow player to export their save code to paste back in later (prevents lock-in)

### UX Essentials
- **Progress bars** — visual growth progress for each planted crop
- **Harvest ready notification** — visual indicator (not push notification) when crops ready
- **Mobile-responsive** — full game playable on phone browser
- **Tutorial** — first 3 minutes guided ("Plant a carrot → Harvest → Sell")
- **Cookie consent** — GDPR compliant (Accept/Reject equally visible)
- **Privacy policy** at /privacy

### Monetization (MVP)
- **Cosmetic shop** — 3 starter premium items: Wildflower Pack ($2.99), Rustic Fence Set ($1.99), Sunset Sky theme ($3.99)
- **No pay-to-win** — all premium items are purely cosmetic
- **No energy timers** — ever. This is the core brand promise.
- **No ads by default** — optional ad for bonus coins (user-initiated, not intrusive)

---

## Should Have (Important, Adds Value)

- **Farm name customization** — players name their farm
- **5 additional crops** (Pumpkin, Sunflower, Blueberry, Lavender, Cabbage)
- **Barn storage** — stackable inventory slots for larger quantities
- **Auto-harvester** (unlockable upgrade) — one zone's plots auto-harvest when ready
- **Seasonal events** — Spring Planting Festival (extra seeds), Summer Harvest Bonus
- **Share farm snapshot** — generate a URL/image of current farm to share with friends
- **Sound effects** — crop planting/harvest sounds (ambient farm ambience optional)

---

## Could Have (Post-MVP Nice-to-Haves)

- **User accounts** (optional, syncs progress across devices)
- **Farm leaderboard** — most coins this week, most crops harvested
- **Friend system** — visit a friend's farm, leave a gift crop
- **Rare crops** — special plants available only during seasonal events
- **Premium seeds** — unique crop types available in shop (cosmetically different, same economic value)
- **FarmStack Pro** — $4.99/mo bundle: ad-free, premium seed pack monthly, exclusive cosmetics

---

## Won't Have (Explicitly Out of Scope)

- Energy timers or stamina systems — ever
- Pay-to-skip crop growth — ever
- Loot boxes or random rewards for money — ever  
- Push notifications (browser permission-based — intrusive, skip for MVP)
- Multiplayer real-time farming — too complex for MVP
- Native mobile app — browser is the platform

---

## GDPR / Privacy Checklist

- [x] Cookie consent banner (Accept/Reject equally prominent)
- [x] localStorage for game state only (not tracking)
- [x] No third-party analytics without consent
- [x] Privacy policy at /privacy
- [x] No email collection required to play
- [x] Save export feature lets players take their data
- [x] No account = minimal PII
- [x] Optional ad viewing is user-initiated only
