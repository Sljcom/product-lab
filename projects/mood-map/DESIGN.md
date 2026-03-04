# Design Direction: MoodMap

## Visual Identity

MoodMap should feel like **a calm, intelligent wellness companion** — the product sits at the intersection of:
- The quiet confidence of **Notion** (clean, intentional, never decorative)
- The warmth and approachability of **Headspace** (soft colors, round forms, non-clinical)
- The clarity of **Dark Sky** (weather app precision — every element earns its place)
- The visual storytelling of **Strava's heatmaps** (geographic data made beautiful)

**Personality:** Calm, insightful, trustworthy, warm. Not clinical. Not gamified. Not another "cute self-care app with hearts." An intelligent tool that respects your intelligence.

**Anti-reference:** Avoid the Finch/Bearable aesthetic (too gamified or too medical). Avoid bright primary colors. Avoid bubbly fonts.

---

## Color Palette

### Primary UI Colors (Non-Mood)

```
Background (light):    #F7F7F5  (warm off-white — not clinical white)
Surface (cards):       #FFFFFF
Border / Divider:      #E8E6E1  (warm gray, barely visible)
Text Primary:          #1A1917  (near-black with warm undertone)
Text Secondary:        #6B6560  (muted warm gray)
Text Tertiary:         #A09890  (for labels, timestamps)
Accent (interactive):  #4B7BF5  (calm indigo-blue — trust, intelligence)
Accent Hover:          #3563D9
Focus Ring:            rgba(75, 123, 245, 0.3)
```

### Mood Color Spectrum (5 levels — named, not numbered)

These are the pin colors on the map and the button colors on the log scale. They must be:
- Immediately distinguishable
- Warm/soft, not harsh (no traffic-light red/green)
- Readable against both light backgrounds and map tiles

```
Very Low:    #E8846A  (terracotta — warm, not alarming red)
Low:         #E8B56A  (warm amber)
Neutral:     #C4C4B2  (soft sage-gray)
Good:        #7DC5A8  (soft teal-green)
Excellent:   #4AABA2  (deeper teal — calm joy)
```

### Tailwind Extension

```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      bg: '#F7F7F5',
      surface: '#FFFFFF',
      border: '#E8E6E1',
      ink: {
        primary: '#1A1917',
        secondary: '#6B6560',
        tertiary: '#A09890',
      },
      accent: {
        DEFAULT: '#4B7BF5',
        hover: '#3563D9',
      },
      mood: {
        verylow: '#E8846A',
        low: '#E8B56A',
        neutral: '#C4C4B2',
        good: '#7DC5A8',
        excellent: '#4AABA2',
      },
    },
    borderRadius: {
      'sm': '6px',
      DEFAULT: '10px',
      'lg': '16px',
      'xl': '24px',
      'full': '9999px',
    },
    boxShadow: {
      'card': '0 1px 4px rgba(26, 25, 23, 0.06), 0 1px 2px rgba(26, 25, 23, 0.04)',
      'elevated': '0 4px 16px rgba(26, 25, 23, 0.10)',
      'fab': '0 4px 20px rgba(75, 123, 245, 0.30)',
    },
    fontFamily: {
      heading: ['Plus Jakarta Sans', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
    },
  },
},
```

---

## Typography

**Heading Font: Plus Jakarta Sans** (Google Fonts via `@fontsource/plus-jakarta-sans`)
- Modern, geometric, slightly warm — not the cold Helvetica look
- Use for: page titles, section headers, feature names, the logo wordmark
- Weights used: 600 (SemiBold), 700 (Bold)

**Body Font: Inter** (Google Fonts via `@fontsource/inter`)
- Industry standard for digital products — legible at any size
- Use for: body copy, labels, form fields, descriptions, timestamps
- Weights used: 400 (Regular), 500 (Medium)

### Type Hierarchy

```
Page titles:        Plus Jakarta Sans 700, 28-32px
Section headers:    Plus Jakarta Sans 600, 20-24px
Card titles:        Plus Jakarta Sans 600, 16px
Body text:          Inter 400, 15px, line-height 1.6
Labels & caps:      Inter 500, 12px, letter-spacing 0.06em, uppercase
Timestamps:         Inter 400, 12px, color: ink-tertiary
```

