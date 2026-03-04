# User Flow: PantryPal

> Step-by-step user journeys through the app
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Primary Flow: First-Time User → First Recipe (The "Aha Moment")

This is the critical path. If a user doesn't reach a recipe suggestion within 3 minutes of opening the app, we've failed.

### Flow Steps

```
1. [App Launch] → Splash Screen (1 second)
       ↓
2. [Onboarding Screen 1] — "Welcome to PantryPal"
   - Headline: "Cook with what you have"
   - Subtext: "Tell us what's in your fridge. We'll tell you what to make."
   - Illustration: Fridge → App → Delicious meal
   - [Continue] button
       ↓
3. [Onboarding Screen 2] — "Stock Your Pantry"
   - Categorized ingredient grid: Protein, Produce, Dairy, Grains, Spices, Pantry Staples
   - User taps items they have (multi-select, instant visual feedback)
   - Pre-selected "common staples" (salt, pepper, oil, garlic) — user can deselect
   - Search bar at top for items not in grid
   - Counter: "12 items added"
   - [Continue] button
       ↓
4. [Onboarding Screen 3] — "Any Dietary Preferences?"
   - Toggle chips: Vegetarian, Vegan, Gluten-Free, Dairy-Free, Nut-Free, Halal, Kosher, Low-Carb, Pescatarian
   - "None" is the default — user can skip
   - [Get My Recipes] button
       ↓
5. [Recipes Tab — Home] — "Here's What You Can Make!"
   - Recipe cards sorted by ingredient match %
   - Top card: "Chicken Stir-Fry — You have 6/7 ingredients"
   - Each card shows: recipe photo, name, match %, cook time, difficulty
   - "Expiring Soon" banner at top if any items have expiry dates
   - Filter chips: All, Quick (<20min), Easy, Vegetarian
       ↓
6. [Recipe Detail Screen] — User taps a recipe
   - Full recipe: title, photo, description, prep/cook time, servings, difficulty
   - Ingredients list: ✅ items you have (green), ❌ items missing (red)
   - Missing items show substitution suggestion: "No basil? → Try parsley"
   - Step-by-step instructions (numbered, clear)
   - [Start Cooking] button → marks ingredients as "used" (reduces pantry quantities)
   - [Add Missing to Grocery List] button (if Should Have feature is built)
       ↓
7. [Cooking Complete] — After user finishes
   - "Nice! You cooked Chicken Stir-Fry"
   - "You used 3 items that were expiring soon — saving $6.50!"
   - [Share] button → "I saved $X with PantryPal"
   - [Rate Recipe] → 1-5 stars (optional)
   - [Back to Recipes] button
```

### Key Timing Targets
- **Onboarding → First recipe suggestion:** Under 3 minutes
- **Recipe browsing → Tap recipe detail:** Under 30 seconds
- **Recipe detail → Decision to cook:** Under 1 minute
- **Total first-session engagement:** 5-8 minutes

---

## Secondary Flow: Daily Return User ("What's for Dinner?")

The core daily interaction. Must take under 30 seconds.

```
1. [App Launch] → Straight to Recipes Tab (skip onboarding)
       ↓
2. [Recipes Tab — Home]
   - Recipes already sorted by current pantry + expiry priority
   - "Expiring Soon" banner: "Chicken breast expires tomorrow — 4 recipes use it"
   - Recipe cards updated based on current pantry state
       ↓
3. [User scrolls/filters] — Picks a recipe
       ↓
4. [Recipe Detail] → Cooks → [Cooking Complete]
```

**Time to value: Under 30 seconds** (open app → see recipe ideas → pick one)

---

## Secondary Flow: Adding Groceries After Shopping

