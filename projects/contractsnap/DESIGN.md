# Design Direction: ContractSnap

> Visual identity for the dead-simple contract builder

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Brand Personality

ContractSnap should feel **authoritative yet approachable** — like a friend who happens to be a lawyer. The name "Snap" signals speed and ease. The design should communicate trust and professionalism (this is a legal document) while remaining accessible and unintimidating (no legal jargon vibes).

**Keywords:** Professional, trustworthy, clean, fast, approachable, confident
**Anti-keywords:** Stuffy, corporate, legalistic, intimidating, cluttered, playful/childish

**Design inspiration references:**
- **Stripe** — Professional, clean, beautiful gradients, trustworthy feel
- **Linear** — Precise, minimal chrome, excellent dark surfaces
- **Clerk** — Auth-focused tool with clean, professional design
- **Notion** — Content-first, minimal interface, calm but authoritative

---

## Color Palette

### Primary Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Primary** | Deep Teal | `#0D9488` | Primary buttons, active states, key CTAs, accent highlights |
| **Primary Light** | Teal | `#14B8A6` | Hover states, secondary highlights |
| **Primary Dark** | Dark Teal | `#0F766E` | Active/pressed states |

### Accent Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Accent** | Warm Amber | `#F59E0B` | Pro upgrade CTAs, premium badges, featured elements |
| **Accent Dark** | Deep Amber | `#D97706` | Accent hover states |

### Neutrals

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Background** | Cool White | `#F8FAFC` | Page background |
| **Surface** | White | `#FFFFFF` | Cards, panels, modals |
| **Surface Hover** | Lightest Gray | `#F1F5F9` | Card hover, table row hover |
| **Border** | Soft Gray | `#E2E8F0` | Dividers, card borders, input borders |
| **Text Primary** | Near Black | `#0F172A` | Headings, body text |
| **Text Secondary** | Cool Gray | `#64748B` | Labels, descriptions, placeholders |
| **Text Tertiary** | Light Gray | `#94A3B8` | Disabled text, captions |

