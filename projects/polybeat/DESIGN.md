# PolyBeat — Visual Design Direction

## Aesthetic Vision

**Core aesthetic:** Dark, geometric, rhythmic — like the inside of a synthesizer visualized. Think Tron Legacy meets a music visualizer. Clean, modern, minimal UI with neon accents that pulse to the rhythm. Every visual element should feel like it's alive and breathing with the beat.

**Design references:**
- **Rhythm Doctor** — minimal UI, strong visual feedback, clean read
- **Geometry Dash** — geometric shapes, neon trails, dark backgrounds
- **Spotify's Wrapped** — bold dark-mode design, data visualization as art
- **Wordle's score sharing** — simple, iconic, instantly recognizable grid pattern

**Overall feel:** Premium, polished, alive. Not a toy — a precision instrument that happens to be a game. Dark backgrounds make the neon elements pop. Animations are smooth and purposeful, never gratuitous.

---

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Void** | `#0A0A0F` | Primary background — near-black with blue undertone |
| **Surface** | `#12121A` | Cards, modals, elevated surfaces |
| **Surface Light** | `#1A1A2E` | Hover states, secondary surfaces |
| **Border** | `#2A2A3E` | Subtle borders, dividers |

### Accent Colors (Neon)

| Name | Hex | Usage |
|------|-----|-------|
| **Cyan Beat** | `#00F5FF` | Primary accent — CTAs, active states, Lane 1 notes |
| **Magenta Pulse** | `#FF00E5` | Secondary accent — highlights, Lane 2 notes |
| **Lime Drop** | `#ADFF2F` | Success states, Perfect hits, combo flames |
| **Solar Flare** | `#FF6B35` | Lane 3 notes, warning states |
| **Violet Wave** | `#8B5CF6` | Lane 4 notes, Pro badge, special elements |

### Feedback Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Perfect** | `#ADFF2F` | Perfect hit text + flash |
| **Great** | `#00F5FF` | Great hit text + flash |
| **Good** | `#FF6B35` | Good hit text + flash |
| **Miss** | `#FF2D55` | Miss text, error states |

### Text Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Text Primary** | `#F0F0F5` | Headlines, primary text |
| **Text Secondary** | `#8888A0` | Body text, descriptions |
| **Text Muted** | `#555570` | Labels, captions, disabled text |

### Gradients

| Name | Colors | Usage |
|------|--------|-------|
| **Neon Glow** | `#00F5FF → #FF00E5` | Hero elements, logo glow, score card accent |
| **Beat Pulse** | `#8B5CF6 → #00F5FF` | Progress bars, loading states |
| **Fire Combo** | `#FF6B35 → #FF2D55` | High combo indicator (20+) |

---

## Typography

### Font Pairing

| Role | Font | Weight | Source |
|------|------|--------|--------|
| **Display / Logo** | **Orbitron** | Bold (700), Black (900) | `@fontsource/orbitron` |
| **Headings** | **Space Grotesk** | Medium (500), Bold (700) | `@fontsource/space-grotesk` |
| **Body** | **Inter** | Regular (400), Medium (500) | `@fontsource/inter` |
| **Monospace (scores, seeds, stats)** | **JetBrains Mono** | Regular (400), Bold (700) | `@fontsource/jetbrains-mono` |

**Why these fonts:**
- **Orbitron** — futuristic, geometric, perfect for a game logo. Strong sci-fi identity without being illegible.
- **Space Grotesk** — modern geometric sans-serif with personality. More distinctive than Inter for headings while staying clean.
- **Inter** — the gold standard for UI body text. Excellent readability at all sizes.
- **JetBrains Mono** — crisp monospace for numbers, seed codes, and stats. Makes data feel precise.

### Type Scale

| Level | Size | Font | Weight | Line Height | Usage |
|-------|------|------|--------|-------------|-------|
| Display | 48px / 3rem | Orbitron | 900 | 1.1 | Logo, hero headline |
| H1 | 36px / 2.25rem | Space Grotesk | 700 | 1.2 | Page titles |
| H2 | 24px / 1.5rem | Space Grotesk | 700 | 1.3 | Section headers |
| H3 | 20px / 1.25rem | Space Grotesk | 500 | 1.4 | Card titles |
| Body | 16px / 1rem | Inter | 400 | 1.6 | Paragraph text |
| Body Small | 14px / 0.875rem | Inter | 400 | 1.5 | Descriptions, captions |
| Label | 12px / 0.75rem | Inter | 500 | 1.4 | Tags, badges, labels |
| Mono | 16px / 1rem | JetBrains Mono | 400 | 1.5 | Scores, seeds, stats |
| Mono Large | 32px / 2rem | JetBrains Mono | 700 | 1.2 | Score display, countdown |

---

## Icon Style

- **Library:** Lucide React (`lucide-react`)
- **Style:** Outline (stroke width 1.5-2px), consistent with the geometric aesthetic
- **Color:** Text Secondary (`#8888A0`) for inactive, Cyan Beat (`#00F5FF`) for active/interactive
- **Size:** 20px for inline, 24px for buttons, 32px for feature icons
- **No emojis ever** — strictly icon library icons and custom SVGs

