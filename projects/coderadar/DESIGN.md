# CodeRadar — Visual Design Direction

## Design Philosophy

CodeRadar's design must communicate **trust, clarity, and authority** — like a financial dashboard from a company you'd trust with your money. Non-technical users should feel confident, not overwhelmed. The interface should feel like a premium health report, not a developer tool.

**Design references:**
- **Linear** — clean, dark-mode-first SaaS with crisp typography and purposeful use of color
- **Stripe Dashboard** — professional, trustworthy, excellent data visualization
- **Mercury Bank** — modern fintech that makes complex financial data feel simple
- **Vercel Dashboard** — developer-adjacent but clean enough for non-technical users

---

## Color Palette

### Primary Brand Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Radar Blue** | `#2563EB` | Primary brand color, CTAs, active states, links |
| **Radar Blue Light** | `#3B82F6` | Hover states, secondary accents |
| **Radar Blue Dark** | `#1D4ED8` | Pressed states, headings on light backgrounds |

### Grade Colors (Core to the Product)

| Grade | Color Name | Hex | Ring/Badge Color |
|-------|-----------|-----|------------------|
| A | **Emerald** | `#10B981` | Healthy, great score |
| B | **Sky** | `#06B6D4` | Good, minor issues |
| C | **Amber** | `#F59E0B` | Needs attention |
| D | **Orange** | `#F97316` | Significant risks |
| F | **Rose** | `#EF4444` | Critical, urgent action needed |

### Neutral Palette (Dark Mode First)

| Name | Hex | Usage |
|------|-----|-------|
| **Background** | `#0A0E1A` | Main page background |
| **Surface** | `#111827` | Cards, panels, containers |
| **Surface Elevated** | `#1F2937` | Hover states on cards, dropdowns |
| **Border** | `#374151` | Card borders, dividers |
| **Border Subtle** | `#1F2937` | Subtle separators |
| **Text Primary** | `#F9FAFB` | Headings, important text |
| **Text Secondary** | `#9CA3AF` | Body text, descriptions |
| **Text Muted** | `#6B7280` | Timestamps, metadata, placeholders |

### Light Mode (Secondary — For Email Reports)

| Name | Hex | Usage |
|------|-----|-------|
| **Background** | `#F8FAFC` | Page background |
| **Surface** | `#FFFFFF` | Cards |
| **Border** | `#E2E8F0` | Card borders |
| **Text Primary** | `#0F172A` | Headings |
| **Text Secondary** | `#475569` | Body text |

---

## Typography

### Font Pairing

| Role | Font | Weight | Source |
|------|------|--------|--------|
| **Headings** | **Inter** | 600 (SemiBold), 700 (Bold) | `@fontsource/inter` |
| **Body Text** | **Inter** | 400 (Regular), 500 (Medium) | `@fontsource/inter` |
| **Scores/Numbers** | **JetBrains Mono** | 700 (Bold) | `@fontsource/jetbrains-mono` |

**Rationale:** Inter is the gold standard for dashboard UIs — supremely legible at all sizes, with excellent number rendering. JetBrains Mono for scores adds a technical-but-approachable feel (like reading a credit score that has a "tech" edge). Single font family (Inter) for most UI keeps things clean; the mono font is reserved only for scores and grades to make them visually distinct.

### Type Scale

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| H1 | 36px / 2.25rem | Bold (700) | 1.2 | Page titles |
| H2 | 24px / 1.5rem | SemiBold (600) | 1.3 | Section headers |
| H3 | 20px / 1.25rem | SemiBold (600) | 1.4 | Card titles |
| H4 | 16px / 1rem | SemiBold (600) | 1.5 | Subsections |
| Body | 15px / 0.9375rem | Regular (400) | 1.6 | Main text |
| Body Small | 13px / 0.8125rem | Regular (400) | 1.5 | Secondary text |
| Caption | 12px / 0.75rem | Medium (500) | 1.4 | Labels, timestamps |
| Score Display | 64px / 4rem | Bold (700) | 1 | Ship Confidence Score number |
| Grade Display | 48px / 3rem | Bold (700) | 1 | A-F grade letters |