```
1. [Pantry Tab] → User just returned from grocery store
       ↓
2. [Add Ingredients Button] — Opens ingredient entry modal
   - Category grid: Produce, Dairy, Meat/Protein, Grains, Pantry Staples, Frozen, Canned, Spices
   - User taps a category → sees items in that category
   - Tap to add (checkmark appears)
   - "Recents" section at top shows recently added items for quick re-adding
   - "Favorites" section for items user buys every week
       ↓
3. [Optional: Set Expiry Dates]
   - After adding, user can optionally set expiry dates
   - Quick-set buttons: "3 days", "1 week", "2 weeks", "1 month"
   - Or date picker for specific date
   - Most users will skip this for non-perishables
       ↓
4. [Pantry Updated] — Returns to pantry view
   - Items organized by category
   - Expiry indicators (color-coded) on items with dates
   - Running count: "42 items in your pantry"
```

---

## Secondary Flow: Managing Expiring Items

```
1. [Push Notification] — "Your chicken breast expires tomorrow! 4 recipes use it."
   - User taps notification
       ↓
2. [Expiring Soon View] — Shows items expiring in 0-3 days
   - Sorted by urgency (expires today first)
   - Each item shows: name, expiry date, "X recipes use this"
   - Tap item → shows recipes that use it (filtered subset)
       ↓
3. [Recipe filtered by expiring item]
   - User picks a recipe that uses the expiring item
   - Cooks it → item marked as "used" → removed from expiring list
   - Waste saved tracker increments
```

---

## Secondary Flow: Editing Dietary Preferences

```
1. [Settings Tab] → "Dietary Preferences"
       ↓
2. [Dietary Preferences Screen]
   - Toggle chips for all diets
   - Changes apply immediately to recipe filtering
   - "Active filters" summary at bottom
       ↓
3. [Back to Recipes] — Recipe list updates to match new filters
```

---

## Secondary Flow: Removing Items from Pantry

```
1. [Pantry Tab] → User used up an ingredient
       ↓
2. [Swipe Left on Item] → "Remove" option
   - Single swipe to remove
   - Undo snackbar appears briefly: "Removed chicken breast — Undo"
       ↓
3. [Pantry Updated] — Item gone, recipe matches recalculated
```

---

## Edge Cases & Empty States

### Empty Pantry
- Show friendly illustration: empty fridge with a smile
- Text: "Your pantry is empty! Add some ingredients to get recipe ideas."
- [Add Ingredients] button prominently displayed
- Pre-filled suggestion: "Start with the basics: eggs, rice, pasta, olive oil"

### No Recipe Matches
- Show friendly message: "We couldn't find a recipe with your current ingredients."
- Suggestions: "Try adding a few more items" or "Relax your dietary filters"
- Show "Almost there" recipes: recipes where you're missing only 1-2 ingredients

### No Expiring Items
- "Expiring Soon" section hidden (not shown as empty)
- Recipes sorted by ingredient match % only

### Offline Mode
- All features work offline (local database)
- No special UI needed — offline is the default state
- If cloud sync is added later, show subtle "offline" indicator

---

## Screen Inventory

| Screen | Tab | Purpose |
|--------|-----|---------|
| Splash | — | App loading (1 sec) |
| Onboarding 1 | — | Welcome & concept explanation |
| Onboarding 2 | — | Quick pantry setup |
| Onboarding 3 | — | Dietary preferences |
| Pantry (main) | Pantry | View/manage all ingredients |
| Add Ingredient | Pantry | Category grid + search for adding items |
| Ingredient Detail | Pantry | Edit name, quantity, expiry |
| Expiring Soon | Pantry | Items expiring in 0-3 days |
| Recipes (main) | Recipes | Recipe cards sorted by match % |
| Recipe Detail | Recipes | Full recipe with instructions |
| Cooking Complete | Recipes | Post-cook summary + waste saved |
| Settings | Settings | Preferences, dietary, about |
| Dietary Preferences | Settings | Toggle dietary filters |
| Privacy Policy | Settings | Privacy info |
| About | Settings | App info, version |

**Total: 15 screens** (8 primary, 7 secondary)
