# Visual Design: CareCircle

## Aesthetic & Mood
- **Personality:** Warm, calming, trustworthy, approachable — NOT clinical or sterile. Should feel like "family" not "hospital."
- **Inspiration:**
  - **Calm app** — soft gradients, warm tones, breathing room in the layout
  - **Linear** — clean task management UI with excellent information hierarchy
  - **Carrd** — simple, focused layouts that don't overwhelm
- **Target feeling:** Users should feel reassured and organized. "I know what's happening with my loved one. Everything is under control." Reduce anxiety, not add to it.

## Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Teal | #0D9488 | Main actions, nav active state, CTA buttons, medication "Given" button |
| Primary Light | Teal 50 | #F0FDFA | Hover states, selected card backgrounds, onboarding backgrounds |
| Primary Dark | Teal 800 | #115E59 | Active states, text on light backgrounds |
| Secondary | Warm Amber | #D97706 | Pending tasks, upcoming appointments, attention indicators |
| Accent | Soft Rose | #E11D48 | Urgent items (overdue medications), delete actions, error-adjacent alerts |
| Background | Warm Gray | #FAFAF9 | Page background (light mode) |
| Surface | White | #FFFFFF | Cards, panels, modals |
| Text Primary | Stone 900 | #1C1917 | Main body text, headings |
| Text Secondary | Stone 500 | #78716C | Supporting text, timestamps, labels |
| Border | Stone 200 | #E7E5E4 | Card borders, dividers, input borders |
| Error | Red 600 | #DC2626 | Error states, validation messages |
| Success | Emerald 600 | #059669 | Success states, medication "given" confirmation |
| Warning | Amber 500 | #F59E0B | Overdue medications, approaching deadlines |

**Dark mode overrides:**
| Role | Hex (Dark) |
|------|-----------|
| Background | #1C1917 (Stone 900) |
| Surface | #292524 (Stone 800) |
| Text Primary | #FAFAF9 (Stone 50) |
| Text Secondary | #A8A29E (Stone 400) |
| Border | #44403C (Stone 700) |

**Why teal?** Teal is associated with healing, calm, and trust in healthcare contexts. It's warm enough to not feel clinical (unlike cold hospital blue) but professional enough to feel trustworthy. The warm amber secondary adds urgency for actionable items without being alarming.

## Typography
- **Heading Font:** Plus Jakarta Sans — warm, rounded geometric sans-serif. Feels modern and approachable without being childish. Good readability.
- **Body Font:** Inter — clean, highly readable, excellent for UI text. Pairs well with Plus Jakarta Sans.
- **Installation:** `npm install @fontsource-variable/plus-jakarta-sans @fontsource-variable/inter`
- **Type Scale:**
  - Page titles: 28px / font-bold (mobile), 36px (desktop)
  - Section headers: 20px / font-semibold (mobile), 24px (desktop)
  - Body text: 16px / font-normal
  - Small text / captions: 14px / font-normal
  - Labels / timestamps: 12px / font-medium / uppercase tracking-wide

## Iconography
- **Library:** lucide-react
- **Style:** Outline (consistent, not filled — feels lighter and calmer)
- **Size conventions:** sm=16px (inline, labels), md=20px (nav, buttons), lg=24px (feature sections, empty states)
- **Key icons:**
  - Pill / Tablets → medication
  - Calendar → appointments
  - CheckSquare → tasks
  - MessageCircle → notes
  - Users → circle members
  - Activity → feed
  - Bell → notifications
  - Heart → reactions
  - Camera → photo attachment
  - Settings → settings/gear
  - Plus → add actions
  - Clock → timestamps / history

## Visual Elements
- **Logo:** CareCircle wordmark with a small teal circle icon containing two overlapping figures (representing family members coming together). The circle motif reinforces the "care circle" concept. Created as inline SVG component.
- **Illustrations:** Warm, minimal line-art style — geometric people figures with teal/amber accents. Used for: empty states ("No medications yet — add your first one"), onboarding steps, 404 page, landing page hero.
- **Border radius:** `rounded-xl` (12px) for cards and panels, `rounded-lg` (8px) for buttons and inputs, `rounded-full` for avatars and medication "given" checkmarks.
- **Shadows:** Subtle — `shadow-sm` for cards at rest, `shadow-md` on hover/focus. No dramatic shadows — keeps the calming aesthetic.
- **Spacing:** Comfortable — generous padding on cards (p-5 to p-6), clear vertical spacing between sections (space-y-6), breathing room around content. Mobile: slightly tighter (p-4).

## Key Screens

1. **Landing Page:** Hero with illustration of family members connected by a dotted circle. Headline: "Coordinate your loved one's care, together." Subhead explaining the core value. Feature grid (4 cards: medication tracking, activity feed, shared calendar, task list). Social proof section (number of families using it). CTA: "Get Started Free — No Credit Card Required."

2. **Dashboard / Activity Feed:** Top: care recipient's name + avatar + medication summary bar ("3/5 meds given today"). Main: scrollable activity feed with cards for each event (medication given, note posted, task completed). Each card has: icon, author avatar, description, timestamp, reactions. Bottom nav: Feed, Meds, Calendar, Tasks, More.

3. **Medication Schedule:** Today's medications as a checklist — each row: medication name, dosage, time, and a large "Given" button (teal). Given medications show green checkmark + who gave it + when. Overdue medications highlighted in amber/red with gentle pulse animation.

4. **Empty States:** Custom SVG illustrations for each empty state:
   - No medications: Illustration of a pill bottle with a + sign, "Add [Name]'s medications to get started"
   - No notes: Illustration of a speech bubble, "Share the first update about [Name]'s day"
   - No tasks: Illustration of a clipboard, "Create a task for your care team"
   - No members: Illustration of connected people, "Invite family members to join the circle"

5. **Error / 404 Page:** Warm illustration of a lost compass or disconnected chain link. "We couldn't find that page. Let's get you back to your care circle." Link back to dashboard.
