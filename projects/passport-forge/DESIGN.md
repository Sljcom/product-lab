# PassportForge — Visual Design Direction

*Completed: 2026-02-22*

---

## Design Philosophy

PassportForge sits at the intersection of **regulatory compliance** and **brand storytelling**. The design must feel:

- **Trustworthy and official** — users are creating legal compliance documents
- **Warm and approachable** — not sterile corporate software; our users are artisans and creatives
- **Crafted and premium** — the passport pages are brand assets; they must look as good as the products they describe
- **Simple and uncluttered** — non-technical users should never feel overwhelmed

**Design inspiration references:**
- **Stripe** — clean dashboard, clear hierarchy, trustworthy fintech aesthetic
- **Notion** — approachable workspace feel, gentle onboarding
- **Linear** — elegant simplicity, refined typography, purposeful use of color
- **Patagonia's Footprint Chronicles** — storytelling through product transparency

---

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Forge Blue** | `#1B4965` | Primary brand color. Headers, navigation, primary buttons, links. Deep teal-navy that conveys trust and professionalism. |
| **Forge Teal** | `#62B6CB` | Secondary brand color. Hover states, accents, secondary elements. Lighter, more approachable complement to Forge Blue. |

### Accent Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Craft Gold** | `#CAA53D` | Premium accent. Upgrade CTAs, Pro/Studio badges, achievement highlights. Warm gold that evokes craftsmanship. |
| **Leaf Green** | `#2D6A4F` | Compliance success, sustainability markers, "compliant" badges. |

### Semantic / Status Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success Green** | `#059669` | Compliant fields, successful actions, green badges |
| **Warning Amber** | `#D97706` | Partially compliant, recommended fields, warnings |
| **Error Red** | `#DC2626` | Missing required fields, errors, destructive actions |
| **Info Blue** | `#3B82F6` | Informational messages, tooltips, help text |

### Neutral Palette

| Name | Hex | Usage |
|------|-----|-------|
| **Ink** | `#1A1A2E` | Body text, headings |
| **Charcoal** | `#3D3D4F` | Secondary text, labels (darkened from `#4A4A5A` for WCAG AA contrast on mist backgrounds) |
| **Slate** | `#6B7280` | Muted text, placeholders |
| **Cloud** | `#E5E7EB` | Borders, dividers |
| **Mist** | `#F3F4F6` | Background surfaces, card backgrounds |
| **Snow** | `#FAFBFC` | Page background |
| **White** | `#FFFFFF` | Card surfaces, input backgrounds |

### Passport Page Colors (Consumer-Facing)

The public passport page uses a refined subset for a clean, brand-neutral look:
- Background: Snow (`#FAFBFC`)
- Text: Ink (`#1A1A2E`)
- Accents: Forge Teal (`#62B6CB`) for section dividers, Leaf Green (`#2D6A4F`) for sustainability badges
- Material chart: a muted, nature-inspired palette for material segments (generated dynamically)

---

## Typography

### Font Pairing

| Role | Font | Weight(s) | Package |
|------|------|-----------|---------|
| **Headings** | **DM Serif Display** | 400 (Regular) | `@fontsource/dm-serif-display` |
| **Body / UI** | **Inter** | 400, 500, 600, 700 | `@fontsource-variable/inter` |
| **Mono (code, data)** | **JetBrains Mono** | 400 | `@fontsource/jetbrains-mono` |

### Why This Pairing

- **DM Serif Display** for headings: elegant serif that evokes craftsmanship, provenance, and quality. It makes passport pages feel like curated documents, not forms. Works beautifully at large sizes.
- **Inter** for body/UI: the gold standard for web application interfaces. Highly legible, professional, works at all sizes. Clean and modern without being cold.
- **JetBrains Mono** for data fields: used sparingly for product codes, percentages, technical data.

### Type Scale

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Page title | DM Serif Display | 32px / 2rem | 400 | 1.2 |
| Section heading | DM Serif Display | 24px / 1.5rem | 400 | 1.3 |
| Subsection heading | Inter | 18px / 1.125rem | 600 | 1.4 |
| Body text | Inter | 16px / 1rem | 400 | 1.6 |
| Small text | Inter | 14px / 0.875rem | 400 | 1.5 |
| Caption / label | Inter | 12px / 0.75rem | 500 | 1.4 |
| Data / code | JetBrains Mono | 14px / 0.875rem | 400 | 1.5 |

---

## Iconography

### Library

- **Primary:** Lucide React (`lucide-react`) — clean, consistent outline style
- Icons used outline/stroke style only (no filled icons) for consistency
- Stroke width: 1.5px (Lucide default) for most icons, 2px for emphasis

