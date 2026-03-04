# Design Direction: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Design Philosophy

FeedVault should feel like a **calm reading sanctuary** — a well-organized personal library where the content is the star. The design must communicate three things at a glance:

1. **Trust and privacy** — muted, professional colors; no visual clutter; no dark patterns
2. **Content focus** — generous whitespace; excellent typography; the interface disappears when you are reading
3. **Simplicity** — every element earns its place; no feature bloat visible in the UI; progressive disclosure

**Design references and inspiration:**
- **Pocket (pre-shutdown):** clean reading view, simple save-and-read workflow, minimal navigation
- **Raindrop.io:** beautiful bookmark organization, card-based layouts, subtle animations
- **Linear:** calm SaaS design, muted palette, precise spacing, keyboard-first feel
- **iA Writer:** typography-first reading experience, distraction-free, content as hero

The aesthetic sits at the intersection of these: the reading focus of Pocket/iA Writer, the organizational clarity of Raindrop, and the polished SaaS feel of Linear.

---

## Color Palette

The palette centers on deep indigo (trust, depth, sophistication) with warm amber accents (energy, warmth, calls-to-action). Neutral grays keep the interface recessive so content takes priority.

### Light Mode

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| **Primary** | Indigo 600 | `#4338CA` | Primary buttons, active states, selected nav items, links |
| **Primary Hover** | Indigo 700 | `#3730A3` | Button hover states |
| **Primary Light** | Indigo 50 | `#EEF2FF` | Subtle backgrounds, selected card state, active filter chip |
| **Primary Muted** | Indigo 100 | `#E0E7FF` | Badges, tag backgrounds |
| **Accent** | Amber 500 | `#F59E0B` | Upgrade CTAs, important badges, star/favorite icons, highlights |
| **Accent Hover** | Amber 600 | `#D97706` | Accent button hover |
| **Accent Light** | Amber 50 | `#FFFBEB` | Highlight backgrounds, warning backgrounds |
| **Success** | Emerald 600 | `#059669` | Success toasts, "saved" confirmations, verified badges |
| **Danger** | Rose 600 | `#E11D48` | Delete actions, error states, danger zone |
| **Background** | White | `#FFFFFF` | Page background |
| **Surface** | Gray 50 | `#F9FAFB` | Card backgrounds, sidebar background, secondary surfaces |
| **Border** | Gray 200 | `#E5E7EB` | Card borders, dividers, input borders |
| **Text Primary** | Gray 900 | `#111827` | Headings, article body text, primary content |
| **Text Secondary** | Gray 500 | `#6B7280` | Metadata, timestamps, descriptions, secondary labels |
| **Text Muted** | Gray 400 | `#9CA3AF` | Placeholders, disabled text, tertiary information |

### Dark Mode

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| **Primary** | Indigo 400 | `#818CF8` | Primary buttons, active states, links |
| **Primary Hover** | Indigo 300 | `#A5B4FC` | Button hover states |
| **Primary Subtle** | Indigo 950 | `#1E1B4B` | Selected card background, active filter chip |
| **Accent** | Amber 400 | `#FBBF24` | Upgrade CTAs, highlights, star icons |
| **Success** | Emerald 400 | `#34D399` | Success states |
| **Danger** | Rose 400 | `#FB7185` | Delete, error states |
| **Background** | Gray 950 | `#030712` | Page background |
| **Surface** | Gray 900 | `#111827` | Card backgrounds, sidebar, elevated surfaces |
| **Surface Raised** | Gray 800 | `#1F2937` | Modals, dropdowns, popovers |
| **Border** | Gray 700 | `#374151` | Card borders, dividers |
| **Text Primary** | Gray 50 | `#F9FAFB` | Headings, body text |
| **Text Secondary** | Gray 400 | `#9CA3AF` | Metadata, timestamps |
| **Text Muted** | Gray 600 | `#4B5563` | Placeholders, disabled text |

### Tailwind Configuration

```ts
// tailwind.config.ts — theme extensions
// These will be defined as CSS variables in globals.css using @theme

// In globals.css:
@theme {
  --color-brand-50: #EEF2FF;
  --color-brand-100: #E0E7FF;
  --color-brand-200: #C7D2FE;
  --color-brand-300: #A5B4FC;
  --color-brand-400: #818CF8;
  --color-brand-500: #6366F1;
  --color-brand-600: #4338CA;
  --color-brand-700: #3730A3;
  --color-brand-800: #312E81;
  --color-brand-900: #1E1B4B;

  --color-accent-50: #FFFBEB;
  --color-accent-400: #FBBF24;
  --color-accent-500: #F59E0B;
  --color-accent-600: #D97706;

  --color-success: #059669;
  --color-danger: #E11D48;
}
```

---

## Typography

