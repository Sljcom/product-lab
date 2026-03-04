# Features: IdleForge

## MoSCoW Feature Prioritization

### Must Have (MVP Core)

1. **Core Idle Loop**
   - Resource generation: ore mines produce ore over time (iron, copper, tin, gold, mithril)
   - Click-to-mine for active players (bonus resources per click)
   - Offline progress calculation when returning to the game
   - Resource storage with upgradeable capacity

2. **Crafting Chain System**
   - Multi-step crafting pipelines:
     - Ore → Ingot (smelting furnace)
     - Ingot → Component (blade, guard, hilt, chain links, plates)
     - Components → Equipment (sword, shield, helmet, armor, bow)
   - Each step takes real time (reduced by upgrades)
   - Crafting queue — queue up multiple items
   - Visual crafting progress bars with satisfying completion animations

3. **Order System**
   - Adventurers arrive at the forge with specific equipment requests
   - Orders have deadlines and reward tiers (complete faster = more gold)
   - Order difficulty scales with player level
   - Multiple orders available at once — player chooses which to prioritize
   - Gold earned from fulfilled orders is the primary currency

4. **Upgrade System**
   - Mine upgrades: faster ore generation, auto-mining, new ore types
   - Furnace upgrades: faster smelting, batch smelting, alloy recipes
   - Workbench upgrades: faster crafting, quality bonuses, component combos
   - Worker hiring: automate individual crafting steps (mine worker, smelter, smith)
   - Each upgrade has escalating cost — creates strategic choices

5. **Prestige System ("Reforge")**
   - Reset all progress for permanent multipliers ("Forge Mastery")
   - Each prestige unlocks new recipe tiers, ore types, and equipment classes
   - Prestige currency (Forge Stars) spent on a skill tree
   - Meaningful strategic choices in the skill tree (speed vs. quality vs. variety)

6. **Daily Challenge**
   - Unique daily seed generates a specific crafting scenario
   - All players start with the same resources and time limit (5-10 minutes)
   - Score based on total gold earned, orders completed, and crafting efficiency
   - Emoji score card for sharing (like Wordle):
     ```
     IdleForge Daily #42
     ⚒️ 8,450 gold | ⭐⭐⭐
     🗡️ 12 orders | ⏱️ 4:32
     🔥🔥🔥🔥🔥
     idleforge.com/daily
     ```
   - Daily leaderboard showing top scores

7. **User Accounts & Save System**
   - Guest play (localStorage) for immediate start
   - Account creation (Supabase Auth) for cloud saves and leaderboards
   - Cross-device progress sync
   - Manual export/import save as JSON (for privacy-conscious users)

8. **Responsive Web Design**
   - Desktop-first game canvas with full crafting tree visualization
   - Mobile-friendly layout (portrait mode works, landscape recommended)
   - Touch-friendly controls for mobile play

9. **Cookie Consent & Privacy**
   - GDPR-compliant cookie consent banner
   - Privacy policy page
   - Analytics only loaded after consent
   - Account deletion feature
   - Data export (JSON)

### Should Have (Post-Launch Priority)

10. **Blueprint System**
    - Save factory configurations as named blueprints
    - Export/import blueprints as shareable codes
    - Community blueprint gallery
    - Rate and favorite blueprints

11. **Achievement System**
    - 50+ achievements across categories (crafting, orders, prestige, daily challenges)
    - Achievement badges displayed on profile
    - Hidden achievements for discovery

12. **Seasonal Events**
    - Monthly themed events (Frost Forge in winter, Dragon Forge in summer)
    - Limited-time crafting recipes and cosmetic rewards
    - Event-specific leaderboards

13. **Sound Design**
    - Ambient forge sounds (crackling fire, hammering, bellows)
    - Satisfying crafting completion chimes
    - Sound toggle and volume control
    - Synthesized via Web Audio API (no audio file downloads)

14. **Tutorial & Onboarding**
    - Interactive first-play tutorial (3-5 steps)
    - Contextual tooltips for new mechanics
    - "Tips" overlay for returning players after prestige

### Could Have (Future Roadmap)

15. **Forge Pass (Premium Cosmetics)**
    - Monthly cosmetic subscription ($2.99/month)
    - Forge skins, worker skins, particle effects
    - Leaderboard flair

16. **Guilds / Forge Alliances**
    - Join a guild, contribute to collective goals
    - Guild leaderboards
    - Guild crafting challenges

17. **PvP Forge Duels**
    - Real-time head-to-head crafting races
    - Matchmaking by prestige level

18. **Mobile PWA**
    - Installable Progressive Web App
    - Push notifications for completed crafts and daily challenge reminders

### Won't Have (Yet)

- Multiplayer real-time gameplay (too complex for MVP)
- In-app purchases for gameplay advantages (never — ethical commitment)
- Native mobile app (browser-first approach)
- User-generated recipes (community feature for later)
- Voice/chat features
- Physical merchandise
