# SoundShelf — Visual Design Direction

## Design Concept: "Lo-Fi Sanctuary"

SoundShelf should feel like a **cozy, late-night digital space** — the visual equivalent of looking through a rain-streaked window at a warmly-lit café. The aesthetic is inspired by lo-fi hip-hop cover art, Ghibli rain scenes, and the calm warmth of a fireplace at night. It should feel **personal, warm, and slightly moody** — not sterile, not corporate.

**Mood board references:**
- Lofi.co (clean dark base, but our community layer sets us apart)
- Notion's calm simplicity
- Linear's dark mode precision
- Lo-fi hip-hop YouTube thumbnails (warm, illustrative, cozy)
- Dark-mode aesthetic apps: Obsidian, Bear, Raycast

---

## Color Palette

### Primary: Deep Slate (Background)
- `--slate-950: #0A0F1E` — darkest, main app background
- `--slate-900: #0F172A` — cards and panels
- `--slate-800: #1E293B` — elevated surfaces, borders
- `--slate-700: #334155` — input borders, muted dividers

### Accent: Amber Glow (Brand Color)
- `--amber-500: #F59E0B` — primary interactive, CTA buttons, active states, brand logo
- `--amber-400: #FBBF24` — hover states, highlights
- `--amber-300: #FCD34D` — text accents on dark backgrounds
- `--amber-900/20: rgba(120, 53, 15, 0.2)` — amber glow background for cards

### Text
- `--text-primary: #F8FAFC` — headings and primary content
- `--text-secondary: #94A3B8` — labels, secondary descriptions
- `--text-muted: #475569` — placeholder text, timestamps

### Accent Tones (Sound Category Colors)
- Rain / water: `#60A5FA` (soft blue — sky-200)
- Fire / warmth: `#FB923C` (warm orange — orange-400)
- Nature: `#4ADE80` (leaf green — green-400)
- Urban: `#A78BFA` (city purple — violet-400)
- Noise: `#94A3B8` (neutral grey)
- Lo-fi music: `--amber-400` (warm amber — matches brand)

### Status Colors
- Success: `#22C55E`
- Error: `#EF4444`
- Warning: `#F59E0B`

---

## Typography

### Heading Font: **Space Grotesk** (Google Fonts)
- `@fontsource/space-grotesk`
- Character: Geometric, modern, slightly techy — fits the developer + student audience
- Use for: Page titles, shelf names, section headers, the logo wordmark
- Weights used: 400 (regular), 500 (medium), 700 (bold)

### Body Font: **Inter** (Google Fonts)
- `@fontsource/inter`
- Character: Clean, ultra-readable, universally loved for UI
- Use for: Body copy, labels, UI controls, descriptions
- Weights used: 400 (regular), 500 (medium), 600 (semibold)

### Monospace: **JetBrains Mono** (Google Fonts)
- `@fontsource/jetbrains-mono`
- Use for: Play counts, timer display, volume percentages, technical metadata
- Single weight: 400

### Type Scale (Tailwind)
```
text-xs:   0.75rem  (12px) — timestamps, tags
text-sm:   0.875rem (14px) — secondary labels, captions
text-base: 1rem     (16px) — body text
text-lg:   1.125rem (18px) — card titles, strong labels
text-xl:   1.25rem  (20px) — section headers
text-2xl:  1.5rem   (24px) — page subtitles
text-3xl:  1.875rem (30px) — page titles
text-5xl:  3rem     (48px) — hero headline (landing page)
```

---

## Iconography

**Library:** Lucide React (`lucide-react`) — outline style, consistent 24px stroke-width-1.5

Key icons used:
- Sound types: `CloudRain`, `Flame`, `Wind`, `Coffee`, `Keyboard`, `Waves`, `Volume2`, `Music`
- UI controls: `Play`, `Pause`, `Square` (stop), `Volume1`, `VolumeX`, `Sliders`
- Actions: `Bookmark`, `Share2`, `Copy`, `ExternalLink`, `Plus`, `Trash2`, `Settings`
- Navigation: `Home`, `Compass`, `LayoutGrid`, `User`, `LogOut`, `LogIn`
- Pro: `Zap` (lightning for Pro badge), `Crown`, `Lock`
- Status: `CheckCircle`, `AlertCircle`, `Wifi`, `WifiOff`

**Never use emoji** as icons or decorations — this is a hard rule.

---

## Illustration System

All illustrations are **custom inline SVG components** — React components returning `<svg>`.

### Logo: `SoundShelfLogo.tsx`
- Wordmark: "SoundShelf" in Space Grotesk Bold
- Icon: A stylized waveform icon (3 sound bars of varying height) with a subtle amber glow
- Sizes: full logo (text + icon), icon-only for favicon/small spaces
- Color: Amber `#F59E0B` icon + white text on dark background

### Hero Illustration: `HeroMixer.tsx`
- An isometric-style or flat illustration of a mixer/soundboard with glowing controls
- Warm amber and soft blue glow effects (CSS filter: drop-shadow)
- Subtle animated "pulse" on the waveform bars (CSS @keyframes)
- Should feel like looking into a cozy control room at night

### Empty State: `EmptyShelves.tsx`
- For user dashboard with no saved shelves
- Illustration: A minimalist bookshelf with no books (just empty shelf slats)
- Caption: "Your shelf is empty. Mix something and save it here."

