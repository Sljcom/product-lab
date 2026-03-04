# Design Direction: ColorCraft

## Overall Aesthetic

**Vibe:** Creative studio meets modern developer tool. The app should feel like a sleek, professional design tool — not a toy, not a sterile enterprise product. Think Figma's polish meets Dribbble's visual richness, with the developer-friendliness of Tailwind's documentation.

**Mood:** Sophisticated, creative, confident, approachable. The UI should feel like it was designed by someone who deeply understands color — because it is a color tool, the design itself is the product's credibility.

**Design Inspirations:**
1. **Coolors.co** — Clean swatch layout, but ColorCraft adds more visual depth and community warmth
2. **Linear** — The dark mode polish, transitions, and spacing as a reference for premium feel
3. **Figma** — Toolbar precision, panel layouts, subtle gradients in the UI chrome
4. **Dribbble** — Card-based community feed, hover interactions, visual richness

---

## Color Palette

The app's own color system uses a carefully neutral base with a single vibrant accent — because the user's palettes are the visual focus, the app itself should be a clean canvas.

### Light Mode (Primary)

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Background** | Snow White | `#FAFAFA` | Page background |
| **Surface** | White | `#FFFFFF` | Cards, panels, modals |
| **Surface Elevated** | Soft Gray | `#F4F4F5` | Sidebar, toolbar backgrounds |
| **Border** | Zinc 200 | `#E4E4E7` | Card borders, dividers |
| **Text Primary** | Zinc 900 | `#18181B` | Headings, primary text |
| **Text Secondary** | Zinc 500 | `#71717A` | Labels, helper text, metadata |
| **Text Muted** | Zinc 400 | `#A1A1AA` | Placeholders, disabled text |
| **Accent** | Violet 500 | `#8B5CF6` | Primary buttons, active states, links |
| **Accent Hover** | Violet 600 | `#7C3AED` | Button hover, focused links |
| **Accent Light** | Violet 50 | `#F5F3FF` | Accent backgrounds, selected states |
| **Success** | Emerald 500 | `#10B981` | AAA contrast pass, success states |
| **Warning** | Amber 500 | `#F59E0B` | AA contrast pass, warnings |
| **Danger** | Rose 500 | `#F43F5E` | Contrast fail, errors, destructive actions |

### Dark Mode

| Role | Color | Hex |
|------|-------|-----|
| **Background** | Zinc 950 | `#09090B` |
| **Surface** | Zinc 900 | `#18181B` |
| **Surface Elevated** | Zinc 800 | `#27272A` |
| **Border** | Zinc 700 | `#3F3F46` |
| **Text Primary** | Zinc 50 | `#FAFAFA` |
| **Text Secondary** | Zinc 400 | `#A1A1AA` |
| **Accent** | Violet 400 | `#A78BFA` |
| **Accent Hover** | Violet 300 | `#C4B5FD` |

### Why Violet?
- Violet is associated with creativity, design, and artistry — perfect for a color tool
- It's visually distinctive from the user's palettes (most palettes are warm or blue-based)
- It's underused in the dev tool space (most tools use blue or green)
- High contrast against both light and dark backgrounds

---

## Typography

### Font Pairing

| Role | Font | Weight | Package |
|------|------|--------|---------|
| **Headings** | **Inter** | 600 (semibold), 700 (bold) | `@fontsource-variable/inter` |
| **Body** | **Inter** | 400 (regular), 500 (medium) | `@fontsource-variable/inter` |
| **Code / Values** | **JetBrains Mono** | 400, 500 | `@fontsource/jetbrains-mono` |

### Why Inter + JetBrains Mono?
- **Inter** is the industry standard for modern web apps — highly legible, variable weight support, extensive character set. Clean enough to not compete with the palette colors.
- **JetBrains Mono** is used for hex codes, RGB values, CSS output, and export code blocks. Developers expect monospace for copyable values. JetBrains Mono has excellent readability and ligature support.

