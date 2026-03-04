# FarmStack — Project Architecture

**Phase 4 completed:** 2026-02-17

---

## Directory Layout

```
projects/farmstack/app/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Logo + Coins + XP bar + Shop button
│   │   │   └── Footer.tsx       # Privacy + About links
│   │   └── illustrations/
│   │       ├── Logo.tsx          # SVG wordmark
│   │       ├── EmptyInventory.tsx
│   │       ├── NotFound.tsx      # Lost scarecrow
│   │       └── crops/            # Individual crop SVG components
│   │           ├── Tomato.tsx
│   │           ├── Carrot.tsx
│   │           ├── Wheat.tsx
│   │           ├── Strawberry.tsx
│   │           └── Corn.tsx
│   ├── features/
│   │   ├── farm/
│   │   │   ├── FarmGrid.tsx      # 4×4 (expanding) plot grid
│   │   │   ├── FarmPlot.tsx      # Individual plot (empty/planted/growing/ready)
│   │   │   ├── SeedSelector.tsx  # Modal for choosing which seed to plant
│   │   │   └── ZonePanel.tsx     # Zone unlock progress + zone tabs
│   │   ├── inventory/
│   │   │   ├── InventoryPanel.tsx # Crops + goods + seed counts
│   │   │   └── InventoryItem.tsx
│   │   ├── crafting/
│   │   │   ├── CraftingTable.tsx # Recipe list + craft button
│   │   │   └── RecipeCard.tsx
│   │   ├── market/
│   │   │   ├── MarketPanel.tsx   # Sell crops/goods, see prices
│   │   │   └── PriceDisplay.tsx
│   │   ├── quests/
│   │   │   ├── QuestsPanel.tsx   # Daily quests list
│   │   │   └── QuestItem.tsx
│   │   └── shop/
│   │       ├── ShopModal.tsx     # Cosmetic shop
│   │       └── ShopItem.tsx
│   ├── pages/
│   │   ├── GamePage.tsx          # Main farm UI (/)
│   │   ├── AboutPage.tsx         # /about
│   │   ├── PrivacyPage.tsx       # /privacy
│   │   └── NotFoundPage.tsx      # 404
│   ├── lib/
│   │   ├── gameReducer.ts        # Game state reducer + action types
│   │   ├── crops.ts              # Crop definitions (growth times, values)
│   │   ├── recipes.ts            # Crafting recipes
│   │   ├── quests.ts             # Quest generation + tracking
│   │   ├── storage.ts            # localStorage save/load
│   │   ├── market.ts             # Price calculation (daily seed)
│   │   └── stripe.ts             # Stripe checkout for cosmetics
│   ├── types/
│   │   └── game.ts               # GameState, PlotState, InventoryState interfaces
│   ├── CookieConsent.tsx         # GDPR consent banner
│   ├── App.tsx                   # Routes
│   ├── index.css                 # Tailwind + CSS variables + fonts
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Game State Structure

```typescript
interface GameState {
  coins: number;
  xp: number;
  level: number;
  zones: ZoneState[];           // Unlocked zones
  inventory: InventoryState;
  quests: QuestState[];         // Today's 3 daily quests
  plots: PlotState[][];         // 2D grid of farm plots
  completedMilestones: string[];
  ownedCosmetics: string[];
  lastSavedAt: number;          // Unix timestamp for save validation
}

interface PlotState {
  id: string;
  zoneId: string;
  crop: CropType | null;
  plantedAt: number | null;     // ms timestamp
  growthDuration: number;       // ms
  status: "empty" | "growing" | "ready";
}

type CropType = "tomato" | "carrot" | "wheat" | "strawberry" | "corn";
```

---

## Phase 4 Gate Assessment

- [x] **MVP delivers clear value** — Cozy farming game that respects player time, no manipulation
- [x] **Revenue model realistic** — Cosmetic shop with honest pricing, cosmetic-only IAP is well-established (Fortnite model)
- [x] **Defensible angle** — "No energy timers, ever" is a genuine brand promise that differentiates from all major competitors
- [x] **MVP scope achievable** — React SPA, localStorage save, 5 crops, crafting, 1 shop. 3-5 dev sessions.
- [x] **Tech stack realistic** — React + Vite + Framer Motion, all used before
- [x] **Safety checklist addressed** — Cookie consent, privacy policy, no tracking, cosmetic-only monetization

**Phase 4 PASSED ✓**