### Key Icons Needed
| Icon | Lucide Name | Context |
|------|-------------|---------|
| Play | `Play` | Play button, start game |
| Calendar | `CalendarDays` | Daily challenge |
| Share | `Share2` | Share score |
| Trophy | `Trophy` | Leaderboard |
| Settings | `Settings` | Sound/game settings |
| Hash | `Hash` | Seed code input |
| Zap | `Zap` | Quick play mode |
| Music | `Music` | Audio settings |
| Volume | `Volume2` | Volume control |
| Keyboard | `Keyboard` | Controls reference |
| ChevronRight | `ChevronRight` | Navigation |
| ArrowLeft | `ArrowLeft` | Back |
| Copy | `Copy` | Copy seed/score |
| Shield | `Shield` | Privacy |

---

## Custom SVG Illustrations

### Required Custom SVGs

1. **Logo / Wordmark** — "POLYBEAT" in Orbitron with geometric accents. A stylized waveform integrated into the letterforms. Neon gradient glow effect.

2. **Hero Illustration** — Animated geometric shapes (diamonds, hexagons, circles) connected by thin lines, pulsing subtly. Represents the "polyrhythmic" nature of the game.

3. **Empty Leaderboard** — A podium with geometric shapes instead of people, muted colors, "Be the first to play today's challenge" text.

4. **404 Page** — A broken rhythm pattern — notes falling off the lane into a void. "Lost the beat?" headline.

5. **Score Card Template** — Dark card with geometric border pattern, space for stats, PolyBeat branding, and a procedurally-generated performance visualization (accuracy curve rendered as a geometric wave).

6. **Loading State** — Pulsing concentric rings expanding outward from center, like a sound wave.

---

## Gameplay Visual Design

### Lane Design
- Lanes are vertical tracks with subtle gradient borders (bottom brighter, fading up)
- Lane background: barely visible (`#12121A` with 50% opacity)
- Active lane (when pressed): brief flash of lane's accent color
- Hit zone at bottom: pulsing horizontal line in Cyan Beat

### Note Design
- Notes are geometric shapes: diamonds (lane 1), circles (lane 2), squares (lane 3), hexagons (lane 4)
- Each lane has its own color from the accent palette
- Notes have subtle glow/shadow matching their color
- Notes grow slightly as they approach the hit zone (depth effect)
- On hit: shape explodes into particles matching its color

### Hit Feedback
- **Perfect:** Large green flash + "PERFECT" text scales up and fades + screen edge briefly flashes green
- **Great:** Medium cyan flash + "GREAT" text
- **Good:** Small orange flash + "GOOD" text
- **Miss:** Red X mark + brief screen shake (subtle)
- **Combo:** Counter pulses on each hit. At 10+ combo, a flame effect appears around the counter. At 20+, the flame changes to fire gradient.

### Background
- Deep void color with subtle animated particles (tiny dots drifting slowly)
- Background pulses slightly with the beat (barely perceptible brightness change)
- At high combos, background gets subtle color tinting matching the current neon accent

---

## Animation Guidelines

### Transitions
- Page transitions: fade + slight upward slide (200ms, ease-out)
- Card appearances: scale from 0.95 to 1.0 with opacity 0→1 (150ms)
- Button hover: slight scale up (1.02) + accent color glow increase
- Use `framer-motion` for page-level transitions and complex sequences
- Use CSS transitions for simple hover/focus states

### Micro-interactions
- Button press: scale down to 0.98 briefly
- Score counter: animated number incrementing (typewriter style)
- Combo counter: bounce effect on increment
- Difficulty pill: smooth background color transition on selection
- Copy button: brief checkmark animation on success

### Performance
- All game canvas animations at 60fps via requestAnimationFrame
- UI animations via CSS transforms (GPU-accelerated)
- No layout-triggering animations (no animating width/height/top/left)
- Reduced motion: respect `prefers-reduced-motion` media query — disable particles, screen shakes, and background pulses

---

## Responsive Breakpoints

| Breakpoint | Target | Layout Changes |
|-----------|--------|----------------|
| < 480px | Phone portrait | Single column, touch lanes full width, compact HUD |
| 480-768px | Phone landscape / small tablet | Game canvas centered, stats below |
| 768-1024px | Tablet | Side panels appear for stats/leaderboard |
| > 1024px | Desktop | Full layout with keyboard controls indicator |

### Mobile-Specific
- Touch targets minimum 44x44px
- Lanes span full viewport width with generous tap zones
- Swipe gestures disabled (prevent accidental navigation)
- No hover states on mobile — use active/pressed states
- Safe area padding for notched phones

---

## Dark Mode

PolyBeat is **dark-mode only**. The entire visual identity is built around dark backgrounds with neon accents. There is no light mode — it would fundamentally break the aesthetic and gameplay readability (notes need to be visible against the background).

---

## Score Card Design

The shareable score card is a key viral element. It must be:
- **Instantly recognizable** — PolyBeat branding visible at a glance
- **Beautiful enough to share** — people should want to post it
- **Information-dense but clean** — accuracy, combo, grade, seed, date, rank
- **Fixed aspect ratio** — 1200x630px (optimal for Twitter/Discord embeds)

### Card Layout
```
┌─────────────────────────────────────┐
│  POLYBEAT          Daily #47        │
│  ─────────────────────────          │
│                                     │
│     [Geometric Performance Art]     │
│     (unique pattern per play)       │
│                                     │
│  ┌──────┐ ┌──────┐ ┌──────┐       │
│  │ 87.3%│ │  x47 │ │  A   │       │
│  │ ACC  │ │COMBO │ │GRADE │       │
│  └──────┘ └──────┘ └──────┘       │
│                                     │
│  Seed: #4829371  │  Medium         │
│  polybeat.app                       │
└─────────────────────────────────────┘
```
