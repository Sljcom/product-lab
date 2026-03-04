# Design Direction: RentRadar

## Visual Identity

RentRadar is a **trust-first platform** — the visual language must communicate reliability, neutrality, and renter empowerment without feeling corporate or cold. Think: authoritative but approachable, like a well-designed journalism outlet meets a modern review platform.

**Personality:** Honest. Protective. Empowering.
**Vibe References:** The Markup (investigative journalism meets design), Glassdoor (functional review UX), Wirecutter (trustworthy, data-forward), Propublica (civic/accountability)

---

## Color Palette

### Brand Colors
| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Radar Blue | `#1B4FDB` | CTAs, links, active states, key actions |
| Primary Dark | Deep Radar | `#0F3399` | Hover states, pressed buttons |
| Primary Light | Sky Wash | `#EBF0FF` | Tag backgrounds, subtle highlights, card accents |
| Accent | Amber Alert | `#F5A623` | Warnings, lease verification prompts, "urgent" callouts |
| Accent Warm | Blaze | `#E87B1A` | Hover on amber elements |
| Success | Verified Green | `#16A34A` | "Verified Tenant" badge, positive ratings, success states |
| Success Light | Mint Wash | `#F0FDF4` | Verified review backgrounds |
| Danger | Eviction Red | `#DC2626` | Low ratings (1-2 stars), critical warnings, destructive actions |
| Danger Light | Rose Wash | `#FFF5F5` | Low-rating card tints |

### Neutrals
| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Background | Fog | `#F8F9FB` | Page backgrounds |
| Surface | White | `#FFFFFF` | Cards, modals, inputs |
| Surface Alt | Pearl | `#F0F2F5` | Sidebar, input backgrounds |
| Border | Mist | `#E2E6EC` | Card borders, dividers, input borders |
| Text Primary | Slate | `#1A2233` | Headings, primary text |
| Text Secondary | Storm | `#4A5568` | Body copy, descriptions |
| Text Muted | Haze | `#8896AA` | Timestamps, secondary labels, captions |
| Text Inverse | `#FFFFFF` | Text on dark backgrounds |

### Rating Color Scale (for star displays)
| Stars | Color | Hex |
|-------|-------|-----|
| 4.5–5.0 | Excellent Green | `#16A34A` |
| 3.5–4.4 | Good Blue | `#1B4FDB` |
| 2.5–3.4 | Neutral Amber | `#D97706` |
| 1.5–2.4 | Poor Orange | `#EA580C` |
| 1.0–1.4 | Critical Red | `#DC2626` |

---

## Typography