### Key Icons (Lucide Names)

| Concept | Lucide Icon |
|---------|-------------|
| Products | `Package` |
| Add new | `Plus` |
| Edit | `Pencil` |
| Delete | `Trash2` |
| QR code | `QrCode` |
| Download | `Download` |
| Settings | `Settings` |
| User/Account | `User` |
| Dashboard | `LayoutDashboard` |
| Analytics | `BarChart3` |
| Search | `Search` |
| Filter | `SlidersHorizontal` |
| Upload | `Upload` |
| Check/Compliant | `CheckCircle2` |
| Warning | `AlertTriangle` |
| Error | `XCircle` |
| Info | `Info` |
| Materials | `Layers` |
| Location/Origin | `MapPin` |
| Care | `Heart` |
| Sustainability | `Leaf` |
| Certificate | `Award` |
| Team | `Users` |
| Import/CSV | `FileSpreadsheet` |
| Link/Share | `ExternalLink` |
| Copy | `Copy` |
| Brand | `Store` |
| Passport | `FileCheck2` |
| Arrow right | `ChevronRight` |
| Close | `X` |

---

## Custom SVG Elements

### Logo / Wordmark

The PassportForge logo combines a stylized shield (representing trust/compliance) with a forge anvil motif (representing craftsmanship). The wordmark uses DM Serif Display for "Passport" and Inter Bold for "Forge" — the contrast between serif and sans-serif echoes the product's dual nature: official compliance document + creative brand asset.

- Logo mark: Shield outline with an anvil/spark detail inside
- Colors: Forge Blue (`#1B4965`) primary, Craft Gold (`#CAA53D`) spark accent
- Minimum size: 24px height for the mark, 120px width for the full wordmark

### Custom Illustrations Needed

| Location | Concept | Style |
|----------|---------|-------|
| **Empty dashboard** | Artisan at a worktable with blank passport outlines floating around them | Line art + spot color (Forge Teal + Craft Gold). Warm, inviting. |
| **Wizard intro** | A product (generic: a garment on hanger) with data flowing into a passport document | Flowing lines connecting product to passport. Shows the "fill in data, get a passport" concept. |
| **Public passport page header** | Decorative border/frame element for the passport page | Subtle geometric pattern inspired by official document borders. Not heavy — just enough to frame the content. |
| **404 / Not Found** | A broken QR code reassembling itself | Playful but not silly. Encourages user to go back to dashboard. |
| **Compliance complete** | A passport with a green check and subtle confetti/spark elements | Celebratory moment when all fields are compliant. |
| **Onboarding welcome** | Hands shaping/forming something (clay, fabric) — representing artisan work | Connects with the maker audience. Inclusive, abstract. |

Style guide for illustrations:
- Line art with 2px stroke in Forge Blue
- Spot color fills using Forge Teal and Craft Gold at 15–30% opacity
- No photorealistic elements; keep abstract/geometric
- Consistent with icon stroke weight (feels like the same visual family)

---

## Component Patterns

### Cards

- Background: White (`#FFFFFF`)
- Border: 1px solid Cloud (`#E5E7EB`)
- Border radius: 12px
- Shadow: `0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)`
- Hover shadow: `0 4px 12px rgba(0,0,0,0.08)`
- Padding: 20px (16px on mobile)
- Transition: `shadow 0.2s ease, transform 0.2s ease`
- Hover transform: `translateY(-1px)`

### Buttons

| Variant | Background | Text | Border | Hover |
|---------|-----------|------|--------|-------|
| Primary | Forge Blue `#1B4965` | White | none | Darken 10% |
| Secondary | White | Forge Blue | 1px Forge Blue | Mist background |
| Accent | Craft Gold `#CAA53D` | White | none | Darken 10% |
| Danger | transparent | Error Red | 1px Error Red | Error Red bg, white text |
| Ghost | transparent | Charcoal | none | Mist background |

- Border radius: 8px
- Padding: 10px 20px (default), 8px 16px (small), 12px 24px (large)
- Font: Inter 500
- Transition: `background-color 0.15s ease, transform 0.1s ease`
- Active: `transform: scale(0.98)`
- Focus ring: 2px offset, Forge Teal with 40% opacity

### Inputs

- Background: White
- Border: 1px solid Cloud (`#E5E7EB`)
- Border radius: 8px
- Padding: 10px 14px
- Font: Inter 400, 16px
- Focus border: Forge Blue (`#1B4965`)
- Focus ring: 3px Forge Teal at 20% opacity
- Error border: Error Red
- Placeholder: Slate (`#6B7280`)
- Label: above input, Inter 500, 14px, Charcoal

### Badges / Status Pills

