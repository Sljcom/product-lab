# FocusDrift — Visual Design Direction

## Design Philosophy

FocusDrift should feel like a warm, calm space — not a productivity dashboard. Think "a quiet evening by the window during a rainstorm." The interface should fade into the background once a soundscape is playing, letting the audio be the star. Minimal chrome, generous whitespace, soft interactions.

## Inspiration References

1. **Endel** — Clean, dark, immersive interface with flowing visualizations. We borrow the "ambient mood" but make it more interactive (Endel is too passive).
2. **Arc Browser** — Modern, bold design language. We borrow the confidence of color use and spatial layout.
3. **Calm App** — Soft, natural imagery and muted tones. We borrow the "wellness" feeling without the "meditation" earnestness.

## Color Palette

### Light Mode
| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Background | Soft Cream | `#FAFAF7` | Page background |
| Surface | White | `#FFFFFF` | Cards, modals, panels |
| Surface Hover | Warm Gray | `#F3F2EE` | Hovered sound tiles |
| Primary | Deep Teal | `#1A7A6D` | CTA buttons, active states, primary accents |
| Primary Hover | Dark Teal | `#146B5F` | Button hover |
| Secondary | Warm Amber | `#D4A847` | Timer accents, premium features, highlights |
| Accent | Soft Lavender | `#8B7EC8` | Binaural beats section, focus mode indicator |
| Text Primary | Charcoal | `#2C2C2C` | Headings, body text |
| Text Secondary | Slate Gray | `#6B7280` | Labels, descriptions |
| Text Muted | Light Gray | `#9CA3AF` | Placeholders, disabled states |
| Border | Warm Border | `#E5E3DE` | Dividers, card borders |
| Success | Forest Green | `#2D8B5E` | Timer complete, positive feedback |
| Sound Active | Varies | Per-category | Active sound tile backgrounds |

### Dark Mode
| Role | Color | Hex |
|------|-------|-----|
| Background | Deep Slate | `#141418` |
| Surface | Dark Card | `#1E1E24` |
| Surface Hover | Medium Slate | `#28282F` |
| Primary | Bright Teal | `#2DD4A8` |
| Secondary | Gold | `#F0C75E` |
| Accent | Light Lavender | `#A89FD4` |
| Text Primary | Off White | `#EDEDEF` |
| Text Secondary | Cool Gray | `#9CA3AF` |
| Border | Dark Border | `#2E2E36` |

### Sound Category Colors
| Category | Light | Dark | Feeling |
|----------|-------|------|---------|
| Nature | `#4CAF8A` | `#5DDBA8` | Fresh, organic |
| Urban | `#D4A847` | `#F0C75E` | Warm, energetic |
| Ambient | `#C27A5B` | `#E09070` | Cozy, warm |
| Music | `#7C6DB8` | `#A89FD4` | Creative, dreamy |
| Focus | `#5A8EC2` | `#7DB4E0` | Sharp, clear |

## Typography

### Font Pairing
- **Heading Font:** **DM Sans** — Modern, geometric, clean. Used for the logo, page titles, section headers, and button text.
- **Body Font:** **Inter** — Highly legible, neutral, works at all sizes. Used for labels, descriptions, and UI text.
- **Mono Font:** **JetBrains Mono** — For timer display and any numerical data.

### Type Scale
| Element | Font | Weight | Size | Line Height |
|---------|------|--------|------|-------------|
| Page Title | DM Sans | 700 | 32px / 2rem | 1.2 |
| Section Header | DM Sans | 600 | 24px / 1.5rem | 1.3 |
| Card Title | DM Sans | 600 | 18px / 1.125rem | 1.4 |
| Body | Inter | 400 | 16px / 1rem | 1.5 |
| Small Text | Inter | 400 | 14px / 0.875rem | 1.4 |
| Caption | Inter | 500 | 12px / 0.75rem | 1.3 |
| Timer Display | JetBrains Mono | 600 | 48px / 3rem | 1.1 |

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline (1.5px stroke), consistent 24px base size
- **Sound tile icons:** Custom inline SVGs for each sound (raindrop, flame, tree, coffee cup, etc.) — these are more illustrative than Lucide icons, 32px size, matching category color

## Logo Concept

- **Wordmark:** "FocusDrift" in DM Sans Bold with a subtle wave/sound-wave motif in the "o" of Focus (the "o" has a ripple effect inside it)
- **Icon:** A circular sound wave / ripple pattern in Deep Teal, usable as favicon and PWA icon
- **Variants:** Full wordmark (header), Icon-only (favicon, PWA), Icon + "FD" (compact)

## Key Visual Elements

### Sound Tiles
- Rounded rectangle cards (12px radius)
- Category-colored left border (4px)
- Sound icon (custom SVG) + name
- Volume slider beneath (thin, custom-styled, matches category color)
- Active state: soft category-colored background fill (10% opacity) with subtle glow
- Inactive: transparent with border

### Timer Widget
- Circular progress ring (stroke animation)
- Center: time remaining in JetBrains Mono
- Below: Work/Break label, Start/Pause/Reset buttons
- Color: Primary teal for work, Warm amber for break

### Binaural Beats Bar
- Horizontal bar at top of mixer
- 4 frequency preset buttons (Alpha, Beta, Theta, Delta) with Hz labels
- Active preset gets a lavender/accent glow
- Small frequency visualization (oscillating line) when active

## Illustrations & Empty States

### Custom SVGs to Create
1. **Landing Hero Illustration** — Abstract soundwave/audio visualization forming a landscape (mountains made of waveforms, rain as vertical sound bars)
2. **Empty Save Slots** — Gentle illustration of an empty notebook with a pencil, "No saved mixes yet. Create your first one!"
3. **No Recipes Found** — Simple illustration of a mixing board with a magnifying glass
4. **PWA Install Prompt** — Phone screen showing the FocusDrift icon on a home screen

## Layout & Spacing

- **Container:** Max 1280px, centered
- **Spacing Scale:** 4px base (Tailwind default: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24)
- **Border Radius:** Consistent use of `rounded-lg` (8px) for buttons, `rounded-xl` (12px) for cards, `rounded-full` for circular elements
- **Shadows:** Soft, warm shadows: `shadow-sm` for cards, `shadow-md` on hover, `shadow-lg` for modals

## Micro-Interactions

- Sound tile toggle: smooth 200ms color fill transition
- Volume slider: custom thumb with category color, grows on hover
- Timer start: ring stroke animates from 0 to full
- Theme toggle: 300ms crossfade between light and dark
- Save success: brief green check animation
- Sound play: subtle pulse animation on the tile icon for 500ms
- Modal open/close: fade + scale (framer-motion)
- Page load: staggered fade-in of sound tiles (50ms delay between each)

## Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| Mobile (<640px) | Single column. Sound tiles 2-per-row. Timer as floating bottom bar. Category tabs scroll horizontally. |
| Tablet (640-1024px) | Sound tiles 3-per-row. Timer in right panel. |
| Desktop (>1024px) | Sound tiles 4-per-row. Timer in right sidebar. Full binaural bar. |
