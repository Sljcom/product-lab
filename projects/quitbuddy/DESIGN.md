# QuitBuddy — Design Direction

## Visual Identity Summary

QuitBuddy should feel like a **calm, human, supportive friend** — not a clinical app, not a gamified productivity tool. The visual language communicates: "You're not alone. This is a safe, private space. We believe in you."

**Mood words:** Warm. Supportive. Human. Calm. Trustworthy. Non-clinical. Inviting.

**What we are NOT:** I Am Sober (clinical, recovery-app aesthetic), Smoke Free (too health-tracker-y, cold), Habitica (too gamified and childish), generic SaaS (cold, impersonal).

---

## Design Inspiration

1. **Calm (app)** — Soft gradients, rounded elements, breathing room. Feels safe and non-threatening.
2. **Day One (journal app)** — Warm, personal, not a utility tool. Feels like a thoughtful companion.
3. **Notion's onboarding pages** — Clean, human copy, whitespace-heavy, relatable illustrations.
4. **Headspace** — The brand has warmth and personality. Uses rounded shapes and soft palettes effectively.

---

## Color Palette

### Primary Brand Colors

```
Forest Sage (primary — trust, calm, growth):
  #4A7C59 — primary buttons, CTAs, streak number, active states

Warm Sand (background — inviting, not clinical):
  #FAF7F2 — main background

Soft White (card background):
  #FFFFFF — cards, modals, input backgrounds

Deep Charcoal (text — readable, warm):
  #2D3142 — headings, body text (avoids pure black — softer)

Warm Stone (secondary text):
  #7A7F88 — metadata, timestamps, secondary labels

Blush Rose (crisis/warning — warm, not alarming):
  #E8766A — crisis button, alert states (not red — red is panic; blush is urgent but not frightening)
```

### Accent Colors (for milestones + states)

```
Golden Wheat (milestone badges — celebratory):
  #F5C842 — badge backgrounds, milestone numbers

Mist Blue (group feed accent):
  #6B9FCC — group post reactions, "fist bump" accent

Soft Lavender (Pro tier accent):
  #9B89C4 — Pro badge, upgrade CTAs
```

