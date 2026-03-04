# User Flow: RecipeVault

## Critical Path: Landing → First Recipe Saved (Under 2 minutes)

The aha moment for RecipeVault is the moment a user sees their first recipe in the beautiful recipe card view. Getting there must be friction-free.

---

## Flow 1: New Visitor → First Recipe

### Screen 1: Landing Page (/)
- **Hero:** Full-width warm food photo background with overlay text: "Your Recipes. Beautiful. Organized. Yours Forever."
- **Subhero:** "Save recipes, scale ingredients, plan your week, and generate a grocery list — all in one place. Free, forever."
- **CTA:** "Start for Free" (large primary button — no credit card)
- **Social proof:** "Join 10,000+ home cooks organizing their recipes in RecipeVault"
- **3 feature blocks:** Save Any Recipe / Scale for Any Servings / Plan & Shop in One Click

**User action:** Clicks "Start for Free"

### Screen 2: Sign Up
- Google OAuth button (large, prominent) — "Continue with Google"
- Divider: "or"
- Email + password fields
- No username needed at signup — use first name from Google or email prefix
- After signup → redirect to Dashboard (recipe library, empty state)

### Screen 3: Dashboard — Empty State
- **EmptyRecipeIllustration** — warm, friendly SVG of an open cookbook with blank pages
- Headline: "Your cookbook is empty — let's change that"
- Two CTAs equally visible:
  - "Add Your First Recipe" (primary)
  - "Import from URL" (secondary — Pro badge shown; explains it's Pro)
- Quick tip: "Tip: Start with a recipe you make every week"

**User action:** Clicks "Add Your First Recipe"

### Screen 4: Add Recipe Form
- Clean form, sections collapsed by default with smooth expand:
  - **Basic Info:** Title (required), Description (optional), Servings count, Prep time, Cook time
  - **Ingredients:** Dynamic list — "+ Add Ingredient" with fields: quantity + unit dropdown + ingredient name
  - **Instructions:** Numbered steps — "+ Add Step"
  - **Details:** Tags (pill selector), Cover photo upload
- "Save Recipe" button at bottom (sticky on mobile)
- Auto-save draft every 30s (localStorage — never lose work)

### Screen 5: Recipe View (Aha Moment)
- Beautiful single-recipe view:
  - Full-width cover photo at top
  - Recipe title in warm heading font
  - Quick stats row: ⏱ Prep 15m | 🍳 Cook 30m | 👥 Serves 4
  - **Serving adjuster:** [−] 4 [+] — tap + to scale to 6; all ingredients update immediately
  - Ingredients list (checkboxes — tap to cross off while cooking)
  - Numbered instructions
- Bottom action bar: Edit | Add to Meal Plan | Print | Share (Pro badge)

**Aha moment delivered:** User sees their recipe looking like a page from a real cookbook. "This actually looks beautiful."

---

## Flow 2: Meal Planning Loop (Returning User)

### Screen 1: Dashboard
- Recipe library grid — all saved recipes with photo, title, cook time
- Tabs: All | Recently Added | By Tag | Meal Calendar | Grocery List

**User action:** Clicks "Meal Calendar" tab

### Screen 2: Meal Calendar
- 7-column grid (Mon → Sun) × 3 rows (Breakfast / Lunch / Dinner)
- Each slot has: "+" button to add, or shows recipe thumbnail if assigned
- Current day highlighted

**User action:** Clicks "+" on Wednesday Dinner

### Screen 3: Add to Meal Plan (Sheet/Modal)
- Recipe search input — "Search your recipes..."
- Results show instantly as user types
- Tap recipe → assigned to Wednesday Dinner

**User action:** Fills in 5 dinner slots for the week

### Screen 4: Grocery List
- "Generate Grocery List" button on Meal Calendar screen (or Grocery List tab)
- Shows aggregated, categorized grocery list
- Checkboxes to check off items while shopping
- "Copy List" button — copies as plain text to clipboard
- Manual "Add Item" for non-recipe items (milk, paper towels)

---

## Flow 3: Sharing a Recipe (Pro)

### Trigger: Click "Share" button on recipe view

### Screen: Share Recipe Modal
- **If Free:** Shows share button greyed out with "Pro feature" tooltip; "Upgrade to Pro" CTA
- **If Pro:** Toggle: "Make this recipe public" → generates URL: `recipevault.app/r/[slug]`
- One-click copy link button
- Optional: share on Twitter/X with pre-filled text

### Screen: Public Recipe View (/r/[slug])
- Beautiful read-only recipe page
- Header: RecipeVault logo + "Save this recipe to your RecipeVault" button
- Full recipe displayed
- No signin wall on viewing — anyone with link can see

---

## Flow 4: Pro Upgrade

### Trigger: Hitting a Pro gate (URL import, sharing, cloud sync prompt)

### Screen: Upgrade Page (/upgrade)
- Feature table: Free vs Pro comparison
- Pricing: $3.99/month or $29/year (highlighted as best value)
- "Start Pro" → Stripe hosted checkout
- After success: redirect to settings with Pro badge activated

---

## Navigation Structure

```
/ (Landing or Dashboard if logged in)
├── /recipes (Recipe library grid)
├── /recipes/new (Add recipe form)
├── /recipes/[id] (Recipe detail view)
├── /recipes/[id]/edit (Edit recipe form)
├── /planner (Meal calendar)
├── /grocery (Grocery list)
├── /upgrade (Pro pricing)
├── /settings (Account, export, delete, cookie prefs)
├── /privacy (Privacy policy)
├── /r/[slug] (Public shared recipe — no auth required)
└── /auth/login + /auth/signup
```

---

## Key UX Principles

1. **Offline-first:** App works without internet from first load. Recipes saved in IndexedDB immediately.
2. **Zero friction to first recipe:** Landing → add recipe in under 2 minutes
3. **The grocery list is a superpower:** It's the feature that closes the loop and drives the "this is the only app I need" moment
4. **Beautiful before functional:** Recipe view should look like a magazine — this creates the emotional investment that drives retention and sharing
5. **Mobile-first grocery list:** The grocery list is used on a phone in a grocery store — this view must be thumb-friendly with large tap targets
