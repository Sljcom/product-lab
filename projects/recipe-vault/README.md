# RecipeVault

> A beautiful, offline-first personal cookbook. Save recipes, scale ingredients, plan your weekly meals, and auto-generate organized grocery lists.

## Status

- [x] Phase 2: Market Research — PASSED
- [x] Phase 3: Persona Testing — PASSED  
- [x] Phase 4: Design & Features — PASSED
- [x] Phase 5: Development — COMPLETE (54 source files, 0 TS errors)
- [x] Phase 6: Review — COMPLETE

## Quick Start (Development)

### Prerequisites
- Node.js 18+ and npm
- (Optional for Pro features) Supabase account

### Install & Run

```bash
cd app
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Architecture

### Offline-First
- **IndexedDB** stores recipes and meal plans locally
- App works immediately, even without internet
- No server required for MVP

### Type-Safe
- TypeScript strict mode (0 errors)
- Proper interfaces for Recipe, MealPlan, GroceryList, User
- Zustand stores with full type inference

### Warm, Intentional Design
- Brand colors: cream background (#FAFAF7), warm orange accent (#C2410C), stone text (#1C1917)
- Typography: Lora serif (editorial feel) + DM Sans (modern UI)
- Built with Tailwind CSS for responsive, utility-first styling
- Lucide React icons (no emojis)

## Core Features (MVP)

### Recipes
- Save recipes with photos, ingredients, cooking time
- Search by title, ingredient, or tag
- Filter by dietary restrictions (vegan, gluten-free, etc.)
- Organize with tags

### Ingredient Scaling
- Adjust servings with +/- buttons
- Smart fraction display (½, ⅓, ¾)
- Mark ingredients as "to taste" (don't scale)

### Weekly Meal Planner
- 7-day calendar (Monday-Sunday × Breakfast/Lunch/Dinner)
- Drag recipes into meal slots
- Easy meal swapping

### Smart Grocery List
- Auto-generated from planned meals
- Grouped by category (Produce, Dairy, Meat, Pantry, Frozen)
- Combines duplicate ingredients ("2 cups + 1 cup = 3 cups milk")
- Check off items as you shop
- Optimized for phone use in grocery stores

### Guest Mode
- Use the app immediately without logging in
- Recipes stored locally in your browser
- No account required

### Pro Features (Coming)
- Cloud sync across devices
- Public recipe sharing
- Recipe import from URLs
- Data export to JSON/PDF

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Build** | Vite + TypeScript |
| **UI** | React 19 |
| **Styling** | TailwindCSS |
| **State** | Zustand |
| **Storage** | IndexedDB (idb) |
| **Cloud** | Supabase (deferred) |
| **Icons** | Lucide React |
| **Fonts** | Google Fonts (Lora + DM Sans) |

## Project Structure

```
app/
├── src/
│   ├── types/          # TypeScript interfaces (Recipe, MealPlan, GroceryList)
│   ├── lib/            # Utilities (scaling, fractions, dates, IndexedDB)
│   ├── store/          # Zustand (auth, UI state)
│   ├── hooks/          # Domain hooks (useRecipes, useMealPlan, useGroceryList)
│   ├── components/     # Reusable UI + icons + illustrations
│   ├── features/       # Page components (Recipes, MealPlan, Grocery, Settings)
│   ├── App.tsx         # Main router
│   ├── main.tsx        # Entry point
│   └── index.css       # Tailwind + fonts
├── .env                # Local config (Supabase stubs, DEMO_MODE=true)
├── .env.example        # Template for deployment
├── tailwind.config.ts  # Brand colors + fonts
└── vite.config.ts      # Dev server config
```

## Development

### Code Style
- TypeScript strict mode
- Props interface above component
- Functional components only
- Co-locate related files
- Use Lucide icons only (no emojis)

### Useful Commands
```bash
npm run dev       # Start dev server (localhost:5173)
npm run build     # Production bundle
npm run lint      # ESLint check
npm run preview   # Preview production build locally
```

### Environment Variables

| Variable | Purpose | Local Value |
|----------|---------|------------|
| `VITE_SUPABASE_URL` | Supabase API | http://localhost:54321 |
| `VITE_SUPABASE_ANON_KEY` | Supabase key | (stub) |
| `VITE_APP_URL` | App URL | http://localhost:5173 |
| `VITE_DEMO_MODE` | Mock data | true (MVP) |

## Feature Checklist (MVP)

- [x] Recipe CRUD (add, edit, delete, view)
- [x] Recipe library grid with search + tag filter
- [x] Recipe detail page with hero photo
- [x] Ingredient scaling with fraction display
- [x] 7-day meal calendar (Mon-Sun x B/L/D)
- [x] Auto-generated categorized grocery list
- [x] Grocery item check-off with manual add
- [x] Landing page with feature showcase
- [x] Settings page (export data, delete all, cookie prefs)
- [x] Login/signup pages (stubs — guest mode fully functional)
- [x] Pro upgrade page with pricing comparison
- [x] Privacy policy page (GDPR)
- [x] Cookie consent banner (Accept/Reject equal)
- [x] Custom SVG illustrations (4 empty states + logo)
- [x] Mobile bottom tab navigation
- [x] DevToolsPanel (dev-only toolbar)
- [x] Supabase migrations (profiles, recipes, meal_plans, RLS, storage)
- [ ] Auth wiring (Supabase Auth — app works in guest mode)
- [ ] Cloud sync (Pro feature)
- [ ] Stripe checkout (Pro upgrade)
- [ ] PWA manifest

## Design References

- **Visual inspiration:** Kinfolk Magazine, Paprika, Notion, Ottolenghi cookbooks
- **Colors:** Warm, food-forward palette (orange + cream + stone)
- **Typography:** Editorial serif + modern sans-serif pair
- **UI Philosophy:** Clean, spacious, nourishing – like a beautiful cookbook

## Privacy & GDPR

- No unnecessary data collection
- Recipes stored locally (no cloud sync in MVP)
- When cloud features launch:
  - Explicit consent required for sync
  - Delete account & export data features
  - Privacy policy page
  - RLS enforced in Supabase
  - No third-party tracking

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires IndexedDB support

## License

MIT (pending)

---

**RecipeVault** — Save your recipes, plan your meals, organize your kitchen.
