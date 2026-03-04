# User Flow: IdleForge

## Critical Path: Landing → First Crafted Item (< 3 minutes)

### Screen 1: Landing Page
- Hero section with animated forge SVG (glowing embers, sparks, hammering animation)
- Headline: "Build Your Forge. Craft Your Legacy."
- Subheadline: "Mine, smelt, and craft in this browser idle game. No install, no pay-to-win."
- Two CTAs:
  - **"Start Forging"** (primary) → Play page (free forge)
  - **"Daily Challenge"** (secondary) → Daily challenge mode
- "How It Works" section: 3 visual steps (Mine → Smelt → Craft)
- Social proof: daily challenge player count, "Join X,XXX forgers"
- Footer: Privacy Policy, Cookie Consent link

### Screen 2: Game Screen (Main Forge)
- **Layout:** Full-width game canvas (Canvas 2D), HUD overlay
- **Top HUD:** Gold counter, current level, prestige stars, settings gear icon
- **Left Panel:** Resource inventory (ores, ingots, components)
- **Center:** Interactive forge visualization
  - Mines at top → Ore drops down
  - Furnaces in middle → Smelting animation
  - Workbenches at bottom → Crafting animation
  - Completed items glow and slide to the order board
- **Right Panel:** Active orders from adventurers (with portraits, requests, deadlines, rewards)
- **Bottom Bar:** Upgrade buttons (Mines | Furnaces | Workbenches | Workers), Prestige button (when available)

### First-Time User Flow (Tutorial — inline, not modal)
1. **Step 1 — Mine:** "Click the mine to gather iron ore!" → User clicks mine, ore appears in inventory. Auto-mine starts after 3 clicks.
2. **Step 2 — Smelt:** "Drag ore to the furnace to smelt an iron ingot!" → User drags or clicks, furnace glows, ingot appears after 5 seconds.
3. **Step 3 — Craft:** "An adventurer needs a sword! Craft one at the workbench." → User clicks workbench, selects "Iron Sword" recipe (requires 2 ingots), crafting begins.
4. **Step 4 — Deliver:** "Your sword is ready! Deliver it to the adventurer." → Item auto-delivers, gold reward animation, adventurer thanks the player.
5. **Step 5 — Upgrade:** "Use gold to upgrade your mine for faster ore!" → User clicks upgrade, mine rate increases visibly.
6. **Tutorial Complete:** "Your forge is running! Check back anytime — your workers keep crafting while you're away."

### Returning User Flow
1. Open game → "Welcome back! While you were away, your forge produced:" → Summary of offline progress (ore mined, items crafted, gold earned)
2. Check orders → New adventurers waiting
3. Check daily challenge → "Today's challenge is live! Compete for the leaderboard."
4. Resume crafting/upgrading/optimizing

### Screen 3: Daily Challenge Mode
- **Entry:** Choose "Daily Challenge" from landing page or in-game menu
- **Setup:** "Today's Challenge: Start with 50 iron ore and 20 copper ore. Craft as many items as possible in 5 minutes."
- **Gameplay:** Same forge mechanics but timed. Unique seed determines available recipes, ore types, and order demands.
- **Results Screen:**
  - Final score (gold earned + order bonuses + efficiency multiplier)
  - Star rating (1-5 based on score thresholds)
  - Shareable emoji score card
  - "Share" button (copies score card to clipboard)
  - Leaderboard showing top 100 daily scores
  - "Play Again Tomorrow" + countdown timer

### Screen 4: Prestige ("Reforge") Screen
- Shows current forge stats and what will be reset
- Shows Forge Mastery skill tree with available upgrades
- "Reforge" button with confirmation
- After prestige: forge restarts with permanent bonuses, new recipes unlock, higher ore tiers available

### Screen 5: Leaderboard
- Tabs: Daily Challenge | All-Time | Weekly
- Player list: rank, name, score, prestige level, badge
- Filters: friends only, global, by prestige tier
- Click player → see their profile (prestige level, badges, top daily scores)

### Screen 6: Settings / Profile
- Account settings (email, password, delete account)
- Game settings (sound on/off, volume, notifications, dark/light mode)
- Data export (download save as JSON)
- Privacy preferences (cookie consent management)
- About / Credits

### Screen 7: Privacy Policy
- Standard GDPR-compliant privacy policy
- What data is collected, how it's used, how to delete it
- Cookie details and consent management

## Flow Diagram Summary

```
Landing Page
├── "Start Forging" → Game Screen (tutorial for new users)
│   ├── Mine → Smelt → Craft → Deliver → Upgrade loop
│   ├── Prestige available → Reforge Screen → Back to Game
│   └── Menu → Leaderboard / Settings / Daily Challenge
├── "Daily Challenge" → Daily Challenge Mode → Results → Share/Leaderboard
└── Footer → Privacy Policy
```

## Key UX Principles
- **Instant gratification:** First crafted item within 90 seconds of landing
- **No signup wall:** Play as guest immediately. Account only needed for saves/leaderboards.
- **Satisfying feedback:** Every action has visual and audio feedback (particles, sounds, number pops)
- **Progressive disclosure:** Show simple mechanics first, reveal depth (prestige, alloys, rare ores) gradually
- **No punishment for absence:** Offline progress is always positive. No "your forge broke while you were away" mechanics.
- **Share-worthy moments:** Daily challenge scores, prestige milestones, rare item crafts — all shareable
