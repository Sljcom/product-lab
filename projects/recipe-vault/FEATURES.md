# Feature Planning: RecipeVault (MoSCoW)

## Must Have (MVP Core)

### Recipe Management
- **Add recipe** — title, description, servings count, prep time, cook time, ingredients (quantity + unit + name), instructions (numbered steps), tags (vegan, gluten-free, quick, etc.), cover photo upload
- **Edit recipe** — all fields editable post-save
- **Delete recipe** — with confirmation
- **Recipe list view** — grid of recipe cards (photo + title + cook time + tags)
- **Recipe search** — real-time search by title, ingredient, or tag
- **Recipe filter** — filter by tag (single or multi-select)
- **Full recipe view** — beautiful single-recipe page with all details

### Ingredient Scaling
- **Serving size adjuster** — increment/decrement buttons on recipe view page
- **Smart fraction display** — scale shows "1½ cups" not "1.5 cups"; handles 1/4, 1/3, 2/3 fractions
- **Non-scalable markers** — mark ingredients as "to taste" (salt, spices) — these don't scale

### Meal Calendar (7-Day Planner)
- **Weekly meal planner** — calendar grid (Mon-Sun × Breakfast/Lunch/Dinner)
- **Add meal** — search your recipe library and assign to a slot
- **Remove meal** — clear a meal slot
- **View current week** — default view; navigate to next/previous week

### Grocery List
- **Auto-generate from meal plan** — combines all ingredients from the week's planned meals
- **Category grouping** — organizes by Produce, Dairy, Meat, Pantry, Frozen, Other
- **Quantity aggregation** — combines duplicate ingredients ("2 cups + 1 cup = 3 cups milk")
- **Check-off items** — tap to cross off as you shop
- **Manual add** — add extra items not from recipes
- **Clear completed** — remove all checked items

### User Accounts & Sync
- **Auth** — email/password + Google OAuth (Supabase Auth)
- **Local-first** — recipes stored in IndexedDB (works offline immediately after first load)
- **Cloud sync** — for Pro users: sync to Supabase, accessible on any device
- **Progressive Web App (PWA)** — "Add to Home Screen" install, offline support

### Core UX
- **Cookie consent** — GDPR-compliant banner, Accept/Reject equally prominent
- **Privacy policy page** (/privacy)
- **Mobile responsive** — designed mobile-first (grocery list is used on phone in stores)
- **Keyboard navigation** — all core actions accessible without mouse

---

## Should Have

- **Recipe collections** — organize recipes beyond tags into named collections ("Italian Classics," "Weeknight Dinners")
- **"I made this" button** — log that you cooked a recipe today; stores a cook history
- **Print recipe** — print-optimized single-recipe layout (browser print dialog)
- **Duplicate recipe** — create a copy of a recipe to modify (for variations)
- **Notes on recipe** — personal notes field (separate from instructions) for reminders like "use less salt next time"
- **Dietary tag system** — preset tags: Vegan, Vegetarian, Gluten-Free, Dairy-Free, Quick (<30min), Kid-Friendly
- **Recently viewed** — show last 5 visited recipes on home screen
- **Offline indicator** — show sync status (synced / offline / syncing)

---

## Could Have (Post-launch)

- **URL recipe import** — paste any URL and attempt to auto-parse title/ingredients/instructions (Pro)
- **Shareable recipe links** — share a recipe via URL; viewer sees beautiful public recipe card with "Save to RecipeVault" prompt (Pro)
- **PDF/image recipe export** — download recipe as styled PDF card or image (Pro)
- **Recipe import from Paprika XML** — help Paprika migrants bring their recipes over
- **Nutrition info** — rough macro estimates (using a free nutrition API)
- **Cook timers** — in-app timer for each recipe step
- **Photo gallery per recipe** — multiple photos (before, process, final dish)
- **Voice input for ingredients** — dictate while cooking without touching screen
- **Public recipe discovery** — browse publicly shared recipes from other users

---

## Won't Have (Yet)

- **AI-generated recipes** — out of scope at MVP
- **Native mobile apps** — PWA covers mobile; App Store publishing post-launch
- **Shopping delivery integration** — no Instacart/Amazon Fresh API
- **Team/family shared accounts** — single user only at MVP
- **Meal plan templates** — no pre-built 7-day plans
- **Calorie/macro tracking** — not a nutrition tracker
- **Restaurant/takeout integration** — recipes only

---

## Privacy & GDPR Checklist

- [x] No unnecessary data collection — only email (auth), recipe data the user enters
- [x] Cookie consent banner — GDPR-compliant (Accept + Reject equally visible)
- [x] Analytics loaded only after consent
- [x] localStorage/IndexedDB: only recipe data (functional, not tracking) — no consent needed
- [x] Delete account + data export features planned (Settings page)
- [x] Privacy policy page planned (/privacy)
- [x] Recipe photos stored in user's own Supabase Storage bucket (RLS enforced)
- [x] Rate limiting on auth endpoints
- [x] HTTPS enforced (Vercel)
- [x] Input sanitization on all recipe text fields
- [x] RLS on all Supabase tables (user only sees their own data)
- [x] No secrets in client code