---

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline (stroke-width: 1.75) — matches the clean, professional aesthetic
- **Size:** 20px for inline, 24px for navigation, 32px for feature icons, 48px for empty states
- **Color:** Inherits from text color (usually `text-secondary` or grade colors)
- **Consistency:** All icons use the same stroke weight — never mix outline and filled styles

### Key Icon Mappings

| Concept | Icon |
|---------|------|
| Security | `Shield` / `ShieldAlert` / `ShieldCheck` |
| Dependencies | `Package` / `PackageOpen` |
| Maintainability | `Wrench` / `Settings` |
| Test Coverage | `FlaskConical` / `TestTube2` |
| Score Up | `TrendingUp` |
| Score Down | `TrendingDown` |
| Scan | `Radar` / `ScanLine` |
| Repository | `GitBranch` / `FolderGit2` |
| Report | `FileText` / `ClipboardList` |
| Alert | `AlertTriangle` |
| Critical | `CircleX` |
| Info | `Info` |
| Email | `Mail` |
| Settings | `Settings` |
| User | `User` |
| External Link | `ExternalLink` |

---

## Component Design

### Grade Cards

The four grade cards are the visual centerpiece of the dashboard:

```
┌────────────────────────┐
│  ┌──────┐              │
│  │  B+  │  Dependencies│
│  └──────┘              │
│  ▓▓▓▓▓▓▓▓░░  78/100    │
│                        │
│  3 outdated packages   │
│  ↑ 5 pts from last scan│
└────────────────────────┘
```

- Grade letter uses `JetBrains Mono Bold` at 48px
- Grade letter color matches the grade color (Emerald for A, etc.)
- Background is `Surface` with 1px `Border` stroke
- Progress bar shows numeric score as fill percentage
- Subtle glow/shadow matching grade color on the letter
- Hover: card elevates slightly (`translateY(-2px)`, shadow increases)
- Click: navigates to detail view for that category

### Ship Confidence Score (Hero Component)

```
        ╭─────────────╮
       ╱               ╲
      │                 │
      │       72        │
      │  Ship Confidence│
       ╲               ╱
        ╰─────────────╯
      "Needs Attention"
```

- Large circular ring (SVG) showing score as arc fill
- Score number centered in the ring, `JetBrains Mono Bold` at 64px
- Ring color transitions through grade colors based on score
- Label below: "Ship with Confidence" / "Needs Attention" / "Significant Risks" / "Critical Issues"
- Subtle animated fill on first load (ring draws from 0 to current value)

### Issue Cards

```
┌─────────────────────────────────────────────────┐
│ 🔴 CRITICAL                                     │
│                                                  │
│ Your app stores passwords without encryption     │
│                                                  │
│ If a data breach occurs, every user's password   │
│ would be exposed in plain text. Attackers could   │
│ use them to access users' other accounts.        │
│                                                  │
│ 📍 src/auth/login.ts                             │
│                                                  │
│ [Ask Developer to Fix]  [Learn More]             │
└─────────────────────────────────────────────────┘
```

- Severity badge (filled pill): Critical (rose), High (orange), Medium (amber), Low (sky)
- Summary in bold, detail in regular weight
- File location shown in mono font
- Action buttons as ghost buttons
- Left border accent matching severity color (4px)

### Navigation

- Left sidebar (desktop) / bottom nav (mobile)
- Nav items: Dashboard, Repositories, Reports, Settings
- Active state: blue highlight + filled icon
- Collapsed on mobile to bottom tab bar
- User avatar + plan badge at bottom of sidebar

---

## Custom SVG Illustrations

### Empty States

| State | Illustration | Description |
|-------|-------------|-------------|
| No repos connected | Radar/satellite dish with signal waves | Friendly illustration of a radar dish scanning the sky with no targets found. Caption: "No repositories connected yet" |
| First scan pending | Magnifying glass over code | Magnifying glass hovering over abstract code lines. Caption: "Ready to scan — pick a repo to get started" |
| All clear (A grades) | Shield with checkmark, confetti | Celebratory shield icon with sparkles. Caption: "Your codebase is in great shape!" |
| Scan in progress | Radar sweep animation | Rotating radar sweep line with blips appearing. Caption: "Scanning your code..." |