| Status | Background | Text | Border |
|--------|-----------|------|--------|
| Compliant | `#ECFDF5` | `#059669` | none |
| Warning | `#FFFBEB` | `#D97706` | none |
| Non-compliant | `#FEF2F2` | `#DC2626` | none |
| Draft | `#F3F4F6` | `#6B7280` | none |
| Pro badge | `#FEF9EC` | `#CAA53D` | 1px `#CAA53D` |
| Studio badge | `#EFF6FF` | `#1B4965` | 1px `#1B4965` |

- Border radius: 9999px (pill)
- Padding: 4px 10px
- Font: Inter 500, 12px

---

## Spacing Scale

Use Tailwind's default spacing scale consistently:

| Token | Value | Usage |
|-------|-------|-------|
| `1` | 4px | Tiny gaps (icon-text) |
| `2` | 8px | Tight spacing |
| `3` | 12px | Input padding, small card gaps |
| `4` | 16px | Standard card padding (mobile) |
| `5` | 20px | Standard card padding (desktop) |
| `6` | 24px | Section gaps |
| `8` | 32px | Major section spacing |
| `10` | 40px | Page section gaps |
| `12` | 48px | Hero section padding |
| `16` | 64px | Page-level vertical rhythm |
| `20` | 80px | Major page sections |

---

## Micro-Interactions & Animation

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Card hover | Shadow increase + translateY(-1px) | 200ms | ease |
| Button press | scale(0.98) | 100ms | ease |
| Page transitions | Fade in + slight upward slide (8px) | 300ms | ease-out |
| Wizard step transition | Slide left/right with fade | 250ms | ease-in-out |
| Modal open | Fade in + scale from 0.95 | 200ms | ease-out |
| Toast notification | Slide in from top-right | 300ms | ease-out |
| Compliance check animation | Checkmark draws itself (SVG path animation) | 400ms | ease |
| Material pie chart | Segments animate in from 0 | 500ms | ease-out |
| Loading skeleton | Shimmer gradient animation | 1.5s loop | linear |
| QR code reveal | Scale from 0 with slight bounce | 350ms | spring |

**Library:** Use `framer-motion` for page transitions, wizard step animations, and the compliance checkmark. Use CSS transitions for simple hover/focus effects.

---

## Layout

### Dashboard Layout

- **Sidebar:** Fixed left, 256px wide (desktop), collapsible on mobile (hamburger menu)
- **Main content:** Fluid width, max-width 1200px, centered with auto margins
- **Top bar:** Sticky, 64px height, brand name + plan badge + account menu

### Public Passport Page Layout

- **Single column:** max-width 680px, centered
- **No sidebar, no navigation** — focused reading experience
- **Generous whitespace:** the content should breathe, like a premium product page
- **Hero image:** full-width within the column, rounded corners

### Breakpoints

| Name | Width | Layout Change |
|------|-------|--------------|
| Mobile | <640px | Single column, sidebar becomes hamburger, compact spacing |
| Tablet | 640–1024px | Content area expands, sidebar still collapsible |
| Desktop | >1024px | Full sidebar + content area |

### Dark Mode

Not planned for MVP. The brand aesthetic is light-mode focused (craftsmanship, warmth, approachability). Dark mode is a Could Have for v2.

---

## Passport Page Design

The public passport page is the most important design surface — it's what consumers see when they scan a QR code. It must feel like a premium document.

### Structure

1. **Brand header:** Logo + brand name (if brand has uploaded logo)
2. **Product hero:** Large product photo with optional gallery (swipeable on mobile)
3. **Material composition:** Horizontal stacked bar or donut chart showing material percentages, with each material labeled below
4. **Origin & story:** Map pin icon + manufacturing country, material sourcing countries. Full "origin story" text if provided.
5. **Care & maintenance:** Care icons (wash, iron, dry clean) with text instructions
6. **Sustainability:** Certifications listed with icons, recyclability info, end-of-life guidance
7. **Footer:** "Verified by PassportForge" link (free tier) or brand-only footer (Pro+)

### Passport Page Aesthetic

- Clean white background with subtle warm gray borders
- Decorative top border: a thin line with a subtle geometric pattern (SVG) in Forge Teal
- Section dividers: thin horizontal lines with small Lucide icons (Layers for materials, MapPin for origin, Heart for care, Leaf for sustainability)
- Material chart uses a curated palette of muted, nature-inspired colors:
  - `#62B6CB` (teal), `#2D6A4F` (green), `#CAA53D` (gold), `#8B5E3C` (brown), `#9B72AA` (purple), `#E07A5F` (terracotta)
- Typography: DM Serif Display for the product name and section titles, Inter for all body text
- Spacing: generous — at least 32px between sections
