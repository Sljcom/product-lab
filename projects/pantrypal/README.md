# PantryPal

> A fridge-first meal planner & food waste reducer — tell it what you have, get meals you can make right now.

## Status
- [x] Phase 1: Ideation — Score 8/10 (Cycle 5)
- [x] Phase 2: Market Research — PASS
- [x] Phase 3: Persona Testing — PASS (3/5 would pay, 5/5 would use)
- [x] Phase 4: Design & Features — PASS (all gate criteria met)
- [x] Selection Gate — PASS (Score 8.28 — approved for development)
- [x] Phase 5: Development — COMPLETE (53 Dart files, 5383 lines)
- [x] Phase 6: Review — COMPLETE (persona walkthroughs, edge cases, known issues documented)

## Problem
Most meal planning apps work backwards: browse recipes, generate shopping list, go shopping, then cook. But most people don't plan — they open the fridge at 6pm and wonder what to make. Existing "ingredient-based" apps like SuperCook have terrible mobile UX, no substitution suggestions, and no awareness of what's about to expire.

Meanwhile, average US households waste $1,500/year in unused food.

## Solution
PantryPal works forward from what you already have. Quick ingredient entry (tap, voice, or photo), instant recipe suggestions ranked by how many of YOUR ingredients they use, smart substitutions to avoid store trips, and expiry-aware prioritization so nothing goes to waste.

## Target Audience
- Home cooks (130M+ Americans cook at home regularly)
- Budget-conscious families feeling food price inflation
- Sustainability-focused consumers reducing food waste
- Busy parents who face "what's for dinner?" decision fatigue daily
- Reddit: r/EatCheapAndHealthy (3.8M), r/MealPrepSunday (2.4M), r/Cooking (2M+)

## Key Differentiators
1. **Fridge-first, not recipe-first** — input what you have, get what you can make
2. **30-second interaction** — faster than SuperCook's tedious checkbox lists
3. **Smart substitution engine** — "No basil? Use parsley."
4. **Expiry-aware priority** — use what expires first
5. **Family mode** — accommodate multiple dietary needs
6. **Mobile-native** — Flutter for iOS + Android
7. **Offline-first** — works without internet

## Tech Stack
- **Platform:** Flutter (Dart) — iOS + Android
- **State Management:** Riverpod (`flutter_riverpod`)
- **Local Storage:** JSON files via `path_provider` + `shared_preferences` (offline-first)
- **Routing:** GoRouter (`go_router`)
- **UI:** Material 3 with custom green seed color theme
- **Recipe Data:** 30+ bundled recipes (JSON), 100+ substitution pairs
- **Note:** Changed from Isar to simple JSON file storage for maximum compatibility

## MVP Features (Must Haves)
1. Quick Pantry Management (tap-to-add ingredient grid)
2. Recipe Matching Engine (sorted by match %)
3. Smart Substitution Suggestions
4. Expiry Tracking & Priority
5. Dietary Filters (9 options)
6. Offline-First Architecture
7. 3-Screen Onboarding
8. Bottom Navigation (Pantry / Recipes / Settings)

## Budget
- **Startup cost:** $124 (Apple Developer $99 + Google Play $25)
- **Monthly infrastructure:** $0 (offline-first, no server)

## How to Run

```bash
# Prerequisites: Flutter SDK 3.16+
cd projects/pantrypal/app

# Install dependencies
flutter pub get

# Run on connected device or emulator
flutter run

# Analyze code
dart analyze
```

### Environment Variables
None required — PantryPal is fully offline-first with no backend.

## Phase 5 Development Status

### Completed Features
- [x] Project initialization (pubspec.yaml, analysis_options.yaml)
- [x] Core setup (Material 3 theme, constants, GoRouter routing)
- [x] Data layer (models, JSON storage, repositories)
- [x] Pantry feature (screen, add ingredient sheet, category grid, expiry tracking, swipe-to-delete)
- [x] Recipe matching engine (match %, expiry priority, substitutions, dietary/cuisine/time filters)
- [x] Recipe screens (list with sections, detail with ingredient status, filter sheet)
- [x] Smart substitution engine (100+ pairs, integrated into recipe matching)
- [x] 3-screen onboarding (welcome, pantry setup, dietary preferences)
- [x] Settings (dietary prefs, skill level, dark mode, data export, data deletion)
- [x] Privacy policy screen
- [x] About screen
- [x] Shared widgets (bottom nav, expiry badge, match badge, empty states)
- [x] Bundled recipe data (30+ recipes, 8 cuisines)
- [x] Bundled substitution data (100+ pairs)

### Architecture Note
Changed from Isar (deprecated/archived) to simple JSON file-based local storage via `path_provider`. All data stored as JSON in the app's documents directory. This is simpler, requires no code generation, and has no dependency compatibility risks.

## Phase 4 Deliverables
- `FEATURES.md` — MoSCoW feature list (8 Must Have, 5 Should Have, 7 Could Have, 11 Won't Have Yet)
- `USER-FLOW.md` — User journeys with all screens mapped
- `TECH-STACK.md` — Full dependency list and rationale
- `STRUCTURE.md` — ~58 files, feature-based architecture, data models, build order
- `MARKET-ANALYSIS.md` — Competitor analysis, market sizing
- `MONETIZATION.md` — Revenue model, cost analysis, projections
- `PERSONAS.md` — 5 personas with simulated journeys
