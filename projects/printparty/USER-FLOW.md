# PrintParty — User Flow

## Critical User Journey: Parent Planning a Birthday Party

This is the primary flow — the fastest path from landing to first printable. Every design and UX decision is optimized for this journey.

---

### Flow A: Anonymous Guest → First Printable (Zero Friction)

**Goal:** Get a printable in under 60 seconds, no account required.

```
1. [Landing Page]
   - Hero: "Beautiful party printables in seconds"
   - Big input field: "What's your theme?" (placeholder: "Unicorn birthday, Minecraft, Space, Ocean...")
   - Theme chips below input: Unicorn | Minecraft | Dinosaur | Princess | Space | Rainbow | Ocean
   - Below chips: "No account required. Free forever for basic use."
   
   → User types theme OR clicks a chip

2. [Generator Page — /create?theme=minecraft]
   - Live preview panel shows two cards side by side:
     LEFT: Bingo card (5x5, Minecraft-themed words, Minecraft header)
     RIGHT: Word search (15x15, Minecraft words visible below grid)
   - Customization sidebar (right):
     - Theme: [minecraft] [edit]
     - Type: [Bingo Card] [Word Search] — tabs
     - Custom words toggle: "Use your own words" (expands word list editor)
     - Grid size: 4x4 / 5x5 (bingo) or 10x10 / 15x15 (word search)
     - FREE SPACE: [on/off toggle]
     - Color: [Theme Default] [Black & White]
   - "Download PDF" button (large, primary CTA)
   - "Regenerate" button (generates new layout with same words)
   - Small text: "5 free downloads per month • No watermark option with Teacher Pro"

3. [On click "Download PDF"]
   - PDF generates and downloads directly (no page navigation)
   - Toast: "Downloaded! Print on 8.5" x 11" paper."
   - Below toast: "Want the full Minecraft Party Pack? → $2.99 for 4 matching printables"
   
   → User exits (satisfied) OR clicks pack upsell OR uses the app more
```

---

### Flow B: Anonymous → Account Creation (Triggered by Save)

**Goal:** Convert a repeat user who wants to save their word list.

```
After generating a printable with a custom word list:

4. [Prompt after first custom word list generation]
   - Non-intrusive banner below the generator:
   "Save your word list so you don't have to re-enter it next time"
   [Save with Google] [Save with Email] [Not now]

5. [If clicks "Save with Google"]
   - Google OAuth popup — one click sign-in
   - Word list saved automatically
   - Toast: "Word list saved to your account!"
   - They're now a registered user with one saved list

6. [If clicks "Save with Email"]
   - Minimal email form: [email input] [set password]
   - Verify email (required before saving)
   - After verification: redirected back to generator with word list saved
```

---

### Flow C: Teacher → Teacher Pro Upgrade

**Goal:** Convert a teacher who's hit the free limit.

```
After 5th download in a month:

7. [Generation blocked]
   - Generator shows: "You've used your 5 free printables this month"
   - Options:
     [Upgrade to Teacher Pro — $4.99/mo] (primary, large)
     [Buy a single premium pack — $2.99] (secondary)
     "Free limit resets on [date]" (small text — gives hope if they want to wait)
   
8. [Click Teacher Pro]
   - Pricing page at /pricing
   - Two cards: Monthly ($4.99) vs Annual ($39.99 — "Save 33%")
   - Annual card: subtle "Most Popular" badge
   - Both show the same feature list (unlimited, no watermark, saved lists, classroom license)
   - Stripe Checkout → payment
   
9. [After payment]
   - Redirected back to generator, now showing "Teacher Pro" badge in navbar
   - Watermark removed from all future downloads
   - No limit shown in UI
   - Welcome email with "classroom license" PDF they can show their principal
```

---

### Flow D: Premium Pack Purchase

**Goal:** Parent who wants the full themed set (4 files, hand-crafted quality).

```
Multiple entry points to packs:
- After first download → "Get the full Minecraft Pack: $2.99" upsell toast
- /packs page — browse all 8 launch themes
- Generator sidebar → "Looking for even more? See premium packs"

10. [Pack Page at /packs/minecraft]
    - Preview images of all 4 files: bingo, word search, coloring page, invitation
    - "What you get:" list
    - $2.99 price — large, simple
    - [Buy Pack] button → Stripe Checkout (no account required, just email)
    
11. [After Stripe payment]
    - Immediate download of ZIP file (all 4 PDFs)
    - Email with download link (in case they close the tab)
    - "Share PrintParty with other parents planning [theme] parties!" share card
```

---

## Secondary User Flows

### Flow E: Teacher Loading a Saved Word List
```
Account → Dashboard → Saved Lists → "Solar System Vocab" → Load → Generator opens with that list pre-populated → Generate new layout → Download
```

### Flow F: Returning Visitor
```
Landing page → Cookie recognized or Google SSO → "Welcome back, [name]. Continue from where you left off?" → Generator
```

### Flow G: Mobile User (Limited Print Capability)
```
Generator → Download PDF → "Can't print from your phone?" → [Email to yourself] button → Enters email → PDF emailed → Prints from computer later
```

---

## Screen Inventory

| Screen | Route | Notes |
|--------|-------|-------|
| Landing page | / | Hero + theme input, no auth required |
| Generator | /create | Core tool — bingo/word search builder |
| Premium Packs Gallery | /packs | Browse all available premium packs |
| Single Pack Page | /packs/[theme] | Pack detail + purchase flow |
| Pricing | /pricing | Teacher Pro + Event Pro comparison |
| Sign In | /signin | Google SSO + email |
| Sign Up | /signup | Email + password (Google OAuth primary) |
| Dashboard | /dashboard | Saved lists, download history, subscription status |
| Saved List Detail | /dashboard/lists/[id] | Edit a saved word list |
| Privacy Policy | /privacy | GDPR required |
| 404 | /404 | Custom illustrated error page |

---

## Aha Moment Definition

**The aha moment:** The user sees their themed bingo card rendered on screen for the first time — with their custom theme, clean typography, and a design that's visibly better than anything they've seen on BingoBaker or similar sites.

**This happens within 30 seconds of arrival if:**
1. Theme input is at the top of the landing page
2. The generator renders instantly (< 2 seconds)
3. The visual quality is immediately apparent vs. the 2010-era competition

**Design implication:** The rendered preview IS the value proposition. It must look genuinely beautiful, not "good enough."