### Font Pairing
- **Heading Font:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) — modern, humanist sans-serif. Clean and trustworthy without being sterile.
- **Body Font:** [Inter](https://fonts.google.com/specimen/Inter) — best-in-class readability for data-dense UI at all sizes

### Type Scale (Tailwind extensions)
| Class | Size | Weight | Usage |
|-------|------|--------|-------|
| `text-display` | 48px / 3rem | 700 | Hero headline only |
| `text-h1` | 36px / 2.25rem | 700 | Page titles |
| `text-h2` | 28px / 1.75rem | 600 | Section headers |
| `text-h3` | 22px / 1.375rem | 600 | Card titles, subsection headers |
| `text-h4` | 18px / 1.125rem | 600 | Sidebar headers, form labels |
| `text-body-lg` | 17px / 1.0625rem | 400 | Review text, primary body |
| `text-body` | 15px / 0.9375rem | 400 | Standard body copy |
| `text-sm` | 13px / 0.8125rem | 400 | Captions, metadata, timestamps |
| `text-xs` | 11px / 0.6875rem | 500 | Badges, tags, uppercase labels |

### Installation
```
npm install @fontsource/dm-sans @fontsource/inter
```

---

## Overall Aesthetic

**Core principle:** Data-first, citizen journalism aesthetic — every element earns its place. No decorative chrome. But not sterile either — warmth comes from thoughtful spacing, trustworthy color, and human illustration.

**Layout:**
- Clean two-column layout on desktop (sidebar + main content)
- Cards with generous internal padding (24px) and subtle shadows
- Section headers with light left-border accent (4px, Radar Blue)
- Generous whitespace — not cramped, not airy

**Cards:**
- Border: 1px `#E2E6EC`
- Border radius: 12px
- Shadow: `0 1px 3px rgba(0,0,0,0.07), 0 2px 8px rgba(0,0,0,0.04)`
- Hover: shadow deepens, slight upward translate (`-translate-y-0.5`)

**Buttons:**
- Primary: Radar Blue background, white text, 8px border radius
- Secondary: white background, Mist border, Slate text
- Hover: darken 8% (Deep Radar for primary)
- Focus ring: 2px offset, Radar Blue 40% opacity

**Inputs:**
- Background: Pearl (#F0F2F5) default, white on focus
- Border: Mist, turns Radar Blue on focus
- 12px border radius

**Navigation:**
- Sticky top nav: white background, Mist border-bottom
- Logo + nav links left, auth buttons right
- Mobile: hamburger → full-screen overlay

---

## Icon Style

**Library:** Lucide React (`lucide-react`)
**Style:** Stroke-based outline icons, consistent 1.5px stroke weight
**Size system:**
- `size-4` (16px): inline text icons, badges
- `size-5` (20px): nav icons, button icons, form field icons
- `size-6` (24px): card action icons, feature icons
- `size-8` (32px): empty state icon accents
- `size-12` (48px): large feature illustrations (paired with SVG backgrounds)

**Key icons to use:**
- `Search` — search bar
- `MapPin` — property location
- `Star` — ratings (filled variant via CSS)
- `ShieldCheck` — verified badge
- `Building2` — property/building
- `User` — landlord/account
- `Camera` — photo upload
- `FileCheck` — lease verification
- `MessageSquare` — review/response
- `Flag` — report review
- `Bookmark` — save property
- `TrendingUp` — analytics/trends
- `AlertTriangle` — warning/amber callouts
- `CheckCircle2` — success/verified
- `XCircle` — error/failed

---

## Logo & Wordmark

**Concept:** A radar sweep integrated into a location pin or house silhouette.

**SVG Component concept:**
```
- House/building outline (simplified 3-stroke path)
- Radar arc sweep in Radar Blue (2 concentric quarter-circles from center)
- Wordmark: "RentRadar" in DM Sans Bold
- R icon mark: standalone for favicon/small contexts
```

**Usage:**
- Full wordmark: nav bar, landing page hero, auth pages
- Icon mark only: favicon, mobile app icon
- Monochrome white: dark backgrounds

---

## Illustrations & Custom SVGs

All illustrated states should feel like editorial graphics — geometric, flat, with 2-3 color max. Use `#1B4FDB`, `#EBF0FF`, `#F5A623` as the illustration palette.

### Required Custom Illustrations

1. **Hero Illustration** (`HeroIllustration.tsx`)
   - Renter with magnifying glass over a building with star rating
   - Style: flat geometric, Radar Blue + amber accents
   - Used on: landing page hero section

2. **Empty Search Results** (`EmptySearch.tsx`)
   - A building with a question mark / "No results found"
   - Message: "No reviews yet for this address — be the first!"
   - CTA: "Write a Review"

3. **Empty Dashboard** (`EmptyDashboard.tsx`)
   - User writing a review / pencil + stars
   - Message: "You haven't written any reviews yet"
   - CTA: "Write your first review"

4. **Review Submitted** (`ReviewSubmitted.tsx`)
   - Envelope flying + checkmark
   - "Your review is in moderation — we'll email you when it's live"

5. **Verification Complete** (`VerificationComplete.tsx`)
   - Shield with checkmark
   - "You're now a Verified Tenant"

6. **404 Page** (`NotFound.tsx`)
   - Building under construction / scaffolding
   - "This page moved out"

7. **Error State** (`ErrorState.tsx`)
   - Broken window / cracked building
   - "Something went wrong — we're on it"

---

## Loading States

**Never use spinners.** Use skeleton screens for all async content.

**Skeleton rules:**
- Background: Pearl (#F0F2F5) with shimmer animation
- Match the exact shape/dimensions of the content they replace
- Duration: fade in if content loads in <300ms, show skeleton for 300ms+ waits

**Skeleton components needed:**
- `PropertyCardSkeleton` — matches PropertyCard size
- `ReviewCardSkeleton` — matches ReviewCard with fake text lines + star row
- `SearchResultsSkeleton` — 3-4 stacked PropertyCardSkeletons
- `PropertyPageSkeleton` — header stats bar + review list

---

## Motion & Micro-interactions

**Library:** CSS transitions (Tailwind) for simple hover/focus; Framer Motion for page transitions and review card mount animations.

**Principles:**
- Duration: 150ms for micro (hover), 250ms for transitions, 400ms for page-level
- Easing: `ease-out` for entering, `ease-in` for leaving
- Never animate layout shifts — only opacity, transform, shadow

**Key interactions:**
- Property cards: hover shadow deepen + -2px translate
- Review cards: staggered mount animation (0.05s stagger, fade + slide up from 8px)
- Star rating input: hover glow + scale on individual stars
- Search bar: slight shadow expand on focus
- "Verified" badge: pulse animation on first appearance
- Form steps: horizontal slide transition between steps
- Toast notifications: slide in from top-right, fade out after 4s

---

## Responsive Design

**Breakpoints (Tailwind defaults):**
- `sm`: 640px — phablet
- `md`: 768px — tablet
- `lg`: 1024px — desktop
- `xl`: 1280px — wide desktop

**Mobile-first rules:**
- Property page: stack map below stats on mobile, side-by-side on `lg:`
- Review form: full-screen modal on mobile, centered modal on desktop
- Navigation: hamburger menu on `md:` and below
- Search bar: full-width on mobile, 600px max-width centered on desktop
- Star inputs: 40px tap targets on mobile (override Tailwind defaults)

---

## Dark Mode

Not in MVP scope. The design should be intentionally light-mode only and polished as such. Dark mode can be added as a "Could Have" post-launch feature.

---

## Design Inspiration References

1. **The Markup** (themarkup.org) — civic data journalism, trustworthy color, clean tables
2. **Glassdoor** — review card layout, star patterns, verified badges
3. **Wirecutter** — editorial feel, data credibility, CTA placement
4. **Trustpilot** — review platform patterns (but less corporate/cold)
5. **Transparent California** (transparentcalifornia.com) — public accountability data, clean tables
