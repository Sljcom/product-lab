# ShipSafe — Visual Design Direction

## Design Philosophy

ShipSafe should feel **trustworthy, approachable, and modern** — like a security guard who speaks your language, not a government bureaucrat reading you regulations. The design bridges the gap between "serious security tool" and "friendly product for non-developers." Think Stripe's clarity meets Linear's polish, with a security-focused palette.

## Design References

1. **Stripe Docs** — Clean layout, excellent typography hierarchy, approachable yet professional
2. **Linear** — Sleek dark/light modes, smooth animations, developer-friendly but not intimidating
3. **Vercel Dashboard** — Minimal, status-focused, great use of badges and status indicators
4. **Notion** — Welcoming to non-technical users, clear information hierarchy

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| **Navy** | `#0F172A` | Primary text, headers, dark backgrounds |
| **Indigo** | `#4F46E5` | Primary CTA buttons, links, active states |
| **Indigo Light** | `#818CF8` | Hover states, secondary accents |
| **Indigo Subtle** | `#EEF2FF` | Indigo backgrounds, selected states |

### Security Status Colors
| Name | Hex | Usage |
|------|-----|-------|
| **Critical Red** | `#DC2626` | Critical findings, danger badges |
| **Critical Red BG** | `#FEF2F2` | Critical finding card backgrounds |
| **Warning Amber** | `#D97706` | Warning findings, caution badges |
| **Warning Amber BG** | `#FFFBEB` | Warning finding card backgrounds |
| **Safe Green** | `#059669` | Passed checks, safe badges, success states |
| **Safe Green BG** | `#ECFDF5` | Safe finding card backgrounds |

### Neutrals
| Name | Hex | Usage |
|------|-----|-------|
| **White** | `#FFFFFF` | Page backgrounds, cards |
| **Gray 50** | `#F8FAFC` | Section backgrounds, subtle dividers |
| **Gray 100** | `#F1F5F9` | Input backgrounds, code blocks |
| **Gray 200** | `#E2E8F0` | Borders, dividers |
| **Gray 400** | `#94A3B8` | Placeholder text, secondary icons |
| **Gray 600** | `#475569` | Body text |
| **Gray 900** | `#0F172A` | Headers, primary text |

### Grade Colors (Report Card)
| Grade | Color | Hex |
|-------|-------|-----|
| A / A+ | Green | `#059669` |
| B / B+ | Teal | `#0D9488` |
| C / C+ | Amber | `#D97706` |
| D | Orange | `#EA580C` |
| F | Red | `#DC2626` |

## Typography

### Font Pairing
- **Headings:** `Inter` — Clean, modern sans-serif with excellent readability. Weights: 600 (semibold) for section headers, 700 (bold) for page titles
- **Body:** `Inter` — Same family for consistency, weights 400 (regular) and 500 (medium)
- **Code/Monospace:** `JetBrains Mono` — Excellent for code snippets in reports, clear distinction between similar characters (0/O, l/1)

### Type Scale
| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|------------|-------|
| Display | 48px / 3rem | 700 | 1.1 | Landing page hero |
| H1 | 36px / 2.25rem | 700 | 1.2 | Page titles |
| H2 | 24px / 1.5rem | 600 | 1.3 | Section headers |
| H3 | 20px / 1.25rem | 600 | 1.4 | Card titles, finding titles |
| Body Large | 18px / 1.125rem | 400 | 1.6 | Landing page body text |
| Body | 16px / 1rem | 400 | 1.5 | Standard body text |
| Body Small | 14px / 0.875rem | 400 | 1.5 | Captions, metadata |
| Code | 14px / 0.875rem | 400 | 1.6 | Code snippets (JetBrains Mono) |

### Font Installation
- `@fontsource-variable/inter` — Variable font, supports all needed weights
- `@fontsource/jetbrains-mono` — Fixed-width for code blocks

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline / stroke icons (not filled), consistent 24px default size
- **Stroke width:** 1.5px (Lucide default) — clean and modern
- **Key icons:**
  - Shield / ShieldCheck / ShieldAlert — security status
  - AlertTriangle — warnings
  - AlertCircle — critical
  - CheckCircle — passed/safe
  - Code — code input
  - Github — GitHub connection
  - Upload — file upload
  - FileText — reports
  - TrendingUp — score trends
  - Lock — authentication/security
  - Eye / EyeOff — visibility toggles
  - Copy — copy to clipboard
  - ExternalLink — external links
  - Settings — settings page
  - BarChart3 — dashboard stats
  - Clock — scan history