---

## Logo / Wordmark

**Concept:** "MoodMap" in Plus Jakarta Sans Bold with a custom icon — a map pin whose head is replaced with a soft circle using the mood color spectrum (gradient from terracotta to teal). Simple, recognizable, works at 16px and 512px.

**SVG Implementation:**
```tsx
// src/components/Logo.tsx — inline SVG React component
// Pin shape: standard map pin silhouette
// Pin head: filled with gradient (VeryLow terracotta → Excellent teal)
// Wordmark: "MoodMap" in Plus Jakarta Sans Bold, ink-primary
```

---

## Icon Library

**Primary: Lucide React** (`lucide-react`) — outline style, 2px stroke
- Consistent with the calm, minimal aesthetic
- All icons at 20px (nav) or 16px (inline)
- Never mix with filled icons; stay consistently outline

---

## Map Visual Style

**Tile provider:** OpenStreetMap via `CartoDB Positron` tiles (free, no API key)
- Light, minimal map tiles — muted street details, no visual noise
- Perfect contrast for the colored mood pins

**Pins:**
- Circle with 14px radius; 2px white border; drop shadow
- Clustered pins: slightly larger circle with a count badge inside

---

## UI Component Style

**Cards:** White (#FFFFFF), 10px radius, `card` shadow, 16px padding
**Buttons (primary):** Accent blue, white text, 10px radius, 48px height minimum (touch target), hover + focus ring
**Buttons (secondary):** Transparent, accent blue text + border, same sizing
**Mood buttons:** Large circular touch targets (56px), mood color fill, white icon/label below
**Bottom sheets / Modals:** Animated from bottom on mobile; centered modal on desktop; 24px radius top corners on sheet; `elevated` shadow
**Form inputs:** White background, warm gray border, 10px radius; focus ring in accent; no harsh red error states (use soft terracotta + icon)

---

## Illustrations & Empty States

### Empty Map State (no entries yet)
Custom inline SVG: abstract city block outline (top-down view) with 3-4 ghost pins in different colors, soft dotted lines connecting them. Caption: "Log your first mood to start mapping your world."

### No Account State
Custom SVG: a phone with a small lock icon and a map pin above it. Caption: "Create an account to sync across devices."

### Loading Map State
Skeleton: gray animated rectangle for the map area + 3 placeholder pin-sized circles scattered within.

### Error Page (404)
Custom SVG: a lone map pin floating in an empty space, compass needle pointing in a confused direction. "Looks like this page isn't on the map."

### Onboarding Illustration (landing page hero)
Animated SVG or Framer Motion sequence: a mood pin drops onto a city map → color ripple spreads out → 3 more pins drop → the "My Places" sidebar appears showing "Park: 4.2 avg" — all in 3 seconds, looping.

---

## Micro-Interactions

- **Log button (FAB):** Scale + shadow pulse on hover; spins briefly on tap before closing
- **Pin drop animation:** Pin falls from above (translateY -30px → 0) with slight bounce on landing
- **Mood button selection:** Scale up 1.05x + shadow increase; other buttons dim slightly
- **Bottom sheet:** Spring animation from bottom (framer-motion `spring` easing)
- **Map zoom:** Smooth transition to user location on first log
- **Cluster expand:** Smooth scatter animation when zooming in to reveal individual pins
- **Toast notifications:** Slide in from top-right; auto-dismiss after 3s; subtle slide-out

---

## Responsive Design

**Mobile-first** — mood logging is done on mobile; grocery shopping equivalent.
- Map fills the full viewport height on mobile
- Log button (FAB) fixed bottom-right, 56px touch target, always visible
- Bottom navigation bar for [Map] [History] [Places] [Settings]
- Desktop: sidebar layout with map on right (70% width), sidebar on left (30%) showing My Places or History

---

## Design References (For Inspiration)
1. **Strava** — geographic data visualization, map usage, user journey patterns
2. **Headspace** — wellness color palette philosophy, non-clinical mood representation
3. **Dark Sky** — data density done right; clean information hierarchy
4. **Notion** — whitespace, card layout, neutral aesthetic that doesn't distract from content
5. **Linear** — micro-interaction quality standard; keyboard-first polish; speed as design principle
