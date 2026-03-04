# BeatDrop — Design System

> Browser-based collaborative beat maker & music game

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Design Philosophy

BeatDrop should feel like a **neon-lit arcade meets a modern music studio**. Dark backgrounds let the colorful grid cells pop. Every interaction should feel tactile and responsive — cells pulse when tapped, the playhead glows as it sweeps, and the whole UI breathes with the rhythm.

**Key principles:**
- **Dark-first:** Dark backgrounds are standard for music tools (FL Studio, Ableton, Spotify). They reduce eye strain during extended sessions, make colors pop, and feel premium.
- **Neon accents:** Bright, saturated accent colors on dark backgrounds create the "music visualizer" aesthetic that resonates with Gen Z.
- **Playful, not corporate:** Rounded corners, bouncy animations, game-like feedback. This is a game, not a spreadsheet.
- **High contrast:** Grid cells must be clearly visible in any lighting. Accessibility matters.

---

## Design Inspiration

| Reference | What to Take |
|-----------|-------------|
| **Incredibox** | Game-like simplicity, character-driven design, satisfying visual feedback on interactions |
| **Spotify (desktop)** | Dark UI, high-contrast text, card-based browsing, clean typography |
| **Discord** | Dark theme, playful personality, community-first layout, purple/blue accent palette |
| **Teenage Engineering OP-1** | Colorful on dark, grid-based layout, delightful micro-interactions, hardware-inspired UI elements |
| **Ableton Push** | Colored grid cells on dark background, RGB lighting aesthetic, step sequencer visualization |

**Overall vibe:** If Discord and a hardware beat pad had a baby, it would look like BeatDrop.

---

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Deep Space** | `#0B0E17` | Main background (app shell, page backgrounds) |
| **Night Surface** | `#141824` | Card backgrounds, panels, elevated surfaces |
| **Slate Border** | `#1E2336` | Borders, dividers, subtle separations |
| **Muted Text** | `#6B7194` | Secondary text, labels, timestamps |
| **Light Text** | `#C8CDE0` | Body text, descriptions |
| **Bright Text** | `#EEF0F6` | Headings, primary text, important content |

### Accent Colors — "Neon Drops"

Each accent color represents a grid track and is used throughout the UI for emphasis.

| Name | Hex | Usage |
|------|-----|-------|
| **Electric Violet** | `#8B5CF6` | Primary brand accent — CTA buttons, active states, links, Track 1 (Kick) |
| **Hot Pink** | `#EC4899` | Track 2 (Snare), notifications, trending badges |
| **Cyan Glow** | `#06B6D4` | Track 3 (Hi-Hat), info states, streak counters |
| **Lime Pulse** | `#84CC16` | Track 4 (Melody/Bass), success states, online indicators |

### Functional Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Error Red** | `#EF4444` | Errors, destructive actions, validation failures |
| **Warning Amber** | `#F59E0B` | Warnings, upgrade prompts, limits |
| **Success Green** | `#22C55E` | Success confirmations, connected status |
| **Info Blue** | `#3B82F6` | Informational notices, help tips |

### Grid Cell States

| State | Color | Visual |
|-------|-------|--------|
| **Empty (off)** | `#1A1F30` | Subtle dark square with faint border |
| **Active (on) — Kick** | `#8B5CF6` with glow | Solid fill + subtle box-shadow glow |
| **Active (on) — Snare** | `#EC4899` with glow | Solid fill + subtle box-shadow glow |
| **Active (on) — Hi-Hat** | `#06B6D4` with glow | Solid fill + subtle box-shadow glow |
| **Active (on) — Melody** | `#84CC16` with glow | Solid fill + subtle box-shadow glow |
| **Playhead column** | White at 8% opacity | Column highlight sweeps left-to-right |
| **Hovered** | Current track color at 30% opacity | Shows which cell you're about to tap |

### CSS Variables (Tailwind @theme)