### Font Pairing

| Role | Font | Weights | Source |
|------|------|---------|--------|
| **Reading / Body (articles)** | **Source Serif 4** | 400 (regular), 600 (semibold), 700 (bold) | `next/font/google` |
| **UI / Interface** | **Inter** | 400, 500, 600, 700 | `next/font/google` |

**Rationale:**
- **Source Serif 4** is a refined, highly readable serif typeface designed for extended screen reading. It handles long-form articles beautifully at any size and pairs naturally with sans-serif UI text. It gives the reader view a "real publication" quality that distinguishes FeedVault from generic SaaS apps.
- **Inter** is the gold standard for UI typography — optimized for screens, excellent at small sizes, clean letterforms, broad language support. It keeps the interface feeling professional and crisp.

### Type Scale

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|---------------|
| Page title | Inter | 30px (text-3xl) | 700 (bold) | 1.2 | -0.02em |
| Section heading | Inter | 24px (text-2xl) | 600 (semibold) | 1.3 | -0.01em |
| Card title | Inter | 18px (text-lg) | 600 (semibold) | 1.4 | 0 |
| Body text (UI) | Inter | 15px (text-[15px]) | 400 (regular) | 1.6 | 0 |
| Small text / metadata | Inter | 13px (text-sm) | 400 (regular) | 1.5 | 0 |
| Caption / muted | Inter | 12px (text-xs) | 400 (regular) | 1.4 | 0.01em |
| Article title | Source Serif 4 | 32px (text-3xl) | 700 (bold) | 1.25 | -0.01em |
| Article body | Source Serif 4 | 18px (text-lg) | 400 (regular) | 1.8 | 0 |
| Article subheading | Source Serif 4 | 24px (text-2xl) | 600 (semibold) | 1.4 | 0 |

### Implementation

```tsx
// src/app/layout.tsx
import { Inter, Source_Serif_4 } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700"],
});

// Apply to <html>:
// className={`${inter.variable} ${sourceSerif.variable}`}
```

```css
/* globals.css */
@theme {
  --font-sans: var(--font-sans), system-ui, -apple-system, sans-serif;
  --font-serif: var(--font-serif), Georgia, "Times New Roman", serif;
}
```

---

## Iconography

### Library: Lucide React

- **Package:** `lucide-react`
- **Style:** Outline (stroke-based), 24px default, 1.5px stroke weight
- **Consistency:** All icons use the outline style throughout the entire app — never mix outline and filled variants

### Key Icon Mappings

| Action / Concept | Lucide Icon | Notes |
|-----------------|-------------|-------|
| RSS Feed | `Rss` | Feed view nav, add feed |
| Bookmark | `Bookmark` / `BookmarkCheck` | Unsaved / saved state |
| Read Later | `Clock` / `ClockCheck` | Queue / completed |
| Collections | `FolderOpen` / `Folder` | Open / closed states |
| Search | `Search` | Search nav and input |
| Settings | `Settings` | Settings nav |
| User / Account | `User` | Profile, account |
| Add / Create | `Plus` | Add feed, new collection, save bookmark |
| Delete | `Trash2` | Delete actions |
| Edit | `Pencil` | Rename, edit |
| External Link | `ExternalLink` | Open original article |
| Share | `Share2` | Share collection link |
| Check / Done | `Check` | Mark as read, confirmation |
| Close | `X` | Close modal, dismiss |
| Back / Navigation | `ArrowLeft` | Back from reader view |
| Menu | `Menu` | Mobile hamburger |
| Sun / Moon | `Sun` / `Moon` | Theme toggle |
| Shield | `Shield` / `ShieldCheck` | Privacy, security messaging |
| Download | `Download` | Data export |
| Upload | `Upload` | Import files |
| Tag | `Tag` | Tags feature |
| Highlight | `Highlighter` | Text highlighting |
| Filter | `SlidersHorizontal` | Filter controls |
| Sort | `ArrowUpDown` | Sort options |
| Star | `Star` | Favorites, premium features |
| Zap | `Zap` | Upgrade CTA, premium |
| Mail | `Mail` | Newsletter-to-feed |
| Key | `Key` | API access |
| Globe | `Globe` | Custom domains |

### Icon Usage Rules

- Size: 20px for inline/navigation, 24px for action buttons, 16px for small badges/metadata
- Color: inherit from text color (text-gray-500 for secondary, text-brand-600 for active/primary)
- Never use emojis anywhere in the app — not in the UI, not in empty states, not in feature descriptions
- Maintain consistent stroke weight — do not mix icons from other libraries

---

## Logo and Brand Mark

### Concept

The FeedVault logo combines a **vault/shield** shape with an **RSS signal wave** — representing security and content feeds merging into one protected space.

### Design Specifications

