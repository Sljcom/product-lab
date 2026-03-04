# FarmStack — Visual Design Direction

**Phase 4 completed:** 2026-02-17

---

## Concept & Aesthetic

**FarmStack** should feel like a warm, handcrafted indie game — not a corporate mobile cash-grab. Think: the warmth of Stardew Valley's pixel art meets the clean browser UI of a modern web app. Players should feel "cozy" the moment they see the farm — lush colors, gentle animations, no jarring UI chrome.

**Design references:**
- Stardew Valley — warm pixel art, earthy palette, satisfying harvest animations
- Alba: A Wildlife Adventure — gentle illustration style, nature colors
- Nookipedia/Animal Crossing aesthetic — soft, rounded UI elements
- Dribbble "cozy game UI" inspiration — pixel art meets modern UX

**Overall feel:** Warm, lush, grounded. Earthy greens and harvest yellows, not the oversaturated neons of Hay Day.

---

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Meadow Green | `#4CAF50` (tailored) → `#3D9B40` | Primary CTA, harvest ready indicators |
| Harvest Gold | `#F5A623` | Coins, XP gains, daily quest rewards |
| Soil Brown | `#8B6347` | Plot backgrounds, earthy accents |

### Backgrounds & Neutrals
| Name | Hex | Usage |
|------|-----|-------|
| Sky Blue | `#87CEEB` toned to `#A8D8EA` | Sky/header area |
| Parchment | `#FFF8E7` | Main UI background |
| Cream | `#FFFCF0` | Card backgrounds |
| Fence Wood | `#C4956A` | UI borders, panel edges |
| Night Soil | `#3E2723` | Text on light backgrounds |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Ready Green | `#4CAF50` | Crop ready to harvest |
| Growing Yellow | `#FFC107` | Crop growing, progress bar |
| Seed Blue | `#64B5F6` | Seed planted, germinating |
| Quest Purple | `#9C27B0` | Quest completions |
| Premium Amber | `#FF9800` | Premium shop items |

---

## Typography

- **Heading font:** [Nunito](https://fonts.google.com/specimen/Nunito) — rounded, friendly, game-feel without being childish. Perfect for a cozy game.
- **Body font:** [Inter](https://fonts.google.com/specimen/Inter) — clean, legible for inventory counts, shop prices, quest text.
- **Numeric/counter font:** [DM Mono](https://fonts.google.com/specimen/DM+Mono) — coin counts, harvest numbers, timers.

Using `@fontsource` packages — no CDN links.

---

## Game Art Style

**Vector/SVG-based pixel art hybrid:**
- Crop art: Simple, chunky SVG illustrations (tomato, carrot, wheat) — not raster pixel art (keeps file size down)
- Plot tiles: CSS-drawn grid with soil texture SVG pattern
- Zone backgrounds: Layered SVG landscapes (meadow with path, river with bridge)
- UI elements: Rounded cards, wooden-plank panel aesthetic via CSS + border-radius

**No emojis as game art** — all crops, buildings, and icons are custom SVG components.

---

## Logo & Branding

**Wordmark:** "FarmStack" in Nunito Bold with a wheat stalk integrated into the "F"
**Color:** Meadow Green on light backgrounds, Parchment on dark
**Favicon:** Stylized wheat SVG mark

---

## Key Visual Moments

### Harvest Animation
- When harvesting a ready crop: crop "pops" upward in a brief scale animation (whileHover → whileTap), then flies toward the inventory counter
- Coin/XP gains show as floating "+N" text that fades up

### Zone Unlock
- New zone unlocks: area to the right "unfolds" with a scale-in animation, golden shimmer effect
- Brief fanfare: "Zone unlocked! River Zone is now open!" with confetti-style leaf particles

### Quest Completion
- "Quest Complete!" badge slides in from top right, purple gradient
- XP bar fills up with animated progress

---

## Illustrations

| Asset | Description |
|-------|-------------|
| Logo | Nunito "FarmStack" + wheat stalk |
| Crop SVGs | 5 starter crops — Tomato, Carrot, Wheat, Strawberry, Corn |
| Empty plot | Brown soil square with subtle furrow lines |
| Building SVGs | Barn, Crafting Table, Market Stall |
| Zone backgrounds | Starter Farm (green meadow), River Zone (blue river + bridge), Meadow (wildflowers) |
| Empty inventory | "Plant your first crop to fill your barn!" with empty basket SVG |
| Tutorial farmer | Friendly farmer character pointing at tutorial steps |
| 404 page | Lost scarecrow in a field |

---

## Responsive Design

- Mobile (375px): Single column layout — farm grid on top, inventory/quests below as tabs
- Tablet (768px): Farm grid center, inventory right panel
- Desktop (1024px): Farm grid center, quest panel left, inventory right