### Status Colors

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Signed / Success** | Emerald | `#10B981` | Signed badge, success messages, checkmarks |
| **Sent / Info** | Blue | `#3B82F6` | Sent badge, informational messages |
| **Draft** | Slate | `#94A3B8` | Draft badge |
| **Expired / Warning** | Amber | `#F59E0B` | Expired badge, warning messages |
| **Error / Void** | Rose | `#F43F5E` | Error states, void badge, destructive actions |
| **Viewed** | Violet | `#8B5CF6` | Viewed badge (client opened but hasn't signed) |

---

## Typography

### Font Pairing

| Role | Font | Weight(s) | Source |
|------|------|-----------|--------|
| **Headings** | **DM Sans** | 600 (SemiBold), 700 (Bold) | `@fontsource/dm-sans` |
| **Body** | **DM Sans** | 400 (Regular), 500 (Medium) | `@fontsource/dm-sans` |
| **Contract Content** | **Source Serif 4** | 400 (Regular), 600 (SemiBold) | `@fontsource/source-serif-4` |
| **Monospace** (dates, IDs) | **JetBrains Mono** | 400, 500 | `@fontsource/jetbrains-mono` |

**Rationale:** DM Sans is geometric, modern, and highly readable — conveys confidence without being cold. Source Serif 4 adds gravitas to the actual contract content (legal documents traditionally use serif fonts). JetBrains Mono for contract IDs and dates adds precision.

### Type Scale

| Element | Size | Weight | Line Height | Font |
|---------|------|--------|-------------|------|
| Page Title | 30px (1.875rem) | 700 | 1.2 | DM Sans |
| Section Header | 20px (1.25rem) | 600 | 1.3 | DM Sans |
| Body | 16px (1rem) | 400 | 1.6 | DM Sans |
| Body Small | 14px (0.875rem) | 400 | 1.5 | DM Sans |
| Caption | 12px (0.75rem) | 500 | 1.4 | DM Sans |
| Contract Body | 15px (0.9375rem) | 400 | 1.8 | Source Serif 4 |
| Contract Heading | 18px (1.125rem) | 600 | 1.3 | Source Serif 4 |

---

## Spacing & Layout

### Spacing Scale (Tailwind)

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
| Logo/Avatar | `rounded-lg` (8px) |

### Shadows

| Depth | Tailwind Class | Usage |
|-------|---------------|-------|
| Low | `shadow-sm` | Cards at rest, inputs on focus |
| Medium | `shadow-md` | Dropdowns, card hover state |
| High | `shadow-lg` | Modals, floating elements |
| XL | `shadow-xl` | Contract preview panel |

---

## Iconography

### Library: Lucide React (`lucide-react`)

All icons use **outline style** for consistency. Size: 20px (default) for inline, 24px for navigation, 16px for badges/small contexts.

### Key Icons Mapped

| Concept | Icon Name |
|---------|-----------|
| Dashboard | `layout-dashboard` |
| Contracts | `file-signature` |
| New Contract | `plus-circle` |
| Clients | `users` |
| Settings | `settings` |
| Search | `search` |
| Send | `send` |
| Download PDF | `download` |
| Edit | `pencil` |
| Delete | `trash-2` |
| Duplicate | `copy` |
| Signed | `check-circle-2` |
| Pending | `clock` |
| Expired | `alert-circle` |
| Viewed | `eye` |
| Draft | `file-edit` |
| Close | `x` |
| Menu (mobile) | `menu` |
| Arrow right | `chevron-right` |
| Logo upload | `image-plus` |
| Profile | `user` |
| Logout | `log-out` |
| Lock (Pro) | `lock` |
| Shield (Security) | `shield-check` |
| Signature | `pen-tool` |
| Calendar | `calendar` |
| Link | `link` |
| Mail | `mail` |

---

## Logo Concept

### ContractSnap Wordmark

A clean text-based logo using DM Sans Bold. "Contract" in near-black, "Snap" in teal. A small abstract pen/checkmark icon to the left.

```
[icon] Contract[Snap]
                ↑ teal #0D9488
```

The icon: a stylized pen stroke forming a checkmark — representing both signing and completion. Simple enough to work at 16px (favicon) and 48px (navbar).

---

## Component Design Patterns

### Buttons

| Type | Style | Usage |
|------|-------|-------|
| Primary | Solid teal bg, white text, `rounded-lg`, `shadow-sm` | Main CTAs (Create Contract, Send, Sign) |
| Secondary | White bg, teal border, teal text | Secondary actions (Download PDF, Duplicate) |
| Ghost | No bg/border, teal text | Tertiary actions (Cancel, Back) |
| Danger | Rose bg, white text | Destructive actions (Void Contract, Delete) |
| Upgrade | Amber bg, white text | Pro upgrade CTAs |

### Status Badges

Pill-shaped (`rounded-full`) with light background and darker text:
- **Draft:** `bg-slate-100 text-slate-600`
- **Sent:** `bg-blue-50 text-blue-700`
- **Viewed:** `bg-violet-50 text-violet-700`
- **Signed:** `bg-emerald-50 text-emerald-700`
- **Expired:** `bg-amber-50 text-amber-700`
- **Void:** `bg-rose-50 text-rose-700`

### Cards

White background, subtle border (`border border-slate-200`), `rounded-xl`, `shadow-sm`. On hover: `shadow-md` with `border-teal-200` transition.

### Form Inputs

`rounded-lg`, `border-slate-300`, focus ring in teal (`focus:ring-2 focus:ring-teal-500 focus:border-teal-500`). Labels above inputs, 8px gap. Error state: `border-rose-500` with rose error text below.

---

## Empty States & Illustrations

Custom SVG illustrations for key empty states. Style: clean line art in teal + slate tones, professional but friendly.

| Screen | Empty State |
|--------|-------------|
| Dashboard (new user) | Illustration: pen signing a document with a spark/checkmark. Text: "Create your first contract in 60 seconds." CTA: "New Contract" |
| Contracts list (empty) | Illustration: folder with a document peeking out. Text: "No contracts yet. Your contracts will appear here." CTA: "Create Contract" |
| Clients list (empty) | Illustration: address book with plus icon. Text: "Add your first client to get started." CTA: "Add Client" |
| Contract signed | Illustration: two hands shaking over a document. Text: "Contract signed! A copy has been sent to both parties." |
| Error page (404) | Illustration: magnifying glass over a torn document. Text: "Page not found." CTA: "Go to Dashboard" |
| Expired contract (public) | Illustration: hourglass with document. Text: "This contract has expired." |

---

## Animation & Micro-Interactions

| Interaction | Animation | Library |
|-------------|-----------|---------|
| Page transitions | Fade in (opacity 0→1), slide up (translateY 8px→0) | `framer-motion` |
| Button hover | Scale 1.02, shadow increase | CSS transition |
| Card hover | Shadow elevation + border color teal | CSS transition |
| Status badge change | Pulse once on status update | CSS animation |
| Toast notifications | Slide in from top-right, auto-dismiss 4s | Custom + CSS |
| Modal open/close | Backdrop fade, modal scale 0.95→1 | `framer-motion` |
| Loading states | Skeleton shimmer (light gray pulse) | CSS animation |
| Signature canvas | Smooth ink trail, slight pen pressure simulation | Canvas API |
| Contract preview | Smooth scroll, paper-like appearance | CSS |
| Template card hover | Slight lift + teal accent border | CSS transition |
| Signing success | Checkmark draw animation + confetti | CSS + `framer-motion` |

---

## Contract Document Design

The contract PDF and live preview are the most important visual elements — this is what clients see and sign.

### Template: "Professional" (Default)

```
┌──────────────────────────────────────────────────┐
│                                                  │
│  [LOGO]          CONTRACT AGREEMENT              │
│  Business Name   Contract #CS-001                │
│                  Date: Feb 17, 2026              │
│                                                  │
│──────────────────────────────────────────────────│
│                                                  │
│  PARTIES                                         │
│                                                  │
│  This agreement is entered into between:         │
│                                                  │
│  Provider: Marcus Johnson Plumbing               │
│  123 Main St, Tampa, FL 33601                    │
│  marcus@example.com                              │
│                                                  │
│  Client: Sarah Thompson                          │
│  456 Oak Ave, Tampa, FL 33602                    │
│  sarah@example.com                               │
│                                                  │
│──────────────────────────────────────────────────│
│                                                  │
│  SCOPE OF WORK                                   │
│                                                  │
│  Bathroom renovation: replace pipes, install     │
│  new fixtures, plumbing inspection.              │
│                                                  │
│  DELIVERABLES                                    │
│  • New copper piping for main bathroom           │
│  • Installation of 2 fixtures                    │
│  • Final plumbing inspection certificate         │
│                                                  │
│──────────────────────────────────────────────────│
│                                                  │
│  PAYMENT TERMS                                   │
│                                                  │
│  Total: $3,200.00                                │
│  50% upfront ($1,600) due upon signing           │
│  50% upon completion ($1,600)                    │
│                                                  │
│──────────────────────────────────────────────────│
│                                                  │
│  TERMS & CONDITIONS                              │
│  [Pre-written terms appropriate to template]     │
│                                                  │
│──────────────────────────────────────────────────│
│                                                  │
│  SIGNATURES                                      │
│                                                  │
│  Provider:          Client:                      │
│  [Signature]        [Signature]                  │
│  Marcus Johnson     Sarah Thompson               │
│  Feb 17, 2026       Feb 18, 2026                 │
│                                                  │
│──────── Made with ContractSnap ──────────────────│
└──────────────────────────────────────────────────┘
```

**Design details:**
- Source Serif 4 font for contract body — adds gravitas
- Clean horizontal rules separating sections
- Amounts right-aligned where applicable
- Signature areas with clear date/name below
- Subtle ContractSnap badge at bottom (removable in Pro)
- Light teal accent on section headers

---

## Responsive Design Strategy

### Breakpoints

| Breakpoint | Size | Layout |
|-----------|------|--------|
| Mobile | < 640px | Single column, bottom tab nav, stacked forms |
| Tablet | 640-1024px | Two-column where useful, side nav collapsed |
| Desktop | > 1024px | Full layout, side nav visible, live preview panel |

### Mobile-Specific Adaptations

- **Navigation:** Bottom tab bar (Dashboard, Contracts, +New, Clients, Settings)
- **Contract builder:** Full-width stacked form, "Preview" button (no side panel)
- **Signature canvas:** Full-width, optimized for finger/thumb drawing
- **Dashboard:** Summary cards stack vertically
- **Contract list:** Simplified rows (client name, status badge, date)
- **Touch targets:** Minimum 44x44px for all interactive elements