### Error Pages

| Page | Illustration |
|------|-------------|
| 404 | Broken radar dish with a confused expression, wires exposed. "This page got lost in the signal." |
| 500 | Radar dish with error sparks. "Something went wrong on our end. We're on it." |
| Rate limited | Clock icon with slow-spin animation. "Whoa, too fast! Give us a moment." |

### Onboarding

| Step | Illustration |
|------|-------------|
| Welcome | Abstract codebase transforming into a simple dashboard |
| Connect GitHub | GitHub logo connecting to CodeRadar radar icon with a line/beam |
| First Results | Dashboard preview with animated grade reveals |

---

## Logo / Wordmark

**Logo concept:** A stylized radar sweep icon combined with a code bracket.

```
   ╱|╲
  ╱ | ╲    CodeRadar
 ╱  ·  ╲
╱___|___╲
```

- Radar sweep (quarter-circle arc) with a code bracket `</>` integrated as the "blip" on the radar
- Primary color: Radar Blue (`#2563EB`)
- Clean, geometric, minimal
- Works at small sizes (favicon: just the radar icon without text)
- Wordmark: "CodeRadar" in Inter Bold, "Code" in Text Primary, "Radar" in Radar Blue

---

## Spacing & Layout

- **Spacing scale:** Tailwind default (4px base: 1=4px, 2=8px, 3=12px, 4=16px, 6=24px, 8=32px)
- **Border radius:**
  - Cards: `rounded-xl` (12px)
  - Buttons: `rounded-lg` (8px)
  - Badges/pills: `rounded-full`
  - Inputs: `rounded-lg` (8px)
- **Shadows:**
  - Cards: `shadow-lg shadow-black/10` (dark mode)
  - Elevated: `shadow-xl shadow-black/20`
  - Grade glow: `shadow-[color]/20` matching grade color
- **Max content width:** 1200px (centered)
- **Sidebar width:** 240px (desktop), hidden on mobile (bottom nav instead)
- **Grid:** 12-column on desktop, stacks to single column on mobile
- **Card grid:** 4 columns for grade cards (desktop), 2 columns (tablet), 1 column (mobile)

---

## Animations & Micro-Interactions

- **Page transitions:** Fade-in with subtle upward motion (`framer-motion`, 200ms ease-out)
- **Score ring:** Animated draw from 0 to value on first view (800ms ease-out)
- **Grade reveals:** Staggered fade-in, each card appearing 100ms after the previous
- **Hover effects:** All interactive elements have 150ms transition on hover (color, shadow, transform)
- **Focus rings:** 2px offset ring in Radar Blue for keyboard navigation (WCAG compliant)
- **Loading:** Skeleton screens matching card shapes, pulsing animation (not spinners)
- **Score change:** Number counter animation when score updates (old → new value)
- **Severity badges:** Subtle pulse animation on Critical issues to draw attention

---

## Email Report Design

Weekly email reports use a **light theme** (better email client compatibility):

- White background, clean card layout
- CodeRadar logo at top
- Score summary with colored grade badges (inline styles for email compatibility)
- Trend arrows: green up, red down, gray stable
- Simple table for top issues
- Single CTA button: "View Full Dashboard" in Radar Blue
- Footer: unsubscribe link, privacy policy link
- Mobile-optimized (600px max width, large touch targets)

---

## Accessibility

- WCAG AA contrast ratios minimum (4.5:1 for text, 3:1 for large text)
- All grade colors pass contrast checks against both dark and light backgrounds
- Focus-visible outlines on all interactive elements
- Skip-to-content link
- Semantic HTML throughout (proper heading hierarchy, landmark regions)
- Screen reader labels for all icon-only buttons
- Reduced motion preference respected (disable animations when `prefers-reduced-motion`)
