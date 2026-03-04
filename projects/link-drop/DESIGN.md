# Visual Design: LinkDrop

## Aesthetic & Mood
- **Personality:** Clean, modern, warm — like a well-organized library meets a Pinterest board
- **Inspiration:** Notion (clean, spacious), Pinterest (visual grid discovery), Linear (minimal, professional, fast), Are.na (artistic curation)
- **Target feeling:** Users should feel organized, in control, and inspired. The UI should feel like a calm productivity tool with a social discovery layer.

## Color Palette
| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Ocean Blue | #2563EB | Main CTA buttons, active states, links, selected items |
| Primary Light | Sky Blue | #60A5FA | Hover states, selected backgrounds, badges |
| Primary Dark | Deep Blue | #1D4ED8 | Active/pressed states, headings |
| Secondary | Warm Coral | #F97066 | Notifications, follow button, new items badge |
| Accent | Amber Gold | #F59E0B | Featured/trending badges, premium indicators |
| Background | Snow | #FAFBFC | Page background — light, clean, airy |
| Surface | White | #FFFFFF | Cards, panels, modals |
| Surface Alt | Soft Gray | #F1F5F9 | Sidebar, secondary surfaces, hover states |
| Border | Light Gray | #E2E8F0 | Card borders, dividers |
| Text Primary | Slate 900 | #0F172A | Main headings and body text |
| Text Secondary | Slate 500 | #64748B | Supporting text, labels, timestamps, domains |
| Error | Red 500 | #EF4444 | Error messages, broken links |
| Success | Green 500 | #22C55E | Success confirmations, saved indicators |

## Typography
- **Heading Font:** Plus Jakarta Sans — Modern, friendly geometric sans-serif. Professional but approachable. Pairs well with body text.
- **Body Font:** Inter — Clean, highly readable, excellent for UI text and link descriptions.
- **Installation:** `npm install @fontsource-variable/plus-jakarta-sans @fontsource-variable/inter`
- **Type Scale:**
  - H1: 32px / Plus Jakarta Sans Bold
  - H2: 24px / Plus Jakarta Sans Semibold
  - H3: 20px / Plus Jakarta Sans Medium
  - Body: 15px / Inter Regular
  - Body Small: 13px / Inter Regular
  - Caption: 11px / Inter Medium (uppercase for labels)
  - Link Title: 16px / Inter Semibold

## Iconography
- **Library:** lucide-react
- **Style:** Outline (1.5px stroke — clean and minimal)
- **Size conventions:** sm=16px, md=20px, lg=24px
- **Key icons:** Bookmark (save), FolderOpen (drops), Globe (public), Lock (private), Search, Tag, Plus, ExternalLink, Copy, Heart (follow), TrendingUp (trending), Grid3x3 (grid view), List (list view), Settings, User

## Visual Elements
- **Logo:** "LinkDrop" wordmark with a stylized droplet icon — the drop contains a small link/chain symbol inside it. Ocean Blue gradient on the droplet. Clean, memorable, scales well from favicon to full logo.
- **Illustrations:** Geometric line art style with Ocean Blue + Warm Coral accents. Minimal, modern:
  - Empty state: Floating bookmark cards fading into the distance
  - Onboarding: Stylized browser window with extension icon highlighted
  - Error/404: Broken chain link illustration
  - Success: Checkmark inside a droplet
- **Link preview cards:** White cards with subtle border, OG image at top (16:9 aspect), title below in semibold, description truncated to 2 lines, domain + favicon at bottom, tags as small pills.
- **Border radius:** 12px for cards, 8px for buttons and inputs, 6px for tags/badges, 999px for pills
- **Shadows:** Subtle (0 1px 3px rgba(0,0,0,0.08)) on cards. Elevated shadow on hover (0 4px 12px rgba(0,0,0,0.1)).
- **Spacing:** Spacious — generous whitespace, 20px card gaps, 16px padding inside cards. Let the content breathe.

## Key Screens

1. **Landing Page:** Light background, centered hero with "Your web, beautifully organized" in Plus Jakarta Sans Bold. Below: a mockup showing a Drop with 4-6 link preview cards in a grid. Two CTAs: "Get Started Free" (solid blue) and "Explore Drops" (outline). Features section with 4 icon+text cards. Footer.

2. **Dashboard:** Left sidebar (My Drops list, Following, Explore, Settings). Main area shows Drop cards in a responsive grid (2-3 columns). Quick Save bar at top. Each Drop card: cover image, title, link count, visibility badge (lock/globe icon). Empty state: illustration + "Create your first Drop" CTA.

3. **Drop Detail Page:** Header with Drop title, description, visibility badge, follower count, share button. Below: link cards in a grid (responsive, 1-3 columns). Each card: OG image, title, description, domain, tags. Filter/sort bar above the grid. Add link button (floating).

4. **Explore Page:** Search bar at top. Category chips (Tech, Design, Marketing, etc.). Trending Drops grid below. Each Drop card: cover, title, creator name + avatar, link count, follower count.

5. **Link Card:** White card, 280px wide (grid) or full-width (list). OG image at top (rounded top corners). Title in semibold, description in gray, domain + favicon in small text, tags as colored pills at bottom. Hover: subtle shadow elevation + "Open" icon appears.

6. **Browser Extension Popup:** 320px wide popup. Page title + OG preview at top. Drop selector dropdown. Tag input with suggestions. "Save" button full-width at bottom. Confirmation animation on save.

7. **Empty States:** Custom illustrations — floating bookmarks fading away, with a "Save your first link" or "Create a Drop" CTA below. Warm, encouraging tone.

8. **404 Page:** Broken chain link illustration. "Link not found" heading. "Back to dashboard" link.