```css
@theme {
  /* Backgrounds */
  --color-bg-primary: #0B0E17;
  --color-bg-surface: #141824;
  --color-bg-elevated: #1A1F30;
  --color-border: #1E2336;
  --color-border-hover: #2A3050;

  /* Text */
  --color-text-muted: #6B7194;
  --color-text-body: #C8CDE0;
  --color-text-bright: #EEF0F6;

  /* Accents */
  --color-violet: #8B5CF6;
  --color-violet-hover: #7C3AED;
  --color-violet-glow: rgba(139, 92, 246, 0.3);
  --color-pink: #EC4899;
  --color-pink-glow: rgba(236, 72, 153, 0.3);
  --color-cyan: #06B6D4;
  --color-cyan-glow: rgba(6, 182, 212, 0.3);
  --color-lime: #84CC16;
  --color-lime-glow: rgba(132, 204, 22, 0.3);

  /* Functional */
  --color-error: #EF4444;
  --color-warning: #F59E0B;
  --color-success: #22C55E;

  /* Spacing */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-glow-violet: 0 0 20px rgba(139, 92, 246, 0.25);
  --shadow-glow-pink: 0 0 20px rgba(236, 72, 153, 0.25);
  --shadow-glow-cyan: 0 0 20px rgba(6, 182, 212, 0.25);
  --shadow-glow-lime: 0 0 20px rgba(132, 204, 22, 0.25);
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.4);

  /* Fonts */
  --font-sans: "Plus Jakarta Sans Variable", system-ui, sans-serif;
  --font-heading: "Outfit Variable", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;
}
```

---

## Typography

### Font Pairing

| Role | Font | Weight | Package |
|------|------|--------|---------|
| **Headings** | Outfit (Variable) | 600-800 | `@fontsource-variable/outfit` |
| **Body / UI** | Plus Jakarta Sans (Variable) | 400-700 | `@fontsource-variable/plus-jakarta-sans` |
| **Code / BPM / Counters** | JetBrains Mono (Variable) | 400-600 | `@fontsource-variable/jetbrains-mono` |

### Why This Pairing

- **Outfit** is geometric and modern with a friendly personality — perfect for headings in a game-like product. Wide, rounded letterforms feel playful but not childish.
- **Plus Jakarta Sans** is clean, highly legible, and has a slightly warmer feel than Inter — good for UI elements, descriptions, and body text.
- **JetBrains Mono** for the BPM display, step counters, room codes, and any data that benefits from tabular alignment.

### Type Scale

| Element | Font | Size | Weight | Color |
|---------|------|------|--------|-------|
| Page title | Outfit | 32px (2rem) | 800 | `--text-bright` |
| Section heading | Outfit | 24px (1.5rem) | 700 | `--text-bright` |
| Card title | Outfit | 18px (1.125rem) | 600 | `--text-bright` |
| Body text | Plus Jakarta Sans | 15px (0.9375rem) | 400 | `--text-body` |
| UI label | Plus Jakarta Sans | 13px (0.8125rem) | 500 | `--text-muted` |
| Caption / meta | Plus Jakarta Sans | 12px (0.75rem) | 400 | `--text-muted` |
| BPM / counters | JetBrains Mono | 20px (1.25rem) | 600 | `--violet` |
| Room code | JetBrains Mono | 16px (1rem) | 500 | `--text-bright` |

---

## Iconography

### Library: Lucide React

- Package: `lucide-react`
- Style: **Outline (stroke)** — consistent throughout the app
- Default size: `size-5` (20px) for UI elements, `size-4` (16px) for inline
- Color: inherits from `currentColor` — use Tailwind text color classes

### Icon Usage Map

| Context | Icon | Notes |
|---------|------|-------|
| Play | `Play` | Playback controls |
| Pause | `Pause` | Playback controls |
| Stop | `Square` | Playback controls |
| Volume | `Volume2` / `VolumeX` | Master volume, mute toggle |
| Save | `Save` | Save beat |
| Export / Download | `Download` | Export beat |
| Share | `Share2` | Share beat to social |
| Settings / Gear | `Settings` | User settings |
| Music / Kit | `Music` | Sound kit selector |
| Users / Multiplayer | `Users` | Jam rooms |
| Plus / Create | `Plus` | Create room, new beat |
| Trophy / Challenge | `Trophy` | Daily challenges |
| Flame / Streak | `Flame` | Challenge streak |
| Heart / Vote | `Heart` | Upvote beat |
| Shuffle / Remix | `Shuffle` | Remix a beat |
| Lock | `Lock` | Pro-only features |
| Crown | `Crown` | Pro/Creator badge |
| Copy | `Copy` | Copy room code |
| Link | `Link` | Share link |
| Trash | `Trash2` | Delete beat |
| Edit | `Pencil` | Edit beat name |
| Close | `X` | Close modal |
| Menu | `Menu` | Mobile hamburger |
| Search | `Search` | Search bar |
| Globe | `Globe` | Public room |
| Eye | `Eye` | View count |
| Clock | `Clock` | Time remaining |
| ChevronDown | `ChevronDown` | Dropdowns |
| User | `User` | Profile |
| LogIn | `LogIn` | Sign in |
| LogOut | `LogOut` | Sign out |

