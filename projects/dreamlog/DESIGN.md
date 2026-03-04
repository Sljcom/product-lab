# Visual Design: DreamLog

## Aesthetic & Mood
- **Personality:** Calm, warm, personal, reassuring. A sleep app should feel like a cozy evening ritual — not clinical or data-heavy. Think "beautiful gratitude journal meets gentle health tool."
- **Inspiration:**
  1. **Headspace** — Warm colors, rounded shapes, friendly illustrations, calming UI
  2. **Daylio** — Quick-entry interface, mood-based color coding, minimal friction
  3. **Bear (notes app)** — Clean typography, focus on content, beautiful simplicity
- **Target feeling:** Users should feel *calm* and *hopeful* when opening DreamLog. Not anxious about sleep data. Not overwhelmed by charts. Gentle guidance toward better sleep.

## Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Deep Lavender | #7C3AED | Main CTAs, active states, brand accent, premium badges |
| Primary Light | Soft Lavender | #A78BFA | Hover states, gentle highlights, chart accents |
| Primary Dark | Rich Violet | #5B21B6 | Active/pressed states, emphasis text |
| Secondary | Soft Teal | #14B8A6 | Secondary actions, positive correlations, good sleep |
| Accent | Warm Peach | #FB923C | Notifications, streaks, gentle alerts |
| Accent Rose | Soft Rose | #F472B6 | Negative correlations, low sleep scores, gentle warnings |
| Background | Night | #0F172A | Primary background (dark mode default) |
| Background Light | Cream | #FFFBF5 | Light mode background — warm, not harsh white |
| Surface | Dusk | #1E293B | Cards, panels (dark mode) |
| Surface Light | Warm White | #FFFFFF | Cards (light mode) |
| Text Primary | Moonlight | #F1F5F9 | Body text (dark mode) |
| Text Primary Light | Charcoal | #1E293B | Body text (light mode) |
| Text Secondary | Mist | #94A3B8 | Supporting text, timestamps, labels |
| Success | Mint | #34D399 | Good sleep scores (8-10), positive habits |
| Warning | Amber | #FBBF24 | Medium sleep scores (5-7), moderate correlation |
| Error | Coral | #FB7185 | Poor sleep scores (1-4), negative habits |

**Theme notes:**
- **Dark mode is default** — a sleep app should be easy on the eyes. Most users will interact with this at bedtime or early morning.
- Light mode available as opt-in (warm cream background, not pure white).
- Sleep quality scores color-code: green (8-10), amber (5-7), coral (1-4).

## Typography

- **Heading Font:** **Nunito** — Rounded, friendly, warm. Perfect for a health/wellness app. Not clinical like Inter. Feels personal and approachable.
- **Body Font:** **Nunito** — Same family for consistency. Variable weight provides clean hierarchy.
- **Mono Font:** Not needed — this isn't a developer tool. Numbers use Nunito tabular numerals.
- **Installation:** `npm install @fontsource-variable/nunito`
- **Type Scale:**
  - Page title: 28px / font-bold / tracking-tight
  - Section heading: 22px / font-semibold
  - Card title: 18px / font-semibold
  - Body: 16px / font-normal / leading-relaxed
  - Small/caption: 14px / font-normal
  - Label: 12px / font-medium / uppercase tracking-wide

## Iconography

- **Library:** `lucide-react` — consistent with other projects, clean line icons
- **Style:** Outline (strokeWidth 2) — slightly bolder than ShipLog for warmth
- **Size conventions:**
  - sm: 16px — inline labels
  - md: 20px — buttons, list items, nav
  - lg: 24px — section headers, feature highlights
  - xl: 32px — empty states, onboarding
- **Key icons:**
  - Moon, Sun, Sunrise — sleep/wake concepts
  - Coffee, Wine, Dumbbell — habit categories
  - Brain, Sparkles — AI insights
  - TrendingUp, TrendingDown — sleep trends
  - BarChart3, LineChart — data visualization
  - Bell, BellOff — reminders
  - Shield, Lock — privacy messaging
  - Download, Share2 — export/share
  - Settings, User — account

## Visual Elements

- **Logo:** A crescent moon integrated with a subtle wave/journal line. Simple geometric shape. Works at 16px (favicon) and 48px (nav). Wordmark "DreamLog" in Nunito Bold with "Dream" in lavender and "Log" in teal.

- **Illustrations:** Soft, abstract, blob-like shapes with gradients. Think: floating clouds, gentle waves, abstract sleep patterns. NOT realistic people or scenes. Style: organic shapes with soft lavender/teal gradients.
  - Onboarding: Floating clouds/stars with crescent moon — welcoming, magical
  - Empty state (no data): Gently swaying night sky with moon — "Your sleep story starts here"
  - Insight unlock (14 days): Sparkles revealing a pattern — "Your first insight is ready!"
  - Good sleep celebration: Gentle sunrise gradient — encouraging

- **Border radius:** `rounded-2xl` (16px) for cards and containers (softer, rounder feel), `rounded-xl` (12px) for buttons, `rounded-full` for avatars, badges, sliders

- **Shadows:** 
  - Dark mode: Soft glow — `shadow-[0_0_20px_rgba(124,58,237,0.1)]` for primary elements
  - Light mode: Warm subtle — `shadow-md` with warm tint

- **Spacing:** Generous — 32px between sections, 20px between items, 12px between related elements. App should feel spacious and breathable, not cramped.

## Charts & Data Visualization

- **Sleep quality chart:** Smooth area chart (not sharp line). Gradient fill from primary to transparent. Points highlighted on each day.
- **Habit correlation bars:** Horizontal bars showing positive (teal) and negative (rose) correlations. Confidence shown by bar opacity.
- **Weekly summary:** Simple card-based layout. Key number prominent (average sleep score), supporting details below.
- **Chart library:** Recharts (lightweight, React-native, customizable) or lightweight custom SVG charts.

## Key Screens

### 1. Morning Log (`/log`)
- Dark, calming background. Large sleep quality slider as centerpiece.
- Habit toggles below — large tap targets for thumb use.
- Minimal chrome — focus is on quick input.
- Gentle animation on save (sparkle/wave effect).
- "30 seconds to log" — timer visible to encourage speed.

### 2. Dashboard (`/`)
- Sleep quality area chart — hero element, top half of screen.
- Below chart: streak counter, this week's average, quick insights teaser.
- "Log Today" floating action button if not yet logged.
- Recent entries list at bottom for review.

### 3. Insights (`/insights`)
- Card-based layout. Each insight is a visually distinct card.
- Positive correlations in teal background, negative in soft rose.
- Each card: icon + habit name + impact statement + confidence indicator.
- "Share" button on each insight card — generates image.
- Locked state for free users: blurred cards with "Unlock" overlay.

### 4. Onboarding (first launch)
- Full-screen slides with illustrations. 3 slides maximum.
- Slide 1: "Track your sleep in 30 seconds each morning" (moon illustration)
- Slide 2: "AI discovers patterns in your habits" (sparkle/brain illustration)
- Slide 3: "Your data never leaves your phone" (shield/lock illustration)
- Habit selection screen: grid of toggleable habit cards

### 5. Empty States
- **No entries yet:** Night sky illustration. "Good morning! Ready to log your first night's sleep?"
- **Waiting for insights:** Progress illustration (moon phases). "Day 7 of 14 — keep logging!"
- **No results for filter:** Cloud illustration. "No entries match this filter."

### 6. Settings
- Simple list layout. Grouped sections (Account, Tracking, Display, Data).
- Clear "Delete All Data" button in red (with confirmation modal).