### Community Empty State: `EmptyCommunity.tsx`
- For community feed with no results
- A small ear/headphone icon with a "shh" motif
- Caption: "Nothing playing in the community yet. Be the first to share."

### 404 Page: `NotFound.tsx`
- Illustration: A broken vinyl record or disconnected headphone
- "404 — Silence Found" headline
- Subtext: "This page doesn't exist, but your perfect mix is just one click away."
- CTA: [Back to mixer]

### Offline State: `OfflineMode.tsx`
- Illustration: A phone/laptop in a cozy corner with "disconnected" visual
- Reassuring: "Playing from cache — you're offline but still in the zone."

---

## Component Aesthetic

### Sound Cards (Main Mixer)
- Dark card: `bg-slate-900` border `border-slate-700/50`
- Hover: subtle glow border in the sound's category color (`border-blue-500/40` for rain)
- Active/playing: animated ring pulse + category color accent left border
- Volume slider: custom styled range input with amber thumb, dark track, filled track in category color
- Dimensions: ~160×180px on desktop, full-width on mobile

### Shelf Cards (Community Feed)
- Dark card with slight rounded corners (`rounded-xl`)
- Sound type icon chips (small, colored dots with sound name)
- Play count in JetBrains Mono
- Creator avatar (initials-based color avatar, no photos required)
- Hover: lift effect (`hover:translate-y-[-2px]`) + shadow

### Volume Sliders
- Custom CSS: `appearance-none`, amber thumb, dark track, filled track shows mix level
- Touch-friendly: 44px minimum touch target
- Smooth transitions: `transition: all 150ms ease`

### Buttons
- Primary: `bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400` — amber fill
- Secondary: `border border-slate-700 text-slate-200 hover:border-slate-500` — ghost
- Destructive: `text-red-400 hover:bg-red-950/30` — low-key danger
- All buttons: `rounded-lg px-4 py-2 transition-all duration-150`

### Modals / Overlays
- Background: `bg-slate-950/80 backdrop-blur-sm`
- Modal card: `bg-slate-900 border border-slate-700/50 rounded-2xl`
- Framer Motion: slide up from bottom on mobile, fade + scale on desktop

---

## Motion & Animation

**Library:** Framer Motion (`framer-motion`)

### Principles
- **Purposeful:** Every animation communicates state change — not decoration for its own sake
- **Fast:** 150–250ms for micro-interactions, 300–400ms for page transitions
- **Lo-fi vibes:** Easing should feel relaxed (`ease: [0.25, 0.1, 0.25, 1]`) not bouncy

### Key Animations
1. **Sound card activation** — playing cards pulse with a subtle outer ring glow (CSS `@keyframes` + Framer scale: 1 → 1.02)
2. **Waveform visualization** — animated bars on each active sound card (CSS @keyframes, 3 bars with different durations — 0.8s, 1.1s, 0.9s)
3. **Volume slider** — immediate visual feedback as filled track percentage updates
4. **Shelf cards on feed** — staggered fade-in on load (`staggerChildren: 0.05`)
5. **Save shelf modal** — slide up from bottom with spring easing
6. **Page transitions** — cross-fade between routes via AnimatePresence
7. **Success states** — scale bounce (0.8 → 1.05 → 1.0) for saved shelf confirmation

### Reduced Motion
Always respect `prefers-reduced-motion: reduce` — disable all non-essential animations.

---

## Dark Mode

The app is **dark mode only**. There is no light mode for the MVP. The dark aesthetic is intentional — it matches the product personality (cozy, late-night, lo-fi). A toggleable light mode can be added post-launch.

Background color `#0A0F1E` is dark enough to be easy on eyes during long sessions.

---

## Tailwind Config Extensions

```js
theme: {
  extend: {
    colors: {
      'shelf': {
        950: '#0A0F1E',
        900: '#0F172A',
        800: '#1E293B',
        700: '#334155',
      },
      'amber': { /* use default Tailwind amber */ },
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      display: ['Space Grotesk', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
    animation: {
      'waveform': 'waveform 0.8s ease-in-out infinite alternate',
      'pulse-ring': 'pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite',
    },
    keyframes: {
      waveform: {
        '0%': { height: '30%' },
        '100%': { height: '100%' },
      },
      'pulse-ring': {
        '0%': { transform: 'scale(0.95)', opacity: '0.7' },
        '100%': { transform: 'scale(1.05)', opacity: '0' },
      },
    },
  },
},
```

---

## Overall Aesthetic Summary

| Attribute | Value |
|-----------|-------|
| Mode | Dark only |
| Vibe | Cozy lo-fi sanctuary, warm night energy |
| Primary action color | Amber `#F59E0B` |
| Background | Deep navy-slate `#0A0F1E` |
| Typography | Space Grotesk (headings) + Inter (body) |
| Icons | Lucide React, outline style |
| Motion | Purposeful, 150–300ms, Framer Motion |
| Border radius | `rounded-xl` (16px) for cards, `rounded-lg` (8px) for buttons |
| Illustration style | Flat + subtle glow effects, custom SVG |
| Design reference | Lofi.co + Linear + Obsidian |
