# Design Direction: PetSitter Pro

> Phase 4 — Visual Identity

---

## Product Personality

PetSitter Pro should feel **warm, reliable, and quietly professional.** The target user (solo pet sitter) is:
- Outdoors-oriented, loves animals
- Wants to project professionalism without feeling corporate
- Appreciates warmth and approachability over sterile business software aesthetics

Think: the warmth of a vet clinic with a great reputation, the clarity of a well-designed small business. Friendly enough to feel personal, structured enough to feel serious.

**NOT:** the cold, enterprise-heavy feel of QuickBooks or Precise Petcare.

---

## Color Palette

### Primary: Warm Teal
- **Teal (primary):** `#2D8C7C` — Calm, trustworthy, nature-adjacent. Used for primary actions, active nav, key highlights.
- **Teal Light:** `#9FD3CA` — Hover states, selected states, soft badges
- **Teal Dark:** `#1A5C52` — Dark mode accent, heavy UI elements

### Accent: Warm Amber
- **Amber:** `#E8924A` — Used for pending/attention states (unpaid invoices, pending bookings)
- **Amber Light:** `#F9DFC4` — Background for warning banners

### Neutrals
- **Warm Gray 900:** `#1C1A18` — Primary text (slightly warm, not pure black)
- **Warm Gray 600:** `#6B6560` — Secondary text
- **Warm Gray 300:** `#C4BDB8` — Dividers, placeholders
- **Warm Gray 100:** `#F7F4F2` — Page background (warm white, not stark white)
- **White:** `#FFFFFF` — Card surfaces

### Status
- **Success green:** `#27AE60` — Paid, completed visit
- **Pending amber:** `#E8924A` — Upcoming, not yet started
- **Info blue:** `#3498DB` — Notes, informational

---

## Typography

### Heading: DM Sans (600, 700)
- Friendly geometric sans — professional but approachable
- `@fontsource/dm-sans`

### Body: DM Sans (400, 500)
- Unified typeface — cleaner than mixing fonts for this scale

### Monospace: JetBrains Mono (for currency amounts only)
- `@fontsource/jetbrains-mono`

---

## Aesthetic

**Warm dashboard** — clean cards with subtle warm-white backgrounds, teal primary actions, amber attention states. More "trusted local business" than "Silicon Valley startup."

References:
1. **Notion** — clean, highly usable, great information density
2. **Calendly** — well-designed scheduling UX, mobile-friendly
3. **Wave accounting** — small business feel without enterprise clunkiness

---

## Logo

**Mark:** A paw print subtly integrated into a calendar/check mark shape — suggests "pet" + "schedule" in one icon.
**Wordmark:** "PetSitter Pro" in DM Sans 700. "PetSitter" gray-900, "Pro" in teal.
**SVG React component** — scalable.

---

## Icons: Lucide React

- Calendar: `Calendar`, `CalendarCheck`
- Clients: `Users`, `User`
- Pets: `PawPrint` (if available), else `Heart`
- Invoices: `Receipt`, `DollarSign`
- Reports: `Camera`, `FileImage`
- Settings: `Settings`, `Bell`
- Booking: `Clock`, `MapPin`, `Navigation`

**No emoji icons.**

---

## Illustrations (Custom SVG)

1. **Logo** — Paw + calendar mark + wordmark
2. **EmptyCalendar** — Friendly dog sitting next to an empty calendar
3. **EmptyClients** — Dog looking up expectantly
4. **EmptyInvoices** — Simple wallet/receipt illustration
5. **VisitReportCard** — Preview of a beautiful report card design
6. **NotFound** — Lost dog with a confused expression (friendly 404)
7. **SuccessPayment** — Paw print on a received check/card

---

## Tailwind Extensions

```js
colors: {
  teal: {
    DEFAULT: '#2D8C7C',
    light: '#9FD3CA',
    dark: '#1A5C52',
  },
  amber: {
    pro: '#E8924A',
    light: '#F9DFC4',
  },
},
fontFamily: {
  sans: ['DM Sans', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
},
```
