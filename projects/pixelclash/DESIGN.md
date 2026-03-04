# Design: PixelClash

> Visual design direction, color palette, typography, and aesthetic guidelines

**Date:** 2026-02-17
**Phase:** 4 -- Design & Feature Planning

---

## Design Philosophy

PixelClash lives at the intersection of **retro arcade nostalgia** and **modern minimalism**. The visual identity should feel like walking into a neon-lit arcade in 2026 -- the pixel art aesthetic is authentic and respected, but the UI is clean, accessible, and contemporary. Nothing should look "retro for the sake of retro." The pixel art style applies to game elements (canvas, icons, illustrations, logo); the UI framework (buttons, forms, navigation, layout) should be crisp and modern.

**Mood:** Electric, playful, competitive. Like a late-night gaming session with friends -- energetic but not chaotic.

**Design References:**
- **Poolsuite** (poolsuite.net) -- retro aesthetic meets premium modern web design. The confidence to use bold colors and strong typographic hierarchy.
- **Hyperbeam** -- dark UI with vibrant accent colors. Clean layout with playful energy.
- **Dribble gaming dashboard concepts** -- dark mode interfaces with neon accent lighting, card-based layouts, and generous spacing.

---

## Color Palette

The palette is built on a dark foundation with electric neon accents. The dark background makes pixel art pop visually and creates the "arcade" atmosphere. Accents are used sparingly for interactive elements, highlights, and celebratory moments.

### Core Colors

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| **Background (primary)** | Void | `#0D0D12` | Main app background, page body |
| **Background (elevated)** | Charcoal | `#16161F` | Cards, modals, panels, canvas background |
| **Background (surface)** | Slate | `#1E1E2A` | Hover states, secondary surfaces, sidebar |
| **Border** | Dim | `#2A2A3A` | Borders, dividers, subtle separation |
| **Text (primary)** | White | `#F0F0F5` | Headings, primary body text |
| **Text (secondary)** | Ash | `#8888A0` | Secondary text, captions, timestamps |
| **Text (muted)** | Fog | `#555566` | Disabled states, placeholder text |

### Accent Colors

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| **Primary accent** | Electric Cyan | `#00E5FF` | Primary buttons, active states, links, matchmaking |
| **Primary hover** | Bright Cyan | `#00C8E0` | Hover state for primary accent |
| **Secondary accent** | Neon Magenta | `#FF2D7B` | Highlights, notifications, streak indicators, "hot" gallery items |
| **Tertiary accent** | Pixel Green | `#39FF14` | Success states, win indicators, rank-up celebrations, XP gains |
| **Warning** | Amber Glow | `#FFB800` | Timer warnings (30s, 10s), caution states |
| **Danger/Error** | Hot Red | `#FF3B3B` | Errors, timer critical (5s), loss indicators, destructive actions |

### Rank Colors

Each rank tier has its own signature color, used for rank badges, profile accents, and match borders.

| Rank | Color | Hex |
|------|-------|-----|
| **Bronze** | Bronze | `#CD7F32` |
| **Silver** | Silver | `#C0C0C0` |
| **Gold** | Gold | `#FFD700` |
| **Platinum** | Platinum Teal | `#40E0D0` |
| **Diamond** | Diamond Blue | `#7DF9FF` |
| **Master** | Royal Purple | `#9B59B6` |
| **Grandmaster** | Iridescent (gradient) | `#FF2D7B` -> `#00E5FF` -> `#39FF14` |

### Default Pixel Art Palette (In-Game)

The default 16-color palette available to all players is carefully curated for pixel art versatility:

| # | Color | Hex | Role |
|---|-------|-----|------|
| 1 | Black | `#000000` | Outlines, shadows |
| 2 | Dark Gray | `#555555` | Dark shading |
| 3 | Light Gray | `#AAAAAA` | Light shading |
| 4 | White | `#FFFFFF` | Highlights, eyes |
| 5 | Dark Red | `#8B0000` | Deep reds, dark skin |
| 6 | Red | `#FF0000` | Bright red, fire |
| 7 | Orange | `#FF8800` | Orange, warm tones |
| 8 | Yellow | `#FFD700` | Gold, sun, highlights |
| 9 | Dark Green | `#006400` | Trees, dark foliage |
| 10 | Green | `#00CC00` | Grass, bright nature |
| 11 | Dark Blue | `#000080` | Night sky, deep water |
| 12 | Blue | `#0066FF` | Sky, water |
| 13 | Light Blue | `#66CCFF` | Light sky, ice |
| 14 | Purple | `#8800CC` | Magic, accents |
| 15 | Pink | `#FF66AA` | Skin, flowers |
| 16 | Brown | `#8B4513` | Wood, earth, hair |