### Color Usage Rules
- Never use pure black (#000000) — use Deep Charcoal (#2D3142)
- Background is always Warm Sand (#FAF7F2) — never pure white
- Crisis button is always Blush Rose — testing showed red caused anxiety in target users
- Streaks displayed in Forest Sage — reinforces "growth" psychological association

---

## Typography

### Font Pairing

**Heading font:** "Fraunces" (Google Fonts — variable, serif, warm, humanist)
- Personality: Literary, warm, trustworthy. Not a slab serif (clinical). Not a display font (frivolous).
- Use for: Page titles, milestone numbers, streak counter, hero text
- Weight: 300 (light) for large numbers, 500 (medium) for headings

**Body font:** "Inter" (Google Fonts — neutral, legible, modern)
- Personality: Clean, legible, unpretentious. Works at 14-16px on mobile.
- Use for: UI labels, post text, buttons, navigation, body copy
- Weight: 400 (regular) for body, 600 (semi-bold) for UI labels

### Type Hierarchy
- Page title (Fraunces 300): 32-40px
- Section heading (Fraunces 500): 20-24px
- Streak number (Fraunces 300): 72-96px (dominant visual on home screen)
- Body text (Inter 400): 16px
- UI labels (Inter 600): 13-14px, uppercase letter-spacing 0.05em
- Metadata/timestamps (Inter 400): 12px, Warm Stone color

---

## Iconography

**Library:** Lucide React (default) — thin, consistent, humanist line icons
**Style:** Always use stroke icons (not filled) — filled feels heavier and more aggressive
**Stroke weight:** 1.5px — matches Lucide default
**Size:** 20-24px for UI icons; 16px for inline icons

**Key icons:**
- Streak: `flame` (not fire — friendlier)
- Crisis button: `alert-circle` (not siren/alarm — calmer)
- Group: `users`
- Check-in: `check-square`
- Milestone: `award`
- Settings: `settings`
- Share: `share-2`
- Pro: `sparkles`

**No emojis** in UI chrome — text posts can contain emojis (user-generated content), but UI itself uses Lucide icons exclusively.

---

## Illustration Style

### Custom Illustrations Needed
1. **Empty state — No group yet:** A figure sitting quietly, looking at a phone, with soft light around them. Message: "Your group is waiting — join one now."
2. **Error page (404):** A path in fog — the road continues even when you can't see ahead. Warm and non-alarming.
3. **Milestone celebrations:** Abstract geometric shapes that "explode" outward in milestone colors (gold, sage, rose)
4. **Onboarding hero:** Abstract figures in a small circle, hands-in, together but faceless (privacy-first visual metaphor)
5. **Crisis page:** A single candle in darkness — warmth in difficulty

**Illustration style:** Flat vector, soft gradients, no hard outlines. Characters are abstract shapes (no detailed facial features — preserves anonymity metaphor and avoids uncanny valley). Color palette matches brand.

**SVG components:** Build as React components for easy reuse and theming.

---

## Component Design Patterns

### Streak Counter
```
┌─────────────────────────────┐
│         DAY 23              │  <- Fraunces 300, 96px, Forest Sage
│     SUGAR FREE              │  <- Inter 600, 14px, uppercase, Warm Stone
│  ☐ Check in today           │  <- CTA when not yet checked in
└─────────────────────────────┘
```

### Group Post Card
```
┌────────────────────────────────────┐
│ [geometric avatar]  @QuietOak      │
│ 2 hours ago · Nicotine             │
│                                    │
│ Day 12 and a work event tonight.   │
│ Bringing sparkling water.          │
│ Wish me luck 🤞                    │
│                                    │
│ 🤜 4   ❤️ 3   💪 7  [Reply]      │
└────────────────────────────────────┘
```

### Crisis Button
```
┌──────────────────────────────────┐
│  ⚠  I'm struggling right now    │  <- Blush Rose background, always visible
└──────────────────────────────────┘
```
Placement: Fixed at bottom of group feed; never dismissible; not a FAB (too prominent) but not hidden.

### Milestone Badge
```
┌─────────────────────────┐
│     [golden circle]     │
│       🏅 30 DAYS        │
│    Sugar Free Champion  │
│  [Share] [Close]        │
└─────────────────────────┘
```

---

## Motion & Micro-interactions

- **Streak increment:** Number rolls upward (+1 animation on successful daily check-in)
- **Check-in button:** Press ripple effect in Forest Sage; transforms to checkmark after post
- **Crisis button:** Subtle pulse animation (CSS, low intensity) — indicates it's always "live"
- **Milestone badge reveal:** Scale in + fade up (framer-motion); confetti particles (CSS)
- **Group post appear:** Slide up + fade in when new post arrives (Supabase Realtime)
- **Page transitions:** Fade + slight upward translate (consistent across all pages)

**Performance note:** All animations < 300ms. Respect `prefers-reduced-motion`.

---

## Accessibility

- All interactive elements: minimum 44×44px touch target
- Color contrast: Minimum 4.5:1 for body text, 3:1 for large text (WCAG AA)
- Focus rings: Forest Sage 2px outline on all keyboard-focusable elements
- Screen reader text for icon-only buttons
- ARIA labels on streak counter, crisis button, group posts
- No autoplay animations without user initiation

---

## Mobile-First Design Notes

- Primary use case: phone, often at night or in stressful moments
- Large touch targets everywhere — user may be anxious/trembling when crisis is triggered
- Minimal cognitive load on screens during crisis flow (single action per screen)
- Bottom navigation bar (not top hamburger) — reachable with thumbs
- Font size minimum 16px on mobile (prevents iOS zoom on input focus)
