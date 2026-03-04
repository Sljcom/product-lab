# Design Direction: RecipeVault

## Visual Identity

RecipeVault should feel like **a beautiful artisan cookbook that happens to be digital** — warm, inviting, intentional. The product sits at the intersection of:
- The editorial warmth of **Kinfolk Magazine** (warm photography, generous white space, clean sans-serif)
- The clean utility of **Notion** (understated, task-focused, nothing wasted)
- The premium food feel of **Ottolenghi's cookbooks** (warm earth tones, beautiful food photography, generous typography)

**Personality:** Warm, trustworthy, nourishing. This app should feel like a heirloom — something you'd pass down, not delete.

---

## Color Palette

### Light Mode Primary (food apps should feel warm — light mode first)
RecipeVault is light-mode first. Food looks better on light backgrounds.

```
Background:        #FAFAF7  (warm off-white — not clinical pure white)
Surface:           #FFFFFF  (card backgrounds, recipe cards)
Surface elevated:  #F5F4EF  (sidebar, nav, secondary panels)
Border:            #E8E6DF  (warm gray borders)
```

### Typography Colors
```
Text primary:      #1C1917  (warm near-black — stone-950 equivalent)
Text secondary:    #78716C  (stone-500 — muted labels)
Text muted:        #A8A29E  (stone-400 — placeholders, disabled)
```

### Accent Colors
```
Primary accent:    #C2410C  (orange-700 — warm, food-forward, appetizing)
Accent hover:      #EA580C  (orange-600)
Accent light:      #FFF7ED  (orange-50 — light tinted backgrounds)
Accent border:     #FDBA74  (orange-300 — accent borders)

Secondary:         #166534  (green-800 — for success, dietary tags like "Vegan")
Secondary light:   #F0FDF4  (green-50 — vegan/vegetarian tag background)

Warning amber:     #B45309  (amber-700 — cook time warnings, dietary alerts)
Neutral warm:      #44403C  (stone-700 — medium text)
```

### Tag Colors (dietary tags)
```
Vegan:             #166534 bg on #F0FDF4  (green)
Vegetarian:        #15803D bg on #F0FDF4  (lighter green)
Gluten-Free:       #7C3AED bg on #F5F3FF  (purple)
Dairy-Free:        #0369A1 bg on #F0F9FF  (blue)
Quick (<30min):    #B45309 bg on #FFFBEB  (amber)
Kid-Friendly:      #DB2777 bg on #FDF2F8  (pink)
```

---

## Typography

### Primary Font: **Lora**
- `@fontsource/lora`
- A classic serif with warmth and editorial character — used by many food publications
- Used for: recipe titles, section headers on recipe view, landing page hero text
- Weights: 400 (regular), 600 (semibold), 700 (bold)
- *This is the "cookbook feel" font*

### UI Font: **DM Sans**
- `@fontsource/dm-sans`
- Clean, geometric sans-serif — modern but approachable; pairs beautifully with Lora
- Used for: navigation, form labels, body text, buttons, grocery list, meal planner UI
- Weights: 400 (regular), 500 (medium), 600 (semibold)

### Type Scale
```
Recipe titles:     2.5rem / 40px — Lora 600
Section headers:   1.5rem / 24px — Lora 400 or DM Sans 600
Body text:         1rem / 16px — DM Sans 400
Small labels:      0.875rem / 14px — DM Sans 500
Micro text:        0.75rem / 12px — DM Sans 400 (tags, timestamps)
Ingredient qty:    1.125rem / 18px — DM Sans 500 (ingredients need to be easy to read while cooking)
```

---

## Overall Aesthetic

### References
1. **Kinfolk Magazine** — generous whitespace, warm photography, editorial serif typography
2. **Wren Kitchens** website — how to make a functional tool feel premium and lifestyle-forward
3. **Paprika (Crouton)** — not for aesthetics (dated) but for understanding what information hierarchy looks like in a recipe manager

### Key Visual Principles
- **Warmth over minimalism** — white space is important but warmed with cream tones and editorial fonts; avoid cold/clinical modern design
- **Photography is king** — the food photo on each recipe card/view is the hero element; design frames it beautifully
- **Editorial recipe view** — the recipe detail page should look like a magazine spread, not a form
- **Practical for the kitchen** — grocery list and ingredient checkboxes must have large tap targets; designed for floury fingers
- **Empty states are inviting** — the empty cookbook shouldn't feel like a failure; it's an invitation