---

## Typography

### Font Pairing

| Role | Font | Source | Weight(s) | Usage |
|------|------|--------|-----------|-------|
| **Headings / Display** | **Press Start 2P** | `@fontsource/press-start-2p` | 400 (single weight) | Logo wordmark, page titles, match prompts, rank tier names, timer display, game UI headings |
| **Body / UI** | **Inter Variable** | `@fontsource-variable/inter` | 400, 500, 600, 700 | Body text, buttons, labels, navigation, form fields, descriptions, captions |

### Why This Pairing

- **Press Start 2P** is the definitive pixel/retro gaming font. It immediately signals "pixel art game" and triggers nostalgia. Used sparingly for headings and game-specific elements only -- it is not suitable for body text due to readability at small sizes.
- **Inter** is the modern counterbalance. Clean, highly readable at all sizes, excellent for UI text. It ensures the app feels contemporary and accessible despite the retro heading font.

### Type Scale

| Level | Font | Size (desktop / mobile) | Weight | Line Height | Usage |
|-------|------|------------------------|--------|-------------|-------|
| **Display** | Press Start 2P | 32px / 24px | 400 | 1.4 | Match prompt reveal, hero text |
| **H1** | Press Start 2P | 24px / 18px | 400 | 1.3 | Page titles |
| **H2** | Press Start 2P | 18px / 14px | 400 | 1.3 | Section headers |
| **H3** | Inter | 20px / 18px | 700 | 1.4 | Sub-section headers, card titles |
| **Body** | Inter | 16px / 15px | 400 | 1.6 | Paragraphs, descriptions |
| **Body Small** | Inter | 14px / 13px | 400 | 1.5 | Secondary text, captions |
| **Label** | Inter | 12px / 11px | 600 | 1.4 | Badges, tags, form labels, timestamps |
| **Button** | Inter | 14px-16px | 600 | 1.0 | Button text |

