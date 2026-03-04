# Design Direction: CashPulse

## Overall Aesthetic
**"Calm Finance"** — A serene, confidence-inspiring design that makes money management feel calm and in-control rather than stressful. Think: the visual clarity of Linear meets the warm approachability of Notion. Clean lines, generous whitespace, subtle depth through shadows.

**Inspiration references:**
- **Copilot Money** — Clean dashboard layout, smooth animations, premium feel
- **Linear** — Sidebar navigation, subtle gradients, crisp typography
- **Arc Browser** — Playful but professional color usage, rounded corners

---

## Color Palette

### Light Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#2563EB` | Primary actions, links, active states (blue — trust, calm, finance) |
| `primary-hover` | `#1D4ED8` | Button hover states |
| `primary-light` | `#EFF6FF` | Light primary backgrounds, badges |
| `success` | `#10B981` | Income, under budget, positive changes |
| `success-light` | `#ECFDF5` | Success backgrounds |
| `warning` | `#F59E0B` | Budget 60-85%, caution states |
| `warning-light` | `#FFFBEB` | Warning backgrounds |
| `danger` | `#EF4444` | Over budget, expenses, negative changes |
| `danger-light` | `#FEF2F2` | Danger backgrounds |
| `surface` | `#FFFFFF` | Cards, panels |
| `surface-elevated` | `#F8FAFC` | Page background, elevated surfaces |
| `border` | `#E2E8F0` | Borders, dividers |
| `text-primary` | `#0F172A` | Headings, primary text |
| `text-secondary` | `#64748B` | Secondary text, labels |
| `text-muted` | `#94A3B8` | Placeholders, disabled text |

### Dark Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#60A5FA` | Primary — softer blue for dark bg |
| `primary-light` | `#1E293B` | Primary background in dark mode |
| `surface` | `#1E293B` | Cards, panels |
| `surface-elevated` | `#0F172A` | Page background |
| `border` | `#334155` | Borders |
| `text-primary` | `#F1F5F9` | Headings |
| `text-secondary` | `#94A3B8` | Secondary text |
| `text-muted` | `#64748B` | Muted text |

### Thermometer Colors (Category Budget Progress)
| Range | Color | Meaning |
|-------|-------|---------|
| 0-60% | `#10B981` (success) | On track |
| 60-85% | `#F59E0B` (warning) | Getting close |
| 85-100% | `#EF4444` (danger) | Almost over |
| 100%+ | `#EF4444` pulsing | Over budget |

---

## Typography

### Font Pairing
- **Headings:** `DM Sans` (Google Fonts) — Modern geometric sans with personality. Friendly but professional.
- **Body:** `Inter` — Clean, highly readable at all sizes. The default for modern web apps.
- **Numbers/Money:** `JetBrains Mono` — Monospace for financial figures. Tabular numerals for alignment.

### Type Hierarchy
| Element | Font | Weight | Size |
|---------|------|--------|------|
| Page title | DM Sans | Bold (700) | 28-32px |
| Section heading | DM Sans | Semibold (600) | 20-24px |
| Card heading | Inter | Semibold (600) | 16-18px |
| Body text | Inter | Regular (400) | 14-16px |
| Amount/money | JetBrains Mono | Medium (500) | 14-32px (context-dependent) |
| Caption/label | Inter | Medium (500) | 12-13px |
| Badge/tag | Inter | Medium (500) | 11-12px |

---

## Icon Style
- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline (strokeWidth 1.5), consistent across all icons
- **Category icons:** Use filled variants for category identification in budget cards
- **Size:** 16px for inline, 20px for navigation, 24px for feature cards, 32px for onboarding
- **NO emojis** anywhere in the app

---

## Visual Elements

### Logo Concept
- Wordmark: "CashPulse" in DM Sans Bold
- Icon: A stylized pulse/heartbeat line that forms a dollar sign ($) — represents the "pulse" of your spending
- Color: Primary blue (#2563EB)
- Variants: Full (icon + wordmark), icon-only (for nav, favicon)

### Custom SVG Illustrations
- **Empty transaction list:** Open wallet with a gentle breeze — "No transactions yet. Add your first one!"
- **Onboarding welcome:** Person looking at a rising bar chart with a smile
- **Budget thermometer hero:** Animated thermometer filling up with gradient color
- **404 page:** Broken piggy bank or empty wallet with "Oops" text
- **Data export success:** Document with checkmark flying out

### Loading States
- Shimmer skeleton loaders for dashboard cards
- Animated thermometer fill on first load
- Subtle fade-in for transaction list items

### Micro-Interactions
- **Adding transaction:** Amount field has a subtle "drop" animation as the number appears on the thermometer
- **Budget thermometer:** Smooth animated fill from 0 to current value on page load
- **Over budget:** Subtle pulse animation on the thermometer (red glow)
- **Category selection:** Gentle scale bounce on tap
- **Delete transaction:** Swipe left with red backdrop and trash icon
- **Income entry:** Green flash on the income total
- **Save confirmation:** Brief green checkmark toast

---

## Layout Patterns

### Mobile (Primary — designed first)
- **Bottom tab navigation:** 5 tabs — Dashboard, Transactions, Add (+), Insights, Settings
- **The "+" tab is prominent:** Larger, circular, primary blue — the most important action
- **Full-width cards** with rounded corners (12-16px radius)
- **Pull-to-add:** Natural gesture to open add transaction sheet
- **Bottom sheet modals** for add/edit transaction (not full page)

### Desktop
- **Left sidebar navigation** (collapsible)
- **Main content area** with max-width container (1200px)
- **Dashboard uses CSS grid** — 2-column layout for thermometers + charts side by side
- **Transaction add** as a side panel or modal, not full page

### Spacing
- Use Tailwind spacing scale consistently
- Card padding: `p-4` (16px) on mobile, `p-6` (24px) on desktop
- Section gaps: `gap-6` (24px)
- Element gaps within cards: `gap-3` (12px)

---

## Accessibility

- All interactive elements have visible focus rings
- Color is never the only indicator — icons and text accompany color status
- ARIA labels on all icon-only buttons
- Keyboard navigable (tab order, enter to select)
- Screen reader friendly with semantic HTML
- `prefers-reduced-motion` respected — disable all animations for motion-sensitive users
- Minimum 4.5:1 contrast ratio on all text
