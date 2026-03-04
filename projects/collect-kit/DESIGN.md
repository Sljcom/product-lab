# Design Direction: CollectKit

## Visual Identity

### Brand Personality
CollectKit should feel like **a premium collector's display case** — dark, sophisticated, with warm accent lighting. Think high-end sneaker store meets rare bookshelf. Not nerdy or gamified. Not clinical or corporate. **Passionate and beautiful.**

### Design Inspiration References
- **The RealReal** (luxury resale) — dark, elegant, high-contrast product photography
- **GOAT** (sneakers marketplace) — clean grid, excellent product photo presentation
- **Letterboxd** (film tracking) — community profiles with beautiful artifact display
- **Discogs** (what we're replacing) — functional but visually dated; we're the modern version

### Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Background | **Collector Black** | `#0D0F12` | Page background, dark surfaces |
| Surface | **Carbon** | `#161A20` | Cards, panels, modals |
| Surface Elevated | **Slate** | `#1E242D` | Hover states, elevated elements |
| Border | **Steel** | `#2A3140` | Subtle dividers, card borders |
| Primary | **Amber Glow** | `#F5A623` | CTAs, highlights, "For Trade" badges |
| Secondary | **Pale Gold** | `#F0C070` | Secondary accents, value indicators |
| Success | **Mint** | `#34C785` | Positive gain, verified badges |
| Danger | **Rose** | `#EF4444` | Delete, negative value, errors |
| Text Primary | **Ivory** | `#F5F2EC` | Primary text |
| Text Secondary | **Ash** | `#8B929E` | Captions, metadata |
| Text Muted | **Graphite** | `#4F5762` | Placeholder text |

**Rationale:** Dark mode is mandatory for a collector app — it makes photography pop. The amber/gold accent evokes trophy cases, display lighting, and the warmth of a collector's den.

### Typography

**Heading Font:** [Sora](https://fonts.google.com/specimen/Sora)
Geometric sans-serif with character — slightly quirky but clean. Not corporate. Used for page titles, section headers, item names.

**Body Font:** [DM Sans](https://fonts.google.com/specimen/DM+Sans)
Clean, readable, modern. Used for descriptions, metadata, captions.

**Mono Font:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
For values, prices, item IDs. The precision feel of a price tag.

**@fontsource packages:**
```
@fontsource/sora
@fontsource/dm-sans
@fontsource/jetbrains-mono
```

### Type Hierarchy
- **Page title:** Sora 32px/700, Ivory
- **Section header:** Sora 20px/600, Ivory
- **Item name:** Sora 16px/500, Ivory
- **Body text:** DM Sans 15px/400, Ash
- **Caption/metadata:** DM Sans 13px/400, Graphite
- **Price/value:** JetBrains Mono 14px/600, Amber Glow

---

## Icon Style

**Library:** Lucide React (`lucide-react`)
**Style:** Consistent outline icons, `strokeWidth={1.5}` throughout
**Size system:** 16px (inline), 20px (standard), 24px (actions)

**Key icons:**
- `Layers` — collection overview
- `Package` — item/add item
- `Search` — search database
- `Users` — community/explore
- `ArrowLeftRight` — trade
- `Star` — wishlist/favorites
- `ImagePlus` — upload photo
- `DollarSign` — value/pricing
- `Download` — export
- `Crown` — Pro tier indicator

---

## Custom SVG Illustrations

### 1. CollectKit Logo
- Stylized display cabinet/shelf with 3 items visible: a card sleeve, a vinyl record, a toy figure
- Clean geometric lines in amber on dark background
- Works at 24x24 (favicon) and 200x40 (wordmark)

### 2. Hero Illustration (`/`)
- Wide-format shelf display: cards, records, comics, sneakers, toys displayed artfully
- Warm amber lighting glow from below each item
- Abstract/minimal style (not realistic photography)

### 3. Empty Collection (`/dashboard` — no items)
- Single empty glass display case with subtle reflection
- Tagline: "Your first item is waiting"

### 4. Empty Trade Feed
- Two hands reaching toward each other (trade gesture), items floating between them
- Minimal, line art style

### 5. Empty Wishlist
- Magnifying glass over silhouette items
- "What are you looking for?"

### 6. Profile Page (public view — no items visible)
- Locked display case with star above it
- "This collection is private"

### 7. 404 Page
- A single card slipping off the edge of a shelf
- "Looks like this fell off the shelf"

---

## UI Patterns

### Item Card (Grid)
```
┌──────────────────────┐
│  ┌──────────────┐    │
│  │  [PHOTO]     │    │ ← 1:1 ratio, cover fill
│  └──────────────┘    │
│  Item Name           │ ← Sora 14px, truncated
│  Category • Cond.    │ ← DM Sans 12px, Graphite
│  $142 est.           │ ← JetBrains Mono, Amber
│  [For Trade badge]   │ ← Optional amber pill
└──────────────────────┘
```

### Category Pills
```
[All] [Cards] [Vinyl] [Toys] [Comics] [Sneakers]
```
Active: Amber background + black text
Inactive: Steel border + Ash text

### Value Display
```
Est. Value    $2,450        ▲ $340 (16%)
```
Up: Mint color | Down: Rose color | Neutral: Ash

### Trade Item Card
```
┌────────────────────────────────────────┐
│ [PHOTO] [PHOTO] [PHOTO]                │
│ PSA 9 Patrick Mahomes 2017 Rookie      │
│ @marcus_cards • Trading Cards          │
│ Est. $340 • Asking: Trade + $100       │
│ [I'm interested]                       │
└────────────────────────────────────────┘
```

---

## Animation & Motion

**Library:** Framer Motion for page transitions + complex animations
**CSS transitions:** hover states, focus rings, simple toggles

### Interactions:
- Page transitions: fade + slight upward translate (200ms)
- Item card hover: scale(1.02), border glow (amber 20% opacity)
- Add item button: subtle pulse animation on empty state
- Value change indicator: count-up animation when stats load
- Toast notifications: slide up from bottom-right
- Loading state: skeleton cards (animated gradient shimmer, Carbon→Slate)
- Photo upload: drag-over glow effect (amber border)
- Trade badge: subtle shimmer to draw attention

### Loading Skeletons:
- Item grid: 6-column skeleton with image placeholder + text lines
- Profile header: circular avatar + name skeleton
- Stats: three pill-shaped skeleton bars

---

## Responsive Design

**Mobile-first:**
- Grid: 2 columns (mobile) → 3 (tablet) → 4-5 (desktop)
- Navigation: bottom tab bar (mobile) → left sidebar (desktop)
- Item detail: full-screen slide-in on mobile, modal on desktop

**Breakpoints:** (Tailwind defaults)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

---

## GDPR / Safety Checklist

- [x] Cookie consent banner — Amber "Accept" + outlined "Reject" — equal visibility
- [x] Privacy policy page at `/privacy`
- [x] Analytics deferred until consent given
- [x] No tracking cookies without consent
- [x] Account deletion — removes all items, profile, and data
- [x] Data export — JSON of all collection data
- [x] No children's data — 13+ age minimum enforced in signup
- [x] Input validation and sanitization via Zod
- [x] Supabase RLS — users can only read/write their own data
- [x] Rate limiting on all write endpoints
- [x] No secrets in client code — env vars only
