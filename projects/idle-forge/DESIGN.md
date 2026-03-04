# Design Direction: IdleForge

## Overall Aesthetic
**"Warm Industrial Fantasy"** — the feeling of a cozy medieval blacksmith shop with glowing embers, warm metals, and the satisfying clang of hammers. Not dark and gritty — more like the forge in a Ghibli film: warm, inviting, and magical. Think Stardew Valley's warmth meets Factorio's precision.

### Design Inspiration
- **Stardew Valley:** Warm pixel-art palette, cozy atmosphere, satisfying crafting feedback
- **Factorio:** Clean production chains, information-dense UI that doesn't feel cluttered
- **Hades (Supergiant Games):** Rich warm colors, mythological aesthetic, polished UI overlays
- **Slay the Spire:** Card/item-based progression UI, clean dark backgrounds with bright accents

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Ember Orange | `#E8742A` | Primary CTA buttons, active states, highlights, gold counters |
| Forge Red | `#C4301C` | Furnace glow, hot metal, critical/important indicators |
| Molten Gold | `#F5B041` | Gold currency, rewards, achievements, prestige accents |

### Secondary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Anvil Charcoal | `#1E1E2E` | Primary background (dark mode default) |
| Steel Gray | `#2D2D42` | Card backgrounds, panels, secondary surfaces |
| Iron Silver | `#8B8FA3` | Secondary text, borders, inactive states |
| Ash | `#3D3D56` | Tertiary backgrounds, dividers |

### Accent Colors
| Name | Hex | Usage |
|------|-----|-------|
| Copper Green | `#2ECC71` | Success states, completed orders, level ups |
| Mithril Blue | `#3498DB` | Rare items, prestige UI, links, info states |
| Amethyst Purple | `#9B59B6` | Epic/legendary items, prestige stars |

### Neutrals
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#F2E8D5` | Primary text on dark backgrounds |
| Smoke | `#A0A0B8` | Secondary text, labels |
| Shadow | `#12121E` | Deepest background, overlays |

## Typography

### Font Pairing
- **Headings:** `Cinzel` — elegant serif with medieval/fantasy feel, great for "IdleForge" branding and section headers
- **Body/UI:** `Inter` — clean sans-serif for readability at small sizes, perfect for numbers, stats, and UI labels
- **Monospace (numbers):** `JetBrains Mono` — for resource counters, gold amounts, timer displays (tabular numbers for alignment)

### Type Hierarchy
| Element | Font | Weight | Size | Color |
|---------|------|--------|------|-------|
| Page Title | Cinzel | Bold | 32-40px | Parchment |
| Section Header | Cinzel | SemiBold | 24-28px | Parchment |
| Card Title | Inter | SemiBold | 18-20px | Parchment |
| Body Text | Inter | Regular | 14-16px | Smoke |
| Label/Caption | Inter | Medium | 12-13px | Iron Silver |
| Resource Counter | JetBrains Mono | Medium | 16-24px | Molten Gold |
| Timer | JetBrains Mono | Regular | 14-18px | Ember Orange |

## Icon Style
- **Library:** Lucide React (outline style)
- **Weight:** 1.5px stroke (slightly thinner than default for elegance)
- **Key Icons:**
  - Pickaxe (mining), Flame (smelting), Hammer (crafting), Sword (weapons)
  - Star (prestige), Trophy (leaderboard), Calendar (daily), Settings (gear)
  - User (account), Download (export), Share (share score)
- **Custom SVG icons** for game-specific elements:
  - Ore chunks (per type: iron=gray, copper=orange, gold=yellow, mithril=blue)
  - Ingot bars (matching ore colors)
  - Equipment silhouettes (sword, shield, helmet, armor, bow)
  - Adventurer portraits (simple geometric/stylized)

## Custom Illustrations & SVGs

### Logo
- "IdleForge" wordmark in Cinzel with ember glow effect
- Logo icon: stylized anvil with a glowing ember/spark above it
- SVG with gradient fills and subtle glow filter

### Game Canvas Visual Elements
- **Mines:** Geometric cave openings with ore vein textures, pickaxe animation
- **Furnaces:** Glowing ember beds, rising heat shimmer, metal color transitions
- **Workbenches:** Anvil surface, hammering sparks particle effects
- **Adventurer portraits:** Simple geometric art style — helmet shapes, weapon silhouettes, colored cloaks
- **Crafting particles:** Ember sparks (orange), steam wisps (white), magic sparkles (blue/purple for enchanted items)

### Empty States
- **No orders:** Illustration of an empty order board with a "waiting for adventurers" message and a sleeping cat by the forge
- **First-time:** Illustration of a cold, unlit forge — "Light the fire to begin!"
- **Daily challenge not yet attempted:** Calendar illustration with an anvil on today's date

### Error/404 Page
- Broken anvil SVG with scattered metal fragments
- "This anvil has seen better days" heading
- Link back to the forge

## Layout Principles

### Game Canvas (Primary)
- **Full-viewport Canvas 2D** for the main game — not HTML elements for game pieces
- **HUD overlay** using HTML/React positioned over the canvas
- **Left panel:** Resource inventory (collapsible on mobile)
- **Right panel:** Order board (collapsible on mobile)
- **Bottom bar:** Upgrade controls
- **Top bar:** Currency, level, prestige, menu

### Landing Page
- Dark background (Anvil Charcoal)
- Hero section with animated forge SVG (embers float upward)
- Centered content, max-width 1200px
- Cards for "How It Works" steps with subtle hover lift
- Footer with privacy/about links

### Mobile Layout
- Game canvas fills viewport
- HUD elements collapse to bottom sheet / hamburger menu
- Touch-friendly button sizes (min 44px tap targets)
- Portrait mode supported (landscape recommended overlay for complex views)

## Micro-Interactions & Animation

### Crafting Feedback
- **Ore mined:** Ore chunk bounces out of mine with slight gravity curve
- **Smelting:** Ore slides into furnace, furnace glows brighter, ingot rises out with heat shimmer
- **Crafting:** Components slide to workbench, hammer sparks fly, finished item emerges with golden glow
- **Order delivered:** Item slides to adventurer, gold coins burst animation, adventurer portrait nods/smiles

### UI Animations
- **Number changes:** Gold counter rolls up/down smoothly (odometer effect)
- **Button hover:** Subtle ember glow increase on hover
- **Card interactions:** Lift shadow on hover, press animation on click
- **Page transitions:** Fade in/out with slight slide (framer-motion)
- **Toast notifications:** Slide up from bottom, auto-dismiss after 3s

### Particle Effects (Canvas)
- Forge embers: Small orange dots floating upward with slight horizontal drift
- Crafting sparks: Burst of white/orange particles on item completion
- Prestige: Screen-wide golden particle shower when prestiging
- Rare item: Blue/purple sparkle trail on legendary equipment

## Dark Mode
- **Default is dark mode** — the forge aesthetic demands it (glowing embers look best on dark backgrounds)
- Light mode available for accessibility but dark is the primary design target
- Light mode: Parchment backgrounds, darker text, adjusted ember/glow colors

## Sound Design (Web Audio API)
- Ambient forge crackling (low, continuous)
- Pickaxe strikes (per mine click)
- Furnace roar (during smelting)
- Hammer clangs (during crafting)
- Gold coin jingle (on order delivery)
- Prestige chime (ascending notes, triumphant)
- All synthesized — no audio file downloads