---

## Logo & Wordmark

**Concept:** A simple open-book / card box icon with warm orange accent. The wordmark uses Lora for "Recipe" and DM Sans for "Vault" — contrasting serif + sans pairs.

**Implementation:** React SVG component `<RecipeVaultLogo />` with size prop.

---

## Iconography

**Primary library:** Lucide React (`lucide-react`)
- Line style, stroke 1.5, warm stone-600 color by default

**Key icons:**
- `ChefHat` — cooking / recipes
- `UtensilsCrossed` — kitchen / recipe detail
- `Timer` — cook time
- `Scale` — serving adjuster
- `Calendar` — meal planner
- `ShoppingCart` — grocery list
- `Heart` — favorite
- `Search` — search
- `Plus` / `Minus` — ingredient scaling buttons
- `Check` — checkbox / done cooking
- `Share2` — share recipe
- `Printer` — print recipe
- `Lock` — Pro feature gate
- `Sparkles` — Pro badge

**Never use emoji as icons.** Custom SVGs for illustrations only.

---

## Custom SVG Illustrations

1. **EmptyRecipeIllustration** — open cookbook with blank, dotted pages; warm orange + cream palette; inviting, not clinical
2. **EmptyMealPlanIllustration** — blank calendar grid with a fork and spoon decoratively placed; stone + orange colors
3. **EmptyGroceryIllustration** — empty shopping bag; simple line art, warm stone colors
4. **OnboardingIllustration** — three-panel: phone shows recipe → calendar → checkmark; used on landing page feature section
5. **404Illustration** — oven timer that expired, door open, nothing inside; text: "This recipe got lost."

---

## Recipe Card Design

**Recipe Grid View:**
- Card width: ~280px (2-col mobile, 3-col tablet, 4-col desktop)
- Cover photo: 16:9 aspect ratio, object-fit: cover, rounded top corners
- Card body: white, warm shadow, rounded corners
- Title: Lora 600, text-primary, 2 lines max (clamp)
- Meta row: cook time (Timer icon) | servings (Users icon) | tags (max 2 shown)
- Hover: subtle lift (translateY -2px) with enhanced shadow

**Recipe Detail View:**
- Hero image: full-width, 40vh height, object-cover
- Gradient overlay at bottom of hero → smooth transition to white content area
- Title: Lora 600, 2.5rem, below hero
- Meta row: icons + values horizontally
- Serving adjuster: prominent, orange accent buttons
- Ingredients: two-column layout on desktop (easier to scan while cooking)
- Instructions: numbered, generous line-height, DM Sans 400

---

## Grocery List Design

**Critical UX note:** This is used in a grocery store on a phone. Design requirements:
- Minimum 48px tap target for checkboxes
- Strike-through animation on completion (CSS transition)
- Section headers (Produce, Dairy, etc.) in warm orange uppercase letter-spacing
- Completed items fade to text-muted with strikethrough
- Sticky "Clear Completed" button at bottom
- High contrast mode friendly

---

## Animation & Motion

**Library:** `framer-motion` for transitions; CSS for micro-interactions

Key animations:
- **Recipe card hover:** 2px lift + shadow enhancement (CSS transform)
- **Serving adjuster:** Ingredient quantities update with subtle number count animation
- **Grocery checkbox:** Strike-through draws across the text (CSS stroke-dashoffset)
- **Recipe view entrance:** Content fades in from bottom after hero image loads
- **Page transitions:** Fade (framer-motion AnimatePresence)
- **Form sections:** Smooth expand/collapse when adding ingredients/steps

---

## Tailwind Config Extensions

```js
theme: {
  extend: {
    colors: {
      brand: {
        bg:       '#FAFAF7',
        surface:  '#FFFFFF',
        elevated: '#F5F4EF',
        border:   '#E8E6DF',
        accent:   '#C2410C',
        'accent-hover': '#EA580C',
        'accent-light': '#FFF7ED',
        text:     '#1C1917',
        'text-secondary': '#78716C',
        'text-muted': '#A8A29E',
      }
    },
    fontFamily: {
      serif: ['Lora', 'Georgia', 'serif'],
      sans:  ['DM Sans', 'system-ui', 'sans-serif'],
    },
    boxShadow: {
      'card': '0 2px 8px rgba(28, 25, 23, 0.08)',
      'card-hover': '0 8px 24px rgba(28, 25, 23, 0.14)',
    }
  }
}
```
