# Design Direction: InvoiceZen

> Visual identity for the dead-simple invoice generator

**Date:** 2026-02-18
**Phase:** 4 — Design & Feature Planning

---

## Brand Personality

InvoiceZen should feel **calm, confident, and professional** — like a well-organized desk with nothing on it except what you need right now. The name "Zen" signals simplicity and peace of mind. The design should make invoicing feel like a 30-second task, not a chore.

**Keywords:** Clean, minimal, trustworthy, modern, approachable, focused
**Anti-keywords:** Busy, corporate, playful/childish, techy, cluttered, overwhelming

**Design inspiration references:**
- **Linear** — clean interface, subtle shadows, excellent typography hierarchy
- **Mercury** (banking app) — professional without being stuffy, great use of whitespace
- **Notion** — minimal chrome, content-first, calm color palette
- **Stripe Docs** — clean, readable, professional gradient accents

---

## Color Palette

### Primary Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Primary** | Deep Indigo | `#4338CA` | Primary buttons, active states, key links, accent highlights |
| **Primary Light** | Soft Indigo | `#6366F1` | Hover states, secondary elements |
| **Primary Dark** | Dark Indigo | `#3730A3` | Active/pressed states |

### Neutrals

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Background** | Off-White | `#FAFBFC` | Page background |
| **Surface** | White | `#FFFFFF` | Cards, panels, modals |
| **Border** | Soft Gray | `#E5E7EB` | Dividers, card borders |
| **Text Primary** | Charcoal | `#111827` | Headings, body text |
| **Text Secondary** | Slate Gray | `#6B7280` | Labels, descriptions, placeholders |
| **Text Tertiary** | Light Gray | `#9CA3AF` | Disabled text, captions |

### Status Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Success / Paid** | Emerald | `#059669` | Paid badge, success messages |
| **Warning / Overdue** | Amber | `#D97706` | Overdue badge, warning messages |
| **Danger / Error** | Rose | `#E11D48` | Error states, destructive actions |
| **Info / Sent** | Sky Blue | `#0284C7` | Sent badge, informational messages |
| **Draft** | Neutral Gray | `#9CA3AF` | Draft badge |

### Dark Mode (if implemented)

| Role | Color | Hex |
|------|-------|-----|
| Background | Deep Navy | `#0F172A` |
| Surface | Dark Slate | `#1E293B` |
| Border | Slate Border | `#334155` |
| Text Primary | White | `#F8FAFC` |
| Text Secondary | Slate Light | `#94A3B8` |

---

## Typography

### Font Pairing

| Role | Font | Weight(s) | Source |
|------|------|-----------|--------|
| **Headings** | **Inter** | 600 (SemiBold), 700 (Bold) | `@fontsource/inter` |
| **Body** | **Inter** | 400 (Regular), 500 (Medium) | `@fontsource/inter` |
| **Invoice Template** | **Inter** for text, **JetBrains Mono** for numbers/amounts | 400, 600 | `@fontsource/jetbrains-mono` |

**Rationale:** Inter is highly readable at all sizes, has excellent number rendering (tabular figures), and feels modern without being trendy. Using a single font family keeps the design cohesive. JetBrains Mono for invoice amounts adds a precision feel — numbers should feel exact and trustworthy.

### Type Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| Page Title | 30px (1.875rem) | 700 | 1.2 | Dashboard title, page headings |
| Section Header | 20px (1.25rem) | 600 | 1.3 | Card titles, section labels |
| Body | 16px (1rem) | 400 | 1.5 | Default text, descriptions |
| Body Small | 14px (0.875rem) | 400 | 1.5 | Table cells, secondary info |
| Caption | 12px (0.75rem) | 500 | 1.4 | Labels, badges, timestamps |
| Invoice Amount | 24px (1.5rem) | 600 | 1.2 | Invoice total, dashboard stats (JetBrains Mono) |

---

## Spacing & Layout