### Tailwind Theme Configuration

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  /* Fonts */
  --font-pixel: "Press Start 2P", monospace;
  --font-sans: "Inter Variable", system-ui, sans-serif;

  /* Core colors */
  --color-void: #0D0D12;
  --color-charcoal: #16161F;
  --color-slate: #1E1E2A;
  --color-dim: #2A2A3A;
  --color-ash: #8888A0;
  --color-fog: #555566;

  /* Accent colors */
  --color-cyan: #00E5FF;
  --color-cyan-hover: #00C8E0;
  --color-magenta: #FF2D7B;
  --color-pixel-green: #39FF14;
  --color-amber: #FFB800;
  --color-hot-red: #FF3B3B;

  /* Rank colors */
  --color-rank-bronze: #CD7F32;
  --color-rank-silver: #C0C0C0;
  --color-rank-gold: #FFD700;
  --color-rank-platinum: #40E0D0;
  --color-rank-diamond: #7DF9FF;
  --color-rank-master: #9B59B6;
}
```

---

## Overall Aesthetic

### Dark Theme (Default and Only)

PixelClash is dark-mode only at launch. This is a deliberate design choice:

1. **Pixel art pops on dark backgrounds** -- the bright, saturated pixel colors contrast dramatically against the dark UI, making every artwork feel vibrant
2. **Arcade atmosphere** -- dark environments with neon lighting is the universal visual language of arcades and gaming culture
3. **Reduced eye strain** -- for a game that involves staring at a bright canvas, a dark surrounding UI is gentler on the eyes
4. **Simplifies development** -- one well-crafted dark theme is better than two mediocre themes

A light theme can be added post-launch if user demand warrants it.

### Visual Language

- **Rounded corners:** `border-radius: 12px` (cards, modals, buttons) for a modern feel. The pixel art canvas itself has sharp corners (0px radius) for authenticity.
- **Spacing:** Base unit of 4px. Use Tailwind spacing scale (p-2 = 8px, p-4 = 16px, p-6 = 24px). Generous padding inside cards and sections.
- **Shadows:** Subtle colored glow effects instead of traditional drop shadows. For example, a card might have a faint `box-shadow: 0 0 20px rgba(0, 229, 255, 0.05)` -- barely visible but adding depth.
- **Borders:** 1px solid borders using the `dim` color (#2A2A3A) for separation. Accent-colored borders on active/focused elements.
- **Glass effect:** Optional frosted glass (`backdrop-filter: blur(12px)`) for overlays and modals -- gives a premium modern feel over the dark background.

---

## Icon Style

### Primary: Lucide React

Use `lucide-react` as the icon library throughout the entire app. Icons are outline-style with consistent 2px stroke weight.

| Context | Example Icons |
|---------|---------------|
| Navigation | `Home`, `Gamepad2`, `CalendarDays`, `GalleryHorizontalEnd`, `User` |
| Canvas tools | `Pencil`, `Eraser`, `PaintBucket`, `Pipette`, `Undo2`, `Redo2`, `Grid3x3` |
| Game UI | `Timer`, `Trophy`, `Swords`, `TrendingUp`, `Flame`, `Star` |
| Social | `Share2`, `ThumbsUp`, `MessageCircle`, `ExternalLink` |
| Settings | `Settings`, `Bell`, `Shield`, `Download`, `Trash2`, `LogOut` |
| Shop | `ShoppingBag`, `Palette`, `Frame`, `Sparkles`, `Crown` |

### Custom Pixel Art Icons

For game-specific elements where Lucide icons feel too generic, create custom SVG pixel-art-styled icons as React components:

- **Rank badges** -- small pixel art shields/stars in the rank color
- **Tool icons on canvas** -- pixel-styled pencil, eraser, bucket (more thematic than Lucide versions)
- **Emote reactions** -- pixel art reaction faces for post-match (pixel thumbs up, pixel fire, pixel star)

Rule: Lucide icons for general UI. Custom pixel SVGs for game-specific elements. Never mix outline and filled styles within the same context.

---

## Logo Concept

### PixelClash Wordmark + Icon

The logo combines a **wordmark** (the text "PixelClash" in Press Start 2P) with an **icon mark** (two crossed pixel art swords/brushes).

**Wordmark:**
- "PIXEL" in Electric Cyan (#00E5FF), "CLASH" in Neon Magenta (#FF2D7B)
- Font: Press Start 2P
- All uppercase
- Optional: a subtle pixel grid pattern visible in the letter fills

**Icon Mark:**
- Two pixel art swords (or paint brushes) crossed in an X, rendered as a 16x16 or 32x32 pixel art piece
- Swords use the cyan and magenta accent colors
- Small pixel sparkle effects at the crossing point
- Works as a standalone favicon, app icon, and social media avatar

**Variants:**
- Full logo (icon + wordmark) -- for landing page hero, about page
- Wordmark only -- for header navigation
- Icon only -- for favicon, mobile tab bar, social avatars, loading screens

The logo is implemented as an SVG React component for perfect scaling and theming.

---

## Illustrations

All illustrations use a **pixel art style** consistent with the game's aesthetic. They are created as inline SVG React components, not raster images.

### Where Illustrations Are Needed

| Context | Description | Style |
|---------|-------------|-------|
| **Empty gallery** | A blank canvas on an easel with a small pixel character looking at it, confused | 32x32 or 64x64 pixel art, uses the game's color palette |
| **Empty match history** | Two pixel swords sheathed with a "no battles yet" feel | Same pixel art style |
| **Loading / matchmaking** | Animated pixel hourglass, or two pixel characters running toward each other | Simple animation (CSS or frame-by-frame) |
| **404 page** | A pixel character lost in a void, holding a map upside down | Charming and on-brand |
| **Error page** | A pixel art "broken canvas" -- cracked frame with pixels scattering | Communicates "something went wrong" visually |
| **Onboarding tutorial** | Step-by-step pixel art showing: (1) click a color, (2) click the grid, (3) you made art! | Simple, instructional, encouraging |
| **Win celebration** | Pixel art confetti, trophy, fireworks | Celebratory, uses accent colors |
| **Lose / good game** | Pixel art handshake or thumbs up -- positive, not discouraging | Sportsmanlike |
| **Rank-up** | Pixel art badge with shine effect and the new rank icon | Dramatic, rewarding |

### Illustration Rules

- All illustrations are pixel art -- no smooth gradients, no anti-aliasing, crisp pixel edges
- Use the game's core color palette (not arbitrary colors)
- Keep illustrations small (32x32 to 128x128 pixels) scaled up with `image-rendering: pixelated` CSS
- Implement as SVG components for scalability, or as small PNGs with pixelated rendering
- Every empty state must have a custom illustration -- no bare text

---

## Animation Guidelines

Animations are used to make the game feel alive, responsive, and rewarding. They should enhance the experience without slowing down gameplay.

### Framework

- **Framer Motion** for page transitions, mount animations, and complex sequences (match reveal, rank-up, confetti)
- **CSS transitions** for simple hover effects, button presses, color changes, focus rings
- **CSS @keyframes** for perpetual animations (loading spinner, timer pulse, neon glow)
- **Canvas API animations** for in-game effects (drawing feedback, pixel placement ripple)

### Specific Animations

| Element | Animation | Duration | Library |
|---------|-----------|----------|---------|
| **Page transitions** | Fade in + slight upward slide | 300ms | Framer Motion |
| **Card hover** | Subtle lift (translateY -2px) + faint glow | 200ms | CSS transition |
| **Button press** | Scale down to 0.97 on active | 100ms | CSS transition |
| **Match reveal** | Both canvases slide in from opposite sides, meeting in center | 800ms | Framer Motion |
| **Vote counter** | Numbers increment with a ticking animation | 200ms per tick | Framer Motion |
| **Timer (normal)** | Steady pulse at each second | 1000ms | CSS @keyframes |
| **Timer (warning, 10s)** | Faster pulse, color shift to amber | 500ms | CSS @keyframes |
| **Timer (critical, 5s)** | Rapid pulse, color shift to red, subtle screen shake | 300ms | CSS @keyframes |
| **Win celebration** | Confetti particle burst + flash + rank points flying in | 1500ms | Framer Motion |
| **Rank-up** | Badge zoom-in with glow, particle effect, sound cue placeholder | 2000ms | Framer Motion |
| **XP gain** | Number flies up from action point, fades out | 600ms | Framer Motion |
| **Gallery art load** | Fade in with slight scale from 0.95 to 1.0 (staggered grid) | 200ms, 50ms stagger | Framer Motion |
| **Pixel placement** | Subtle ripple/flash on the placed pixel cell | 150ms | CSS transition / Canvas |
| **Prompt reveal** | Letters appear one by one, then entire word scales up slightly | 1500ms total | Framer Motion |
| **Matchmaking** | Pulsing "searching" animation with pixel dots | Loop | CSS @keyframes |
| **Neon glow on accent elements** | Subtle animated glow using box-shadow | 2000ms loop | CSS @keyframes |

### Animation Rules

1. **Never block interaction.** Animations on interactive elements should be short (under 300ms). Celebratory animations can be longer but must not prevent the user from clicking "Play Again."
2. **Respect reduced motion.** Honor `prefers-reduced-motion: reduce` -- disable non-essential animations for users who request it.
3. **GPU-accelerated properties only.** Animate `transform` and `opacity` for performance. Avoid animating `width`, `height`, `top`, `left`, or `box-shadow` on elements that animate frequently.
4. **Consistent easing.** Use `ease-out` for entrances, `ease-in` for exits, `ease-in-out` for transitions. Avoid linear easing (feels mechanical).
5. **Canvas performance.** The pixel art canvas must render at 60fps. Drawing animations (pixel placement feedback) must not cause frame drops.

---

## Responsive Design Breakpoints

| Breakpoint | Width | Layout Notes |
|------------|-------|-------------|
| **Mobile** | < 640px | Single column. Bottom tab nav. Canvas fills screen width. Stacked voting layout. |
| **Tablet** | 640px - 1024px | Two-column where appropriate. Canvas with side palette. Tab navigation can move to top. |
| **Desktop** | > 1024px | Full layout. Top nav. Side-by-side voting. Larger gallery grid. Keyboard shortcuts active. |

### Mobile-Specific Design

- Bottom tab bar with 5 icons: Home, Play, Challenge, Gallery, Profile
- Canvas editor: full-width canvas, color palette as a horizontal scroll bar below the canvas, tools as a floating toolbar above the canvas
- Voting: stacked layout (artwork 1 above, artwork 2 below) with tap-to-vote

### Desktop-Specific Design

- Top navigation bar with logo, nav links, search, notifications, profile avatar
- Canvas editor: centered canvas with color palette on the left side, tools on the top
- Voting: side-by-side layout with vote buttons below each artwork
- Gallery: 4-5 column grid

---

## Component Design Tokens Summary

These values are defined as Tailwind theme extensions and used consistently throughout:

```
Border radius:
  - Cards, modals, panels: 12px (rounded-xl)
  - Buttons, inputs: 8px (rounded-lg)
  - Badges, tags: 6px (rounded-md)
  - Pixel canvas: 0px (sharp corners)
  - Avatars: 9999px (fully rounded)

Spacing:
  - Card padding: 24px (p-6)
  - Section gaps: 32px (gap-8)
  - Element gaps: 12-16px (gap-3, gap-4)
  - Page margins: 16px mobile, 32px desktop

Shadows:
  - Card: 0 0 20px rgba(0, 229, 255, 0.05) (barely visible cyan glow)
  - Modal: 0 0 40px rgba(0, 0, 0, 0.5) (dark shadow + backdrop blur)
  - Active element: 0 0 12px rgba(0, 229, 255, 0.2) (visible cyan glow)
  - Win state: 0 0 30px rgba(57, 255, 20, 0.3) (green glow)

Transitions:
  - Default: 200ms ease-out
  - Hover: 150ms ease-out
  - Page: 300ms ease-out
```
