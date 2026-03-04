# FarmStack — User Flow

**Phase 4 completed:** 2026-02-17

---

## Critical User Journey: First Visit to Daily Habit

### Flow 1: Landing → First Harvest (New Player)

```
[Homepage / farmstack.io]
    - Cookie consent banner (bottom bar, Accept/Reject)
    - Farm grid appears immediately (4×4 plots, some pre-planted for visual polish)
    - Tutorial overlay: "Welcome to FarmStack! Your farm is ready. Let's plant something."
    ↓
[Tutorial Step 1]
    "Tap an empty plot to plant a seed"
    → Player taps plot → Seed selection appears (Carrot selected by default)
    → Plant → Plot shows carrot seedling with 2-min growth timer
    ↓
[Tutorial Step 2 — 2 minutes later]
    "Your carrot is ready! Tap to harvest."
    → Player taps → Carrot harvests, flies to inventory counter (+1 Carrot)
    → Coin reward: +5 coins
    ↓
[Tutorial Step 3]
    "Great! Craft carrot into Carrot Soup for bonus coins"
    → Crafting table tapped → "Carrot Soup" recipe shown → craft
    → Sells for 15 coins (vs. 5 raw) — value of crafting immediately clear
    ↓
[Tutorial Complete — "Your farm is yours now!"]
    - Shows daily quests panel: "Today: Harvest 10 carrots, Sell 5 crops, Craft 2 goods"
    - Farm is free to expand
```

### Flow 2: Returning Player Session (Daily Loop)

```
[Returns to farmstack.io]
    - If crops ready: "3 crops ready to harvest!" indicator visible on farm
    - If quests active: quest progress shown
    ↓
[Session (5-15 min)]
    - Harvest ready crops
    - Plant new seeds
    - Check crafting table, craft available recipes
    - Sell goods at market
    - Complete daily quest(s)
    ↓
[Zone Unlock (Milestone)]
    - "You've harvested 50 crops! River Zone is now unlocked!"
    - Zone unlocks with animation (unfolds right side)
    - New crops available: Blueberry, Lavender
```

### Flow 3: Cosmetic Shop

```
[Shop button in header]
    → Opens shop modal
    → Shows 3 premium items: Wildflower Pack, Rustic Fence Set, Sunset Sky theme
    → "Wildflower Pack" ($2.99): "20 decorative flowers for your farm"
    ↓
[Stripe checkout]
    → Email-only (no account) → Payment → Confirmation
    → Flowers appear in inventory, placeable on farm
```

### Flow 4: Share Farm

```
[Share button]
    → Renders farm as snapshot PNG
    → "Copy share link" → URL that loads a read-only view of the farm
    → Share to Discord, Twitter/X, etc.
```

---

## Screen Inventory

| Screen | Route | Notes |
|--------|-------|-------|
| Farm (main game) | `/` | Core game UI |
| Shop | Modal on `/` | Cosmetics only |
| Inventory | Panel on `/` | Crops, goods, seeds |
| Daily Quests | Panel on `/` | 3 daily quests |
| Leaderboard | `/leaderboard` | Optional, v2 feature |
| About | `/about` | "What is FarmStack?" |
| Privacy | `/privacy` | GDPR required |
| 404 | `*` | Lost scarecrow illustration |