### Spacing Scale (Tailwind)

Use Tailwind's default spacing scale consistently:
- `space-1` (4px) — tight spacing between related elements
- `space-2` (8px) — spacing between label and input
- `space-3` (12px) — internal padding of small elements
- `space-4` (16px) — standard internal padding, gaps between list items
- `space-6` (24px) — section spacing, card padding
- `space-8` (32px) — between major sections
- `space-12` (48px) — page-level spacing

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons | `rounded-lg` (8px) |
| Cards | `rounded-xl` (12px) |
| Inputs | `rounded-lg` (8px) |
| Badges | `rounded-full` (pill) |
| Modals | `rounded-2xl` (16px) |
| Avatars/Logos | `rounded-lg` (8px) |

### Shadows

| Depth | Tailwind Class | Usage |
|-------|---------------|-------|
| Low | `shadow-sm` | Cards, inputs on focus |
| Medium | `shadow-md` | Dropdowns, hovering cards |
| High | `shadow-lg` | Modals, floating elements |

---

## Iconography

### Library: Lucide React (`lucide-react`)

All icons use **outline style** for consistency. Size: 20px (default) for inline, 24px for navigation, 16px for badges/small contexts.

### Key Icons Mapped

| Concept | Icon Name |
|---------|-----------|
| Dashboard | `layout-dashboard` |
| Invoices | `file-text` |
| New Invoice | `plus-circle` |
| Clients | `users` |
| Settings | `settings` |
| Search | `search` |
| Calendar | `calendar` |
| Dollar/Amount | `dollar-sign` |
| Download PDF | `download` |
| Send Email | `send` |
| Edit | `pencil` |
| Delete/Void | `trash-2` |
| Duplicate | `copy` |
| Check/Paid | `check-circle` |
| Warning/Overdue | `alert-triangle` |
| Close | `x` |
| Menu (mobile) | `menu` |
| Arrow right | `chevron-right` |
| Logo upload | `image-plus` |
| Profile | `user` |
| Logout | `log-out` |

---

## Logo Concept

### InvoiceZen Wordmark

A clean text-based logo using Inter Bold weight. The "Zen" portion uses the primary indigo color, while "Invoice" is charcoal.

```
Invoice[Zen]
         ↑ indigo #4338CA

Optional: A small invoice/paper icon to the left,
using a single stroke style matching Lucide icons.
```

The logo should work at small sizes (navbar) and large (landing page hero). SVG component for crisp rendering at all sizes.

---

## Component Design Patterns

### Buttons

| Type | Style | Usage |
|------|-------|-------|
| Primary | Solid indigo bg, white text, `rounded-lg`, `shadow-sm` | Main CTAs (Create Invoice, Send, Save) |
| Secondary | White bg, indigo border, indigo text | Secondary actions (Download PDF, Duplicate) |
| Ghost | No bg/border, indigo text | Tertiary actions (Cancel, Back) |
| Danger | Rose bg, white text | Destructive actions (Void Invoice, Delete Account) |

### Status Badges

Pill-shaped (`rounded-full`) with light background and darker text:
- **Draft:** `bg-gray-100 text-gray-600`
- **Sent:** `bg-sky-50 text-sky-700`
- **Paid:** `bg-emerald-50 text-emerald-700`
- **Overdue:** `bg-amber-50 text-amber-700`

### Cards

White background, subtle border (`border border-gray-200`), `rounded-xl`, `shadow-sm`. On hover: `shadow-md` transition.

### Form Inputs

`rounded-lg`, `border-gray-300`, focus ring in indigo (`focus:ring-2 focus:ring-indigo-500`). Labels above inputs, 8px gap.

---

## Empty States & Illustrations

Custom SVG illustrations for key empty states. Style: simple line art in indigo + gray tones, minimal detail, friendly.