## Logo Concept

**Wordmark + Icon:** "ShipSafe" in Inter Bold with a custom shield icon to the left.

The shield icon should be:
- Simple geometric shield shape
- Contain a checkmark inside
- Uses indigo (`#4F46E5`) as primary color
- Can work at small sizes (favicon)
- SVG component for inline use

**Variants:**
- Full logo: Icon + "ShipSafe" text
- Compact: Icon only (for favicon, mobile nav)
- Monochrome: All white or all dark (for dark/light backgrounds)

## Component Design Patterns

### Cards
- White background (`#FFFFFF`)
- 1px border (`#E2E8F0`)
- 12px border radius
- Subtle shadow: `0 1px 3px rgba(0,0,0,0.06)`
- Hover: lift shadow to `0 4px 12px rgba(0,0,0,0.08)`

### Buttons
- **Primary:** Indigo bg (`#4F46E5`), white text, 8px radius, hover: darken to `#4338CA`
- **Secondary:** White bg, 1px gray border, navy text, hover: gray-50 bg
- **Danger:** Red bg (`#DC2626`), white text, used only for destructive actions
- **Ghost:** No bg/border, indigo text, hover: indigo-subtle bg
- Height: 40px (default), 36px (small), 48px (large)
- Transition: `all 150ms ease`

### Finding Cards (Report)
- Left border: 4px solid in severity color (red/amber/green)
- Background: severity bg color at 50% opacity
- Expandable/collapsible with smooth height animation
- Severity badge (pill) in top-right corner

### Grade Ring (Report Header)
- Circular progress indicator (SVG)
- Animated on mount (0 to final score)
- Color matches grade (A=green, B=teal, C=amber, D=orange, F=red)
- Large center text: letter grade
- Smaller text below: percentage score

### Input Fields
- Gray-100 background, 1px gray-200 border
- 8px border radius
- Focus: 2px indigo ring (`ring-indigo-500`)
- Placeholder text in gray-400

### Code Blocks
- JetBrains Mono font
- Gray-100 background
- 8px border radius
- Line numbers in gray-400
- Syntax highlighting (use a lightweight library or CSS-based)
- Copy button in top-right corner

## Custom Illustrations (SVG)

### Landing Page Hero
- Abstract shield graphic with code elements flowing through it
- Geometric/line-art style
- Uses indigo + navy palette
- Conveys "protection" + "code" visually

### Empty States
1. **No Scans Yet:** Friendly shield character with a magnifying glass, "Let's check your code!" caption
2. **All Clear / A+ Grade:** Shield with sparkles/stars animation, celebratory feel
3. **No Findings in Category:** Simple checkmark in a circle, "Nothing to see here — you're safe!"

### Error Pages
- **404:** Shield with a question mark, "This page got lost in the code"
- **500:** Shield with a wrench, "We're fixing something — try again in a moment"

### Onboarding
- Step illustrations showing: paste code → see results → fix issues
- Simple line-art style, indigo/navy palette

## Micro-Interactions

### Animations (Framer Motion)
- **Page transitions:** Fade in + subtle slide up (200ms)
- **Card hover:** Lift shadow + slight scale (1.01)
- **Finding expand/collapse:** Smooth height animation (300ms spring)
- **Grade ring:** Animated circular progress on mount (800ms ease-out)
- **Scan progress:** Pulsing/breathing animation during scan
- **Button press:** Scale down slightly on click (0.97)
- **Badge appear:** Pop-in with spring physics
- **Success state:** Checkmark draw animation

### Transitions (CSS)
- All interactive elements: `transition-all duration-150 ease-in-out`
- Color changes on hover: smooth 150ms
- Focus rings: immediate (no transition)

## Layout

### Desktop (1280px+)
- Max content width: 1200px, centered
- Navigation: Top horizontal bar, sticky
- Dashboard: Sidebar (240px) + main content area
- Reports: Single-column, card-based layout

### Tablet (768-1279px)
- Navigation: Top bar, condensed
- Dashboard: No sidebar, stack vertically
- Reports: Same as desktop

### Mobile (< 768px)
- Navigation: Bottom tab bar (Dashboard, Scan, History, Settings)
- Full-width cards
- Stacked layout throughout

## Dark Mode

Not in MVP. The light theme is primary. Dark mode can be added post-launch as a "Could Have" feature. The color palette is designed to support future dark mode with minimal changes (swap white ↔ navy, adjust neutral grays).