- **Logomark:** A rounded shield shape with three concentric quarter-circle arcs (RSS signal) emanating from the lower-left corner inside the shield. Clean, geometric, single-color.
- **Wordmark:** "FeedVault" set in Inter Bold, with "Feed" in regular weight and "Vault" in bold — subtle typographic distinction that reinforces the two halves of the product (content feeds + secure vault).
- **Colors:** Logomark uses brand Indigo 600 (`#4338CA`). On dark backgrounds, use white. Monochrome versions available for any context.
- **Minimum size:** 24px height for logomark alone, 32px height for logomark + wordmark lockup.
- **Clear space:** Minimum padding equal to the height of the RSS signal arcs on all sides.

### Implementation

The logo will be implemented as an inline SVG React component (`Logo.tsx`) for maximum flexibility — can accept className for sizing and color overrides. No external image files needed for the logo.

---

## Illustrations

### Style

Minimal, single-weight **line art illustrations** using the brand indigo as the primary stroke color with occasional amber accents. Think: clean, architectural, slightly playful but not cartoonish. Similar to Linear's illustration style or Notion's simple line drawings.

### Required Illustrations

| Context | Description | Priority |
|---------|-------------|----------|
| **Empty feed** | An empty inbox/newspaper with a "+" icon, encouraging the user to add feeds | Must Have |
| **Empty bookmarks** | A blank bookmark/page outline with subtle text | Must Have |
| **Empty read-later** | A clock icon with a dotted list, suggesting articles to queue | Must Have |
| **Empty collections** | A folder with a "+" icon | Must Have |
| **Empty search results** | A magnifying glass over an empty page | Must Have |
| **Onboarding welcome** | A vault door opening to reveal organized content streams | Must Have |
| **404 page** | A lost bookmark floating in space | Must Have |
| **Error page** | A broken RSS signal with a wrench | Must Have |
| **Import success** | A vault with a checkmark, content flowing in | Should Have |
| **Upgrade prompt** | A shield with a star/lock, teasing premium features | Should Have |
| **Privacy hero** | A vault shield with a lock, surrounded by content icons — used on landing page | Must Have |

All illustrations are created as inline SVG React components in `/components/illustrations/` for reusability and theme support (stroke colors change with dark mode).

---

## Layout and Spacing

### Grid and Container

- **Max width:** 1280px (max-w-7xl) for the full app layout
- **Content max width:** 680px (max-w-2xl) for the article reader view — optimal line length for reading
- **Sidebar width:** 260px (desktop), collapsible to 64px (icon-only mode)
- **Page padding:** 24px (px-6) on desktop, 16px (px-4) on mobile
- **Card padding:** 16px (p-4) standard, 20px (p-5) for larger cards

### Spacing Scale (Tailwind)

| Token | Size | Usage |
|-------|------|-------|
| `gap-1` (4px) | Tight | Icon + label inline |
| `gap-2` (8px) | Small | Related metadata items, pill gaps |
| `gap-3` (12px) | Medium | Card internal spacing, form fields |
| `gap-4` (16px) | Standard | Between cards, between sections |
| `gap-6` (24px) | Large | Page section spacing |
| `gap-8` (32px) | XL | Major section breaks |
| `gap-12` (48px) | 2XL | Between landing page sections |

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons | `rounded-lg` (8px) |
| Cards | `rounded-xl` (12px) |
| Modals | `rounded-2xl` (16px) |
| Inputs | `rounded-lg` (8px) |
| Badges / pills | `rounded-full` |
| Avatar | `rounded-full` |
| Images (in cards) | `rounded-lg` (8px) |

### Shadows

| Context | Shadow | Usage |
|---------|--------|-------|
| Cards (resting) | `shadow-none` or `border` | Cards use borders, not shadows, in the main app |
| Cards (hover) | `shadow-md` | Subtle lift on hover for interactive cards |
| Modals | `shadow-xl` | Prominent elevation for overlays |
| Dropdowns | `shadow-lg` | Medium elevation for menus |
| Fixed toolbars | `shadow-sm` | Subtle separation from content |

---

## Micro-Interactions and Animation

### Library: Framer Motion + CSS Transitions

- **Framer Motion** (`framer-motion`): page transitions, mount/unmount animations, layout animations
- **CSS Transitions**: hover effects, focus rings, color changes, simple transforms

### Animation Specifications

