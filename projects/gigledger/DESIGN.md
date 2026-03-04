# Design Direction: GigLedger

> Phase 4 — Visual Identity & Design System

---

## Product Personality

GigLedger should feel **trustworthy, clear, and encouraging** — not corporate, not intimidating, not cold. The target user (gig worker, delivery driver, freelancer) is often financially anxious. The design must communicate:
- "We simplified this for you — it's not complicated"
- "You're in control — no surprises"
- "This is your money, clearly explained"

Think: the warmth of Cash App's clarity, the approachability of Linear's polish, the friendliness of Headspace — applied to personal finance.

**NOT:** the clinical white of QuickBooks, the enterprise-heavy feel of Intuit products.

---

## Color Palette

### Primary Colors
- **Sage Green (primary):** `#3D9A73` — Trust, money, growth, calm. Used for primary buttons, active states, Owe-O-Meter progress ring (filling up = healthy savings progress).
- **Forest Deep (primary dark):** `#1E5C41` — Used for dark mode backgrounds, heavy text on light bg.
- **Sage Light:** `#A8D5BC` — Soft tint, used for selected states, hover backgrounds, badges.

### Secondary / Accent
- **Warm Amber (accent):** `#E07B39` — Used for due-soon warnings, quarterly deadline badges, "attention needed" states. Warm, not alarming.
- **Amber Light:** `#FAD5B5` — Used for deadline reminder banners.

### Neutral Palette
- **Gray 900:** `#1A1A1A` — Primary text
- **Gray 700:** `#3D3D3D` — Secondary text, labels
- **Gray 400:** `#9B9B9B` — Muted text, placeholders
- **Gray 200:** `#E8E8E8` — Dividers, card borders
- **Gray 100:** `#F5F5F5` — Page backgrounds, card backgrounds (light mode)
- **White:** `#FFFFFF` — Card surfaces, modals

### Status Colors
- **Income green:** `#27AE60` — Income amounts, positive numbers
- **Expense red:** `#E74C3C` — Expense amounts, negative numbers
- **Tax amber:** `#F39C12` — Tax estimates, owed amounts (not danger, just attention)

---

## Typography

### Heading Font: Inter (600, 700)
- Clean, modern, geometric — feels trustworthy for financial tools
- Already familiar to users from countless productive apps
- Install via `@fontsource/inter`

### Body Font: Inter (400, 500)
- Unified typeface — Inter works for both headings and body
- Consistent feel, no jarring font switches

### Monospace: JetBrains Mono (400, 500)
- Used exclusively for financial figures — income amounts, tax estimates, account totals
- Monospace numerals prevent layout shift when numbers update
- Install via `@fontsource/jetbrains-mono`

### Type Scale
- **Display:** 36px / Inter 700 — dashboard "Total Earned: $X,XXX"
- **H1:** 28px / Inter 700 — page titles
- **H2:** 22px / Inter 600 — section headers
- **H3:** 18px / Inter 600 — card titles
- **Body:** 16px / Inter 400 — general text
- **Label:** 14px / Inter 500 — form labels, metadata
- **Caption:** 12px / Inter 400 — timestamps, secondary info
- **Number (mono):** varies / JetBrains Mono — all dollar amounts

---

## Overall Aesthetic

**Clean-but-warm dashboard** aesthetic. Reference points:
1. **Copilot** (personal finance app) — clean charts, warm color coding, no clutter
2. **Linear** — excellent information density without feeling cramped; refined details
3. **Stripe Dashboard** — financial data presented with clarity, excellent typography hierarchy

**Key aesthetic decisions:**
- Light mode primary (with dark mode as second priority in v1)
- Subtle card shadows (`0 2px 8px rgba(0,0,0,0.08)`) — not flat, not heavy
- Rounded corners: `rounded-xl` (12px) for cards, `rounded-lg` (8px) for inputs and buttons
- Green as the primary accent — reinforces "money" without being Wall Street corporate
- Amber/orange for tax-related attention states — warm, not alarming

---

## Logo Concept

**Mark:** A simple ledger book icon — the spine of a notebook with a small coin or upward trend line integrated. Clean geometric, 2-tone (sage green + forest deep).

**Wordmark:** "GigLedger" in Inter 700, with "Gig" in gray-900 and "Ledger" in sage green. Or full sage green for brand recognition.

**Tagline (under logo when space allows):** "Your income, clearly."

**Logo as SVG React component** — scalable, no rasterization.

---

## Icon Style

