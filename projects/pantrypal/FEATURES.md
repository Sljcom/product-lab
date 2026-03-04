# Features: PantryPal

> MoSCoW feature prioritization for the MVP
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Features

---

## Must Have (MVP Core — Launch Blockers)

These features deliver PantryPal's primary value: "tell it what you have, get meals you can make right now."

### 1. Quick Pantry Management
- **Tap-to-add ingredient entry** — categorized grid of common ingredients (Produce, Dairy, Meat, Grains, Spices, Canned, Frozen, Condiments) for fast tapping
- **Manual text entry** — search/type to add any ingredient not in the quick-add grid
- **Remove/edit ingredients** — swipe to delete, tap to edit quantity or notes
- **Ingredient categories with icons** — visual grouping for scanability
- **Pantry persistence** — local database stores pantry state between sessions (Isar)

### 2. Recipe Matching Engine
- **Ingredient-to-recipe matching** — given the user's pantry, return recipes sorted by "% of ingredients you already have" (highest match first)
- **Missing ingredient count** — show "You have 7/8 ingredients" per recipe
- **Recipe detail view** — ingredients list (highlighting what you have vs. what you're missing), step-by-step instructions, cook time, servings, difficulty
- **Curated recipe database** — ship with 200+ quality recipes across cuisines (Indian, Mexican, Asian, Italian, American, Middle Eastern) stored locally
- **Cuisine diversity** — recipes must cover international cuisines from day one (Persona 3: Priya validated this)

### 3. Smart Substitution Suggestions
- **Ingredient substitution engine** — when you're missing 1-2 ingredients, suggest substitutes ("No basil? Try parsley or dried oregano")
- **Substitution database** — curated list of 300+ ingredient substitution pairs with notes
- **"Can still make it" indicator** — recipes show a badge if all missing ingredients have known substitutions

### 4. Expiry Tracking & Priority
- **Add expiry dates to ingredients** — optional date picker when adding items
- **Expiry-based recipe sorting** — recipes that use soon-to-expire ingredients get priority badges ("Uses chicken expiring tomorrow!")
- **Expiry warning indicators** — color-coded: green (5+ days), yellow (2-4 days), red (0-1 days), gray (expired)
- **"Expiring Soon" section** — dedicated view of items expiring in the next 3 days

### 5. Dietary Filters
- **Single-user dietary preferences** — set one or more: Vegetarian, Vegan, Gluten-Free, Dairy-Free, Nut-Free, Halal, Kosher, Low-Carb, Pescatarian
- **Filter recipes by dietary needs** — only show recipes matching active filters
- **Persist preferences** — stored locally, applied automatically

### 6. Offline-First Architecture
- **Full offline functionality** — the app works without internet. All recipes, pantry data, and substitutions stored locally
- **No account required** — the app is useful immediately without sign-up
- **Local-only data by default** — user data stays on the device unless they opt into cloud sync (future)

### 7. Onboarding
- **3-screen onboarding flow:**
  1. Welcome — explain the concept ("Tell us what's in your fridge, we'll tell you what to cook")
  2. Quick pantry setup — guided ingredient selection from popular categories
  3. Set dietary preferences — optional dietary filter selection
- **Skip option** — users can skip straight to the app

### 8. Core Navigation
- **Bottom navigation bar** with 3 tabs: Pantry, Recipes, Settings
- **Pantry tab** — manage ingredients, see expiring items
- **Recipes tab** — browse matched recipes, filter by cuisine/time/difficulty
- **Settings tab** — dietary preferences, about, privacy policy

---

## Should Have (Important, Not Launch-Blocking)

These enhance the core experience but can ship in v1.1 without breaking the value proposition.

### 9. "Waste Saved" Tracker
- Track how many expiring items the user cooked before they expired
- Show estimated money saved (based on average ingredient costs)
- Shareable card: "I saved $X in food waste this month with PantryPal!"
- Cumulative stats: items saved, money saved, meals cooked

### 10. Favorites & Recipe History
- Save favorite recipes to a personal list
- View recently cooked recipes
- "Cook Again" shortcut from history

### 11. Grocery List for Missing Ingredients
- From any recipe, tap "Add missing to grocery list"
- Simple checklist UI — check items off as you shop
- Persists locally

### 12. Recipe Difficulty & Time Filters
- Filter recipes by: Quick (<20 min), Medium (20-45 min), Long (45+ min)
- Filter by difficulty: Beginner, Intermediate, Advanced
- Persona-validated: Tom needs beginner recipes, Maria needs quick meals

### 13. Skill-Level Adaptation
- User sets their cooking skill level in onboarding/settings
- Recipes show difficulty labels
- Beginner users see simpler recipes first (no "julienne" or "deglaze")

---

## Could Have (Post-Launch Enhancements)

Nice additions for v1.2+ after validating product-market fit.

### 14. Photo-Based Ingredient Entry
- Take a photo of your fridge/pantry → AI identifies ingredients
- Uses on-device ML or API-based image recognition
- "Magic scan" feature — high wow factor for marketing

### 15. Voice-Based Ingredient Entry
- "Add chicken, rice, and broccoli" → speech-to-text → items added
- Uses device's built-in speech recognition

### 16. AI-Generated Recipe Suggestions
- When curated recipes don't match well, generate custom recipes using AI
- Clearly labeled as "AI Suggestion" for transparency
- Requires internet connection (API call)

### 17. Family Mode (Multi-Profile Dietary)
- Multiple dietary profiles in one household
- "Maria is lactose intolerant, kids eat everything, husband is low-carb"
- Recipes filtered to satisfy ALL active profiles simultaneously

### 18. Meal Planning Calendar
- Plan meals for the week using matched recipes
- Auto-generate grocery list for planned meals
- Push notification reminders: "Time to start making tonight's dinner!"

### 19. Cloud Sync & Account System
- Optional account creation (Supabase Auth)
- Sync pantry and favorites across devices
- Data export (JSON) and account deletion for GDPR compliance

### 20. Social Sharing
- Share recipes and "waste saved" stats to social media
- Deep links back to the app
- "Made this from my fridge!" shareable cards

---

## Won't Have Yet (Explicitly Out of Scope for MVP)

Documenting these to prevent scope creep.

- **Barcode scanning** — requires product database, too complex for MVP
- **Smart home integration** — connecting to smart fridges, too niche
- **Nutritional tracking / calorie counting** — Eat This Much does this, not our core value
- **Meal delivery integration** — partnerships with delivery services come later
- **User-generated recipe uploads** — community features require moderation, post-PMF
- **Multi-language support** — English-only for MVP
- **Tablet / iPad-specific layouts** — phone-first, tablet gets scaled phone layout
- **Apple Watch / WearOS** — companion apps are post-growth
- **Recipe video content** — text/image instructions only for MVP
- **Pantry sharing between households** — post-MVP social feature
- **Price comparison / store deals** — requires retail partnerships

---

## Feature Count Summary

| Priority | Count | Status |
|----------|-------|--------|
| Must Have | 8 features (launch blockers) | Build in Phase 5 |
| Should Have | 5 features (v1.1) | Build post-launch |
| Could Have | 7 features (v1.2+) | Build after PMF validation |
| Won't Have Yet | 11 features | Explicitly out of scope |

---

## MVP Feature Map (Must Haves → Screens)

| Feature | Primary Screen | Secondary Screen |
|---------|---------------|-----------------|
| Quick Pantry Management | Pantry Tab | Add Ingredient Modal |
| Recipe Matching Engine | Recipes Tab | Recipe Detail Screen |
| Smart Substitutions | Recipe Detail Screen | (inline) |
| Expiry Tracking | Pantry Tab (Expiring Soon) | Ingredient Edit |
| Dietary Filters | Settings Tab | Filter Sheet (Recipes) |
| Offline-First | (architecture, no screen) | — |
| Onboarding | Onboarding Flow (3 screens) | — |
| Core Navigation | Bottom Nav Bar | — |
