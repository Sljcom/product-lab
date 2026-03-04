# Visual Design: ShipLog

## Aesthetic & Mood
- **Personality:** Clean, technical, confident — a developer tool that respects your time. Not playful or whimsical. Not enterprise-stiff either. Think "well-crafted CLI tool with a beautiful web interface."
- **Inspiration:**
  1. **Linear** — Clean dark/light mode, sharp typography, minimal chrome, information-dense but not cluttered
  2. **Vercel's Changelog** — Beautiful release formatting, clean hierarchy, subtle borders
  3. **Raycast** — Developer-focused tool with excellent typography and spacing, dark theme done right
- **Target feeling:** Developers should feel "this was built by developers, for developers." Professional, fast, trustworthy. The UI should feel as sharp as good code.

## Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Indigo | #6366F1 | CTAs, active states, links, brand accent |
| Primary Light | Indigo Light | #818CF8 | Hover states, subtle backgrounds |
| Primary Dark | Indigo Dark | #4F46E5 | Active/pressed states, emphasis text |
| Secondary | Slate | #64748B | Supporting elements, secondary text, icons |
| Accent | Emerald | #10B981 | Success states, "new" badges, feature tags |
| Accent Warm | Amber | #F59E0B | Warning states, "breaking change" tags |
| Accent Red | Rose | #F43F5E | Error states, destructive actions, "removed" tags |
| Background | Snow | #FAFBFC | Page background (light mode) |
| Background Dark | Charcoal | #0F172A | Page background (dark mode) |
| Surface | White | #FFFFFF | Cards, panels, modals (light) |
| Surface Dark | Slate 900 | #1E293B | Cards, panels, modals (dark) |
| Border | Slate 200 | #E2E8F0 | Borders, dividers (light) |
| Border Dark | Slate 700 | #334155 | Borders, dividers (dark) |
| Text Primary | Slate 900 | #0F172A | Main body text (light) |
| Text Primary Dark | Slate 50 | #F8FAFC | Main body text (dark) |
| Text Secondary | Slate 500 | #64748B | Supporting text, labels, timestamps |
| Text Muted | Slate 400 | #94A3B8 | Placeholder text, disabled states |

**Design note:** Ship with both light and dark mode. Dark mode by default for dashboard (developer preference). Public changelog pages follow visitor's system preference.

## Typography
- **Heading Font:** **Inter** — The developer tool standard. Clean, highly legible, excellent at all sizes. Variable font for optimal weight control.
- **Body Font:** **Inter** — Same font for body. Mono weight for code snippets.
- **Mono Font:** **JetBrains Mono** — For code blocks, commit hashes, version numbers. Developer favorite.
- **Installation:** `npm install @fontsource-variable/inter @fontsource/jetbrains-mono`
- **Type Scale:**
  - Page title: 36px / 2.25rem, font-semibold
  - Section header: 24px / 1.5rem, font-semibold
  - Card title: 18px / 1.125rem, font-medium
  - Body: 16px / 1rem, font-normal
  - Small/label: 14px / 0.875rem, font-normal
  - Code/mono: 14px / 0.875rem, font-mono

## Iconography
- **Library:** `lucide-react`
- **Style:** Outline (consistent with Linear/Vercel aesthetic)
- **Size conventions:**
  - sm: 16px — inline with text, labels, small UI elements
  - md: 20px — navigation items, card icons, buttons
  - lg: 24px — page headers, feature highlights, empty states

## Visual Elements
- **Logo:** Wordmark "ShipLog" in Inter Bold + a small ship/arrow icon. The icon is a stylized upward-right arrow emerging from a horizontal line (represents "shipping" + "logging"). Simple geometric shape, works at 16px favicon size. SVG component.
- **Illustrations:** Geometric, line-based. Minimal fills. Using the indigo/slate palette. Think "technical diagrams" not "cute illustrations." Empty states get simple line illustrations (empty inbox, disconnected plug, etc.).
- **Border radius:** 8px for cards/modals, 6px for buttons/inputs, 4px for tags/badges, full-round for avatars
- **Shadows:** Subtle — `0 1px 3px rgba(0,0,0,0.1)` for cards (light mode), none for dark mode (use borders instead)
- **Spacing:** Comfortable — 8px base unit. 16px between elements, 24px between sections, 32px between major blocks.

## Category Tag Colors
Changelog entries are categorized with color-coded tags:
- **Feature** (new): Emerald (#10B981) — bg-emerald-100 text-emerald-800 / dark:bg-emerald-900/30 dark:text-emerald-400
- **Fix** (bug fix): Blue (#3B82F6) — bg-blue-100 text-blue-800
- **Improvement** (enhancement): Violet (#8B5CF6) — bg-violet-100 text-violet-800
- **Breaking Change**: Amber (#F59E0B) — bg-amber-100 text-amber-800
- **Removed**: Rose (#F43F5E) — bg-rose-100 text-rose-800
- **Security**: Orange (#F97316) — bg-orange-100 text-orange-800

## Key Screens

### 1. Landing Page (`/`)
- Full-width hero with dark background (charcoal). Large headline in white. Indigo CTA button.
- Live demo section: an interactive changelog preview showing a real-looking changelog with categorized entries, version numbers, dates. Users can scroll through it.
- "How it works" section: 3 steps with icons (1. Connect repo, 2. AI generates, 3. Publish & share)
- Pricing section: 3-column cards (Free, Pro, Team) with clear feature lists
- Social proof: logos or testimonials (post-launch)
- Footer: links, privacy policy, "Made for developers"

### 2. Dashboard (`/dashboard`)
- Left sidebar: navigation (Projects, Analytics, Settings, Billing)
- Main area: project cards showing name, last release date, view count
- Top bar: user avatar, org switcher, "New Project" button
- Dark mode by default. Clean, dense, information-rich.

### 3. Changelog Editor (`/projects/[slug]/generate`)
- Split view: generated entries on left, preview on right
- Each entry is a card with: category tag, title, description (markdown), edit/delete buttons
- Drag to reorder entries
- "Add Entry" button for manual additions
- Top bar: version number input, publish button, save draft button
- Markdown editor with toolbar (bold, italic, code, link, list)

### 4. Public Changelog Page (`/[username]/[project]`)
- Clean, blog-like layout. Centered content (max-width 720px).
- Each release: version badge + date, followed by categorized entries
- Category tags color-coded (see above)
- Search bar at top (search within changelog text)
- "Subscribe for updates" email input (Pro)
- Subtle "Powered by ShipLog" footer (Free tier)
- Responsive: looks great on mobile (narrow reading width already works)

### 5. Empty States
- **No projects:** Line illustration of a disconnected plug. "Connect your first repository to get started." CTA button.
- **No releases:** Line illustration of an empty inbox. "Generate your first changelog from recent commits." CTA button.
- **No analytics data:** Line illustration of an empty chart. "Publish a release to start seeing analytics."

### 6. Error Pages
- **404:** Line illustration of a lost astronaut. "This changelog doesn't exist. It might have been removed or the URL is wrong."
- **500:** Line illustration of a broken circuit. "Something went wrong on our end. We're looking into it."