**Library:** Lucide React — outline style, consistent 24px grid.
- Income: `TrendingUp`, `DollarSign`, `ArrowDownCircle`
- Expenses: `Receipt`, `ShoppingBag`, `ArrowUpCircle`
- Mileage: `Car`, `MapPin`, `Navigation`
- Tax: `Calculator`, `FileText`, `Clock`
- Navigation: `LayoutDashboard`, `BarChart2`, `Settings`, `Bell`

**Never use emoji as icons or decorative elements.**

---

## Illustration Style

**Style:** Simple, geometric flat illustrations with the sage green / amber palette. Friendly, minimal, not cartoonish. Similar to Notion's or Headspace's illustration style.

**Required custom SVG illustrations:**
1. **EmptyDashboard** — A person looking at a clean ledger, anticipating filling it. Used on first-time dashboard.
2. **OweOMeterZero** — A gauge at zero with "Start tracking to see your estimate". Used when no income entered.
3. **TaxReminder** — A calendar with a highlighted date and a gentle alert. Used in reminder flow.
4. **SuccessReport** — A document with a checkmark, sparkle effect. Used after year-end export.
5. **EmptyMileage** — A car on a road with dotted line. Used on empty mileage page.
6. **NotFound (404)** — A gig worker looking at an empty map pin. Friendly, consistent with brand.
7. **Logo SVG** — The GigLedger mark + wordmark as an SVG component.

---

## Key UI Components

### Owe-O-Meter (Hero Widget)
- **Design:** Large circular progress ring (sage green filling) showing "Estimated Q[X] Taxes"
- Center of ring shows dollar amount in JetBrains Mono
- Ring fills proportionally (0% = just started tracking, 100% = Q deadline coming)
- Color transitions: sage green (early) → amber (30 days out) → warm red (7 days out)
- Below ring: "Due: [date]" in amber/red, "Pay at IRS Direct Pay →" link

### Income Source Cards
- Card per source, showing: source name, icon (based on type), current month total (mono), total entries badge
- Tap to expand to income entry list
- "+ Log Income" button per card

### Financial Figures Typography
- ALL dollar amounts: JetBrains Mono — prevents visual jitter when numbers change
- Positive amounts (income): `#27AE60` green
- Negative amounts (expenses): `#E74C3C` red
- Tax estimates: `#F39C12` amber

### Bottom Navigation (Mobile-first)
- 4 tabs: Dashboard (home), Income, Expenses, Mileage
- Tab bar fixed at bottom, standard iOS/Android positioning
- Active tab: sage green icon + label
- Inactive: gray-400

---

## Micro-Interactions & Animations

- **Owe-O-Meter:** Animates ring fill when income is added (framer-motion spring)
- **Income entry submission:** Card total animates/pulses after new income added
- **Page transitions:** Slide-in from right (framer-motion, `AnimatePresence`)
- **Number updates:** Count-up animation when totals change (300ms, ease-out)
- **Button states:** Hover scale 1.02, active scale 0.97 (CSS transitions, no JS)
- **Toast notifications:** Slide in from top-right, auto-dismiss 3s
- **Quarterly reminder banner:** Gentle amber pulse animation on deadline within 14 days

---

## Responsive Design

- **Mobile-first** — designed at 375px width, then scaled up
- **Tablet (768px):** Sidebar navigation replaces bottom nav; two-column income/expense layout
- **Desktop (1280px):** 3-column dashboard layout (nav sidebar + main + details panel)
- Bottom nav visible only on mobile; sidebar on md+ screens

---

## Dark Mode

**Dark mode palette (future v1.5 feature — design defined now, implemented later):**
- Background: `#0F1C17` (very dark forest green — intentional, not pure black)
- Card surfaces: `#1A2E25`
- Primary text: `#F0F0F0`
- Sage green (same): `#3D9A73` — works well on dark backgrounds
- Amber (same): `#E07B39`

---

## Tailwind Config Extensions

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      sage: {
        DEFAULT: '#3D9A73',
        light: '#A8D5BC',
        dark: '#1E5C41',
      },
      amber: {
        gig: '#E07B39',
        light: '#FAD5B5',
      },
      income: '#27AE60',
      expense: '#E74C3C',
      taxwarn: '#F39C12',
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Courier New', 'monospace'],
    },
    borderRadius: {
      xl: '12px',
      '2xl': '16px',
    },
    boxShadow: {
      card: '0 2px 8px rgba(0,0,0,0.08)',
      'card-hover': '0 4px 16px rgba(0,0,0,0.12)',
    },
  },
}
```