| Interaction | Type | Duration | Easing |
|------------|------|----------|--------|
| **Page transition** | Framer Motion `AnimatePresence` | 200ms | ease-out |
| **Card hover** | CSS `transition-shadow` | 150ms | ease |
| **Button hover** | CSS `transition-colors` | 100ms | ease |
| **Toast appear** | Framer Motion slide-up + fade | 300ms | spring (stiffness: 400, damping: 25) |
| **Toast dismiss** | Framer Motion fade-out | 200ms | ease-in |
| **Modal open** | Framer Motion scale + fade | 250ms | spring |
| **Modal close** | Framer Motion fade + scale-down | 150ms | ease-in |
| **Sidebar collapse** | CSS `transition-all` | 200ms | ease |
| **Article reader open** | Framer Motion slide-in from right | 250ms | ease-out |
| **Reading progress bar** | CSS `transition-width` | 100ms | linear |
| **Mark as read** | CSS opacity fade | 300ms | ease |
| **Save confirmation** | Bookmark icon fill animation | 300ms | spring |
| **Loading skeleton** | CSS `animate-pulse` | 2000ms | ease-in-out (loop) |
| **Import progress** | CSS `transition-width` on progress bar | 200ms | linear |
| **Focus ring** | CSS `ring-2 ring-brand-500 ring-offset-2` | Instant | N/A |

### Animation Rules

- **Never block interaction with animation.** All animations must be interruptible.
- **Respect reduced motion.** Wrap animations in `prefers-reduced-motion` media query. When reduced motion is preferred, replace animations with instant state changes.
- **Keep it subtle.** Animations should feel natural, not showy. If a user notices the animation itself rather than the state change it represents, it is too much.
- **Loading states use skeletons, not spinners.** Animated pulse skeletons matching the content layout, not circular spinners.

---

## Dark Mode

### Implementation Strategy

- **Toggle:** user-controlled via a Sun/Moon icon button in the header/sidebar
- **Persistence:** saved in localStorage as `theme: "light" | "dark" | "system"` (functional storage, no consent needed)
- **System detection:** default to `prefers-color-scheme` on first visit; user override takes precedence
- **Class strategy:** Tailwind `dark:` variant with `darkMode: "class"` — toggle `dark` class on `<html>` element
- **Transition:** smooth 200ms transition on background and text colors when toggling (CSS transition on `background-color` and `color`)

### Dark Mode Priority

Dark mode is a **Should Have** feature — important for a reading app (many users prefer reading on dark backgrounds at night) but not required for launch. It should be one of the first post-launch additions.

When implemented:
- Every component must be tested in both modes
- The article reader view is the highest-priority dark mode target (this is where users spend the most time)
- Custom SVG illustrations need `currentColor` support to adapt to both modes
- Images in articles should have slightly reduced brightness in dark mode to avoid glare

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|-----------|-------|---------------|
| **Mobile** | < 640px (default) | Single column, bottom navigation bar, full-width cards, hamburger menu for sidebar |
| **Tablet** | 640px (sm) | Two-column article grid, sidebar as slide-over panel |
| **Small Desktop** | 768px (md) | Sidebar visible, two-column article grid |
| **Desktop** | 1024px (lg) | Full sidebar + content area, three-column article grid on feed view |
| **Large Desktop** | 1280px (xl) | Max-width container centered, comfortable reading with sidebar |

### Mobile-First Principles

- Design for 320px minimum width (iPhone SE)
- Touch targets: minimum 44x44px for all interactive elements
- Bottom navigation: 5 icons (Feed, Bookmarks, Read Later, Search, Settings) — always visible on mobile
- No hover-dependent interactions on mobile — all actions accessible via tap
- Swipe gestures: left to archive, right to save (optional enhancement)
- Article reader: full-width, no sidebar, bottom action toolbar

---

## Key Screen Compositions

### Landing Page
- Navigation bar: logo + wordmark left, "Log In" and "Get Started" right
- Hero: large headline + subheadline left, mockup/illustration right (or centered on mobile)
- Three feature cards in a row (stack on mobile)
- Privacy promise: full-width section with vault/shield illustration and bold text
- Pricing: three-column cards (stack on mobile)
- Footer: four columns of links (stack on mobile)

### Feed View (Authenticated)
- Sidebar (desktop): logo, navigation links with icons, subscription badge at bottom
- Top bar: current view title ("All Feeds"), filter dropdown, "Mark all read" button
- Article list: vertical stack of article cards (title, source, date, preview, thumbnail)
- Right panel (optional, large desktop): article preview on selection

### Article Reader
- Minimal top bar: back arrow, source name, action icons
- Full-width reading area with max-width 680px centered
- Article title (Source Serif 4, large), author, date, reading time
- Article body (Source Serif 4, 18px, 1.8 line height)
- Images inline, full content width
- Bottom action bar on mobile (bookmark, read-later, share, original link)
- Reading progress bar at the very top (thin, indigo, fills left-to-right)

### Settings
- Left nav tabs (desktop) or top segmented control (mobile)
- Clean form layouts with labels above inputs
- Danger zone section with red accents at the very bottom, visually separated