| Screen | Empty State |
|--------|-------------|
| Dashboard (new user) | Illustration: blank invoice floating with sparkle. Text: "Create your first invoice in 60 seconds." CTA: "New Invoice" |
| Invoices list (empty) | Illustration: empty folder. Text: "No invoices yet. Your invoices will appear here." CTA: "Create Invoice" |
| Clients list (empty) | Illustration: address book with plus icon. Text: "Add your first client to get started." CTA: "Add Client" |
| No overdue invoices | Illustration: check mark in circle. Text: "All caught up! No overdue invoices." |
| Error page (404) | Illustration: magnifying glass over blank page. Text: "Page not found." CTA: "Go to Dashboard" |

---

## Animation & Micro-Interactions

| Interaction | Animation | Library |
|-------------|-----------|---------|
| Page transitions | Fade in (opacity 0→1), slide up (translateY 8px→0) | `framer-motion` |
| Button hover | Scale 1.02, shadow increase | CSS transition |
| Card hover | Shadow elevation increase, subtle border color change | CSS transition |
| Status badge change | Pulse once on status update | CSS animation |
| Toast notifications | Slide in from top-right, auto-dismiss after 4s | Custom + CSS transition |
| Modal open/close | Backdrop fade, modal scale 0.95→1 | `framer-motion` |
| Loading states | Skeleton shimmer (light gray pulse) | CSS animation |
| Invoice preview | Smooth scroll into view | CSS scroll-behavior |

---

## Invoice Template Design

The invoice PDF/preview is the most important visual element — this is what clients see.

### Template: "Clean" (Default)

```
┌─────────────────────────────────────────┐
│  [LOGO]                      INVOICE    │
│  Business Name               #INV-001   │
│  business@email.com          Jan 15 2026 │
│  123 Business St             Due: Feb 14 │
│                                         │
│─────────────────────────────────────────│
│  Bill To:                               │
│  Client Name                            │
│  client@email.com                       │
│  456 Client Ave                         │
│                                         │
│─────────────────────────────────────────│
│  DESCRIPTION         QTY   RATE   TOTAL │
│  Web design           1   $2,000  $2,000│
│  Logo package         1     $500    $500│
│  Revisions            3     $100    $300│
│─────────────────────────────────────────│
│                        Subtotal  $2,800 │
│                        Tax (8%)    $224 │
│                        ─────────────────│
│                        TOTAL     $3,024 │
│                                         │
│  Payment Instructions:                  │
│  Pay via Zelle to: business@email.com   │
│  Or Venmo: @businessname                │
│                                         │
│  ──────── Created with InvoiceZen ──────│
└─────────────────────────────────────────┘
```

**Design details:**
- Business logo top-left, "INVOICE" label top-right
- Clean horizontal rules separating sections
- Amounts right-aligned, using JetBrains Mono for precise number rendering
- Total amount visually prominent (larger, bold)
- Subtle InvoiceZen badge at bottom (removable in Pro)

### Additional Templates (Post-MVP)

- **"Modern"** — Sidebar accent band in indigo, more visual separation
- **"Minimal"** — Extreme simplicity, no horizontal rules, just spacing

---

## Responsive Design Strategy

### Breakpoints

| Breakpoint | Size | Layout |
|-----------|------|--------|
| Mobile | < 640px (`sm`) | Single column, bottom tab nav, stacked forms |
| Tablet | 640-1024px (`md`) | Two-column where useful, side nav collapsed |
| Desktop | > 1024px (`lg`) | Full layout, side nav visible, invoice preview panel |

### Mobile-Specific Adaptations

- **Navigation:** Bottom tab bar (Dashboard, Invoices, +New, Clients, Settings)
- **Invoice creation:** Full-width stacked form, "Preview" button (no side panel)
- **Dashboard:** Summary cards stack vertically, chart goes full-width
- **Invoice list:** Simplified rows (client name, amount, status badge)
- **Touch targets:** Minimum 44x44px for all interactive elements