### Type Scale (Tailwind classes)

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Page title | `text-3xl` (30px) | `font-bold` | `leading-tight` |
| Section heading | `text-xl` (20px) | `font-semibold` | `leading-snug` |
| Card title | `text-base` (16px) | `font-semibold` | `leading-normal` |
| Body text | `text-sm` (14px) | `font-normal` | `leading-relaxed` |
| Label / caption | `text-xs` (12px) | `font-medium` | `leading-normal` |
| Color value (hex) | `text-sm` (14px) | `font-mono font-medium` | `leading-normal` |
| Export code block | `text-xs` (12px) | `font-mono font-normal` | `leading-relaxed` |

---

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline/stroke icons (Lucide's default) — `strokeWidth={1.5}` for a refined look
- **Size:** 20px default (`w-5 h-5`), 16px for inline/compact (`w-4 h-4`), 24px for feature highlights (`w-6 h-6`)
- **Color:** Inherit from text color (`currentColor`) — never hardcode icon colors

### Key Icons (from Lucide)
| Element | Icon |
|---------|------|
| Photo mode | `Image` |
| Mood mode | `Sparkles` |
| Theory mode | `Palette` |
| Lock color | `Lock` / `Unlock` |
| Copy | `Copy` / `Check` (after copy) |
| Export | `Download` |
| Save | `Bookmark` / `BookmarkCheck` |
| Like | `Heart` / `HeartFilled` |
| Remix | `GitFork` |
| Search | `Search` |
| User/Profile | `User` |
| Settings | `Settings` |
| Contrast check | `Eye` |
| Pass (AAA) | `ShieldCheck` |
| Pass (AA) | `Shield` |
| Fail | `ShieldAlert` |
| Daily palette | `Calendar` |
| Share | `Share2` |
| Delete | `Trash2` |
| Close | `X` |
| Menu | `Menu` |
| Sun (light mode) | `Sun` |
| Moon (dark mode) | `Moon` |

---

## Custom SVG Elements

### Logo / Wordmark
- **Concept:** The word "ColorCraft" with a stylized palette swatch replacing the "o" in "Color" — five tiny colored circles arranged in an arc above the "o"
- **Style:** Clean sans-serif logotype (Inter Bold) with the swatch element as the single playful detail
- **Variants:** Full wordmark, icon-only (the swatch arc), dark mode inversion

### Empty States
- **No saved palettes:** Illustration of an open sketchbook with faint dotted outlines where color swatches would go, a pencil resting beside it. Gentle message: "Your palette collection is empty. Start creating or exploring!"
- **No search results:** Illustration of a magnifying glass over a fading color gradient that dissolves into transparency. Message: "No palettes found for that search."
- **No community palettes (filtered):** Illustration of paint tubes squeezed empty. Message: "No palettes match that filter yet. Be the first to create one!"

### Error Pages
- **404 Page:** Illustration of a broken color wheel with pieces scattered — one segment is missing. Headline: "This palette doesn't exist." Subtext: "Maybe it was archived, or maybe it never was."
- **500 / Error:** Illustration of paint splattered chaotically on a canvas. Headline: "Something went wrong." Subtext: "We're cleaning up the mess."

### Decorative Elements
- **Landing page hero:** Abstract floating color swatch cards at various angles with subtle parallax on scroll, against a soft gradient background (violet 50 → white)
- **Generator background:** Subtle dot grid pattern (zinc 100 dots on white) to give a "canvas" feel
- **Community feed header:** Flowing gradient wave separator (violet → indigo → sky) between header and card grid

---

## Layout & Spacing

### Spacing Scale
Follow Tailwind's default spacing scale strictly — no custom spacing values:
- **Component padding:** `p-4` (16px) for cards, `p-6` (24px) for sections
- **Gap between cards:** `gap-4` (16px) in grids, `gap-6` (24px) between sections
- **Page margins:** `px-4` mobile, `px-6` tablet, `px-8` desktop
- **Max content width:** `max-w-7xl` (1280px) with `mx-auto`

### Border Radius
- **Cards:** `rounded-xl` (12px) — all cards, modals, dropdowns
- **Buttons:** `rounded-lg` (8px)
- **Inputs:** `rounded-lg` (8px)
- **Color swatches (large):** `rounded-xl` (12px) — in generator
- **Color swatches (small/community cards):** `rounded-md` (6px)
- **Avatar/icons:** `rounded-full`
- **Chips/tags:** `rounded-full`

### Shadows
- **Card default:** `shadow-sm` — subtle, not floating
- **Card hover:** `shadow-md` — gentle elevation on hover
- **Modal:** `shadow-xl` — clear separation from content
- **Dropdown:** `shadow-lg` — prominent but tight
- **No shadows** on buttons — use background/border changes for button states

---

## Micro-Interactions & Animations

### Transitions (CSS)
- **All interactive elements:** `transition-all duration-200 ease-out`
- **Button hover:** Scale `scale-[1.02]` + background darken
- **Card hover:** Shadow upgrade (`shadow-sm` → `shadow-md`) + subtle translate-y `-translate-y-0.5`
- **Color swatch hover:** Scale `scale-105` + ring `ring-2 ring-violet-300`
- **Copy button:** On click, icon transitions from `Copy` to `Check` with a scale pop (`scale-110` then back)
- **Toggle/switch:** Smooth slide with background color transition

### Framer Motion Animations
- **Page transitions:** Fade + slide up (`opacity: 0→1`, `y: 10→0`, duration 300ms)
- **Community feed cards:** Stagger entrance (each card fades in 50ms after the previous)
- **Modal open/close:** Scale from 0.95→1 + fade, with backdrop fade
- **Palette generation:** When colors regenerate, each swatch flips/morphs to new color (cross-fade with scale)
- **Contrast matrix reveal:** Cells populate left-to-right, top-to-bottom with stagger (50ms per cell)
- **Export panel:** Slide in from right (desktop) or bottom sheet slide up (mobile)

### Loading States
- **Palette cards:** Skeleton with animated gradient shimmer (not spinners)
- **Photo extraction:** Progress ring around the upload area
- **Export:** Brief shimmer on the code block before content appears
- **Community feed:** 6 skeleton cards in grid matching actual card dimensions

---

## Responsive Design

### Breakpoints (Tailwind defaults)
- **Mobile:** < 640px — single column, bottom sheet panels
- **Tablet:** 640-1024px — two column generator (swatches + side panel)
- **Desktop:** 1024px+ — full three-panel layout where applicable

### Generator Layout
- **Mobile:** Full-width swatches stacked vertically, mode toggle at top, accessibility/export as bottom tabs
- **Tablet:** Swatches take 60% width, sidebar panel for accessibility/export takes 40%
- **Desktop:** Full-width swatches row, toolbar above, tabbed sidebar right

### Community Feed Layout
- **Mobile:** Single column cards
- **Tablet:** 2-column grid
- **Desktop:** 3-column grid (4 if viewport > 1440px)

---

## Dark Mode Strategy

- **Toggle in header:** Sun/Moon icon toggle with smooth transition
- **System preference detection:** On first visit, match `prefers-color-scheme`
- **User preference persisted** in localStorage (functional storage — no consent needed)
- **Implementation:** CSS variables on `:root` and `.dark` class on `<html>`, driven by Tailwind's `dark:` variant
- **Both modes are first-class** — design for both, not just "invert light mode"

---

## Design Principles (Internal Rules)

1. **The palette is the hero.** App chrome stays neutral so user colors pop.
2. **Show, don't describe.** Every color should be visible as a swatch, not just a hex code.
3. **One-click everything.** Copy, export, save — never more than one click from any color.
4. **Accessible by default.** The app itself must pass WCAG AA. Contrast checking is a feature, not an afterthought.
5. **No visual clutter.** If it's not directly useful, remove it. White space is a feature.