---

## Logo & Wordmark

### Concept

The BeatDrop logo is a **stylized sound wave / drop** combined with the grid concept. A raindrop shape made of small grid squares, with the bottom drop in the primary Electric Violet color, suggesting a beat "dropping."

### Wordmark

- Font: Outfit, weight 800
- "Beat" in `--text-bright` (#EEF0F6)
- "Drop" in `--violet` (#8B5CF6)
- Tracking: slightly tight (-0.02em)
- The "o" in "Drop" could be replaced with a tiny grid cell or sound wave

### Logo Mark (Icon)

A simplified 3×3 grid of dots/squares where the bottom-center square is a raindrop shape in Electric Violet. The grid represents the step sequencer; the drop represents "Beat Drop."

### Usage

- Navbar: Wordmark (logo mark + "BeatDrop" text)
- Favicon: Logo mark only (3×3 grid with violet drop)
- Social/export watermark: Logo mark + wordmark, small, corner-positioned

---

## Component Visual Styles

### Buttons

```
Primary:   bg-violet, text-white, hover:bg-violet-hover, shadow-glow-violet on hover
Secondary: bg-bg-surface, text-body, border-border, hover:border-violet, hover:text-bright
Ghost:     transparent, text-muted, hover:bg-bg-elevated, hover:text-body
Danger:    bg-error, text-white, hover:bg-red-600
```

- Border radius: `--radius-md` (10px)
- Padding: `px-5 py-2.5` (md), `px-4 py-2` (sm), `px-6 py-3` (lg)
- Transition: `transition-all duration-150`
- Focus ring: `ring-2 ring-violet ring-offset-2 ring-offset-bg-primary`

### Cards

```
Background: bg-bg-surface
Border: border-border (1px solid)
Border radius: --radius-lg (16px)
Shadow: shadow-card
Hover: border-border-hover, slight translateY(-2px)
Padding: p-5
```

### Modals

```
Overlay: bg-black/60 backdrop-blur-sm
Container: bg-bg-surface, border-border, radius-xl (24px), shadow-card
Max width: max-w-md (small), max-w-lg (medium), max-w-2xl (large)
Animation: fade in + scale from 95% to 100% (framer-motion)
```

### Input Fields

```
Background: bg-bg-elevated
Border: border-border, focus:border-violet
Text: text-bright
Placeholder: text-muted
Border radius: --radius-md (10px)
Padding: px-4 py-2.5
Focus: ring-2 ring-violet/30
```

### Step Sequencer Grid

```
Cell size: 48px × 48px (desktop), 36px × 36px (tablet), 28px × 28px (mobile)
Cell gap: 3px (desktop), 2px (mobile)
Cell radius: --radius-sm (6px)
Cell off: bg-bg-elevated, border(1px) border-border
Cell on: bg-[track-color], shadow-[track-glow]
Cell hover: bg-[track-color]/30
Cell tap animation: scale(0.9) → scale(1.05) → scale(1) with 150ms ease-out
Playhead: white column overlay at 8% opacity, sweeping left-to-right
Track label: text-[track-color], font-mono, text-xs
```

### Navigation Bar

```
Background: bg-bg-primary/80, backdrop-blur-xl
Border bottom: border-border
Height: 64px (desktop), 56px (mobile)
Position: sticky top-0
Logo left, nav center, auth right
Active link: text-violet, font-semibold
Inactive link: text-muted, hover:text-body
```

---

## Illustrations & Empty States

All empty states and special pages get **custom inline SVG illustrations** — never bare text.

### Style Guide for Illustrations

- **Style:** Geometric, minimal, using the accent color palette on dark backgrounds
- **Elements:** Grid patterns, sound waves, circles/drops in brand colors
- **No characters/people** — keep it abstract and geometric
- **Glow effects:** Use radial gradients and opacity layers for the neon aesthetic

### Required Illustrations

| Context | Description |
|---------|-------------|
| **No Beats (empty My Beats)** | A muted step sequencer grid with a single cell pulsing in violet — "Your first beat is waiting" |
| **Empty Community Feed** | Sound wave lines fading out — "No beats published yet. Be the first!" |
| **Empty Jam Room Browser** | Overlapping circles (like a Venn diagram of sound waves) — "No active rooms. Start one!" |
| **404 Page** | A broken/glitched grid with scattered cells — "Beat not found" |
| **Connection Lost** | Unplugged cable illustration with wave cutting off — "Reconnecting..." |
| **Challenge Complete** | Trophy with sound wave emanating from it — "Challenge submitted!" |
| **No Search Results** | Magnifying glass over silent wave — "No beats match your search" |

---

## Animations & Micro-Interactions

### Library: Framer Motion (`framer-motion`)

Use for page transitions, modals, and complex state changes. Use CSS transitions for simple hover/focus.

### Key Animations

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| **Grid cell tap** | Scale 1 → 0.9 → 1.05 → 1 | 150ms | ease-out |
| **Grid cell on** | Opacity 0 → 1 + glow appear | 100ms | ease-in |
| **Grid cell off** | Opacity 1 → 0 + glow fade | 100ms | ease-out |
| **Playhead sweep** | translateX 0% → 100% per beat | BPM-based | linear |
| **Modal open** | Opacity 0 + scale(0.95) → opacity 1 + scale(1) | 200ms | ease-out |
| **Modal close** | Reverse of open | 150ms | ease-in |
| **Page transition** | Opacity 0 + translateY(8px) → opacity 1 + translateY(0) | 250ms | ease-out |
| **Card hover** | translateY(0) → translateY(-2px) + border color change | 150ms | ease |
| **Button hover glow** | box-shadow none → shadow-glow-[color] | 200ms | ease |
| **Player join room** | Slide in from right + fade | 300ms | spring(0.6) |
| **Vote animation** | Scale 1 → 1.3 → 1 + color change | 300ms | spring(0.5) |
| **Streak flame** | Subtle flicker/pulse loop | 2s | infinite ease-in-out |
| **Loading skeleton** | Shimmer gradient sweep L→R | 1.5s | infinite linear |
| **Beat card play** | Waveform bars animate to audio | continuous | synced to audio |
| **Cookie banner** | Slide up from bottom | 300ms | ease-out |

### Playhead Glow Effect

The playhead column should have a subtle glow trail — the column it just passed has a fading glow (opacity 0.04) that decays over 2-3 columns, creating a "trailing light" effect as it sweeps across the grid.

---

## Responsive Breakpoints

| Breakpoint | Width | Grid Layout | Navigation |
|------------|-------|-------------|------------|
| **Mobile** | < 640px | 4×16 grid (28px cells), controls below grid | Hamburger menu, bottom nav bar |
| **Tablet** | 640-1024px | 4×16 grid (36px cells), controls beside grid | Top nav, collapsible sidebar |
| **Desktop** | > 1024px | 4×16 grid (48px cells), full sidebar + controls | Full top nav with all links |

### Mobile-Specific Adaptations

- Grid is full-width with horizontal scroll if needed (but 28px × 16 = 448px fits most phones)
- Playback controls in a sticky bottom bar
- Jam room chat as a slide-up panel (not always visible)
- Single-column feed layout
- Bottom navigation: Make, Explore, Jam, Challenges, Profile

### Desktop-Specific Adaptations

- Left sidebar: navigation + saved beats
- Center: main content (grid, feed, etc.)
- Right sidebar: context panel (room info, chat, kit browser)
- Keyboard shortcuts visible on hover (tooltips)

---

## Dark Mode

BeatDrop is **dark-only** by design. The dark aesthetic is integral to the brand identity (neon on dark = music visualizer feel). A light mode would undermine the visual identity and require a complete redesign of the glow effects.

No light mode toggle needed.

---

## Spacing Scale

Use Tailwind's default spacing scale consistently:

| Token | Value | Usage |
|-------|-------|-------|
| `1` | 4px | Tight gaps, icon-to-text |
| `2` | 8px | Between related elements |
| `3` | 12px | Section padding (small) |
| `4` | 16px | Standard padding, card internal |
| `5` | 20px | Card padding |
| `6` | 24px | Section gaps |
| `8` | 32px | Page section spacing |
| `12` | 48px | Major section breaks |
| `16` | 64px | Page-level vertical rhythm |
