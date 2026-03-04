# Project Structure: PantryPal

> Full project architecture and directory layout
> **Date:** 2026-02-16 | **Phase:** 4 — Design & Feature Planning

---

## Architecture Overview

PantryPal is an **offline-first Flutter mobile app** using a feature-based architecture. All data lives on-device in Isar (local NoSQL database). The app ships with a bundled recipe database (200+ recipes as JSON) and a substitution database (300+ ingredient pairs).

### Architecture Pattern: Feature-Based with Data/Domain/Presentation Layers

```
┌─────────────────────────────────────────────────┐
│                  Presentation                    │
│   (Screens, Widgets, UI State via Riverpod)      │
├─────────────────────────────────────────────────┤
│                    Domain                        │
│   (Models, Interfaces, Business Logic)           │
├─────────────────────────────────────────────────┤
│                     Data                         │
│   (Repositories, Data Sources, Isar Database)    │
├─────────────────────────────────────────────────┤
│              Local Storage (Isar)                │
│   + Bundled Assets (recipes.json, subs.json)     │
└─────────────────────────────────────────────────┘
```

---

## Directory Structure

```
projects/pantrypal/app/
├── pubspec.yaml                        # Dependencies
├── analysis_options.yaml               # Strict Dart linting rules
├── assets/
│   ├── data/
│   │   ├── recipes.json                # 200+ curated recipes
│   │   └── substitutions.json          # 300+ ingredient substitution pairs
│   ├── images/
│   │   ├── onboarding/                 # Onboarding illustrations
│   │   │   ├── welcome.png
│   │   │   ├── pantry_setup.png
│   │   │   └── dietary.png
│   │   ├── empty_states/               # Empty state illustrations
│   │   │   ├── empty_pantry.png
│   │   │   └── no_recipes.png
│   │   └── app_icon.png
│   └── fonts/                          # Custom fonts (if needed)
│
├── lib/
│   ├── main.dart                       # App entry point, Isar initialization
│   ├── app.dart                        # MaterialApp, GoRouter, ProviderScope
│   │
│   ├── core/
│   │   ├── constants/
│   │   │   ├── app_constants.dart      # App-wide constants (max items, etc.)
│   │   │   └── ingredient_categories.dart # Category definitions & icons
│   │   ├── theme/
│   │   │   ├── app_theme.dart          # Material 3 theme (light + dark)
│   │   │   └── app_colors.dart         # Color scheme seed + custom colors
│   │   ├── utils/
│   │   │   ├── date_utils.dart         # Expiry date helpers
│   │   │   └── string_utils.dart       # Text normalization for matching
│   │   └── extensions/
│   │       └── context_extensions.dart # Theme/MediaQuery shortcuts
│   │
│   ├── features/
│   │   ├── onboarding/
│   │   │   ├── domain/
│   │   │   │   └── onboarding_state.dart       # Onboarding completion state
│   │   │   └── presentation/
│   │   │       ├── onboarding_screen.dart       # PageView with 3 screens
│   │   │       ├── welcome_page.dart            # Screen 1: Welcome
│   │   │       ├── pantry_setup_page.dart       # Screen 2: Quick pantry setup
│   │   │       └── dietary_page.dart            # Screen 3: Dietary preferences
│   │   │
│   │   ├── pantry/
│   │   │   ├── data/
│   │   │   │   ├── pantry_repository.dart       # CRUD for pantry items (Isar)
│   │   │   │   └── ingredient_data_source.dart  # Loads ingredient catalog from assets
│   │   │   ├── domain/
│   │   │   │   ├── pantry_item.dart             # Isar model: id, name, category, quantity, expiryDate, addedAt
│   │   │   │   ├── ingredient.dart              # Catalog ingredient (name, category, icon, commonNames)
│   │   │   │   └── ingredient_category.dart     # Enum: Produce, Dairy, Meat, Grains, Spices, Canned, Frozen, Condiments
│   │   │   └── presentation/
│   │   │       ├── pantry_screen.dart           # Main pantry tab
│   │   │       ├── expiring_soon_section.dart   # Top section showing expiring items
│   │   │       ├── pantry_category_section.dart # Collapsible category group
│   │   │       ├── pantry_item_tile.dart        # Individual item with swipe actions
│   │   │       ├── add_ingredient_sheet.dart    # Bottom sheet: search + category grid
│   │   │       └── ingredient_grid.dart         # Tappable ingredient grid (reused in onboarding)
│   │   │
│   │   ├── recipes/
│   │   │   ├── data/
│   │   │   │   ├── recipe_repository.dart       # Recipe queries & matching
│   │   │   │   ├── recipe_data_source.dart      # Loads recipes from bundled JSON
│   │   │   │   └── substitution_repository.dart # Substitution pair lookups
│   │   │   ├── domain/
│   │   │   │   ├── recipe.dart                  # Model: id, title, description, ingredients[], steps[], cookTime, prepTime, servings, difficulty, cuisineType, dietaryTags[], imageAsset
│   │   │   │   ├── recipe_ingredient.dart       # Model: name, quantity, unit, isOptional
│   │   │   │   ├── recipe_match.dart            # Model: recipe, matchedCount, totalCount, matchPercentage, missingIngredients[], substitutions[]
│   │   │   │   ├── substitution.dart            # Model: originalIngredient, substituteIngredient, notes
│   │   │   │   ├── cuisine_type.dart            # Enum: Indian, Mexican, Asian, Italian, American, MiddleEastern, Mediterranean, Other
│   │   │   │   ├── difficulty.dart              # Enum: Beginner, Intermediate, Advanced
│   │   │   │   └── dietary_tag.dart             # Enum: Vegetarian, Vegan, GlutenFree, DairyFree, NutFree, Halal, Kosher, LowCarb, Pescatarian
│   │   │   └── presentation/
│   │   │       ├── recipes_screen.dart          # Main recipes tab
│   │   │       ├── recipe_card.dart             # Card: image, title, match %, time, difficulty
│   │   │       ├── recipe_detail_screen.dart    # Full recipe: ingredients, steps, substitutions
│   │   │       ├── recipe_filter_sheet.dart     # Bottom sheet: cuisine, time, difficulty, match level
│   │   │       ├── ingredient_status_tile.dart  # ✅ have / ❌ missing / 🔄 substitute
│   │   │       └── cooking_complete_sheet.dart  # Post-cook summary + waste saved
│   │   │
│   │   └── settings/
│   │       ├── data/
│   │       │   └── preferences_repository.dart  # User preferences (Isar or SharedPreferences)
│   │       ├── domain/
│   │       │   └── user_preferences.dart        # Model: dietaryFilters[], skillLevel, onboardingComplete, darkMode
│   │       └── presentation/
│   │           ├── settings_screen.dart          # Settings tab
│   │           ├── dietary_preferences_section.dart # Toggle dietary filters
│   │           ├── skill_level_section.dart      # Cooking skill picker
│   │           ├── privacy_policy_screen.dart    # In-app privacy policy
│   │           ├── about_screen.dart             # App info, version
│   │           └── data_management_section.dart  # Export/clear data
│   │
│   ├── shared/
│   │   ├── widgets/
│   │   │   ├── app_bottom_nav.dart              # Bottom navigation bar (3 tabs)
│   │   │   ├── expiry_badge.dart                # Color-coded expiry indicator (green/yellow/red)
│   │   │   ├── match_badge.dart                 # Recipe match indicator (🟢🟡🔴)
│   │   │   ├── section_header.dart              # Collapsible section header
│   │   │   ├── empty_state.dart                 # Generic empty state with illustration + CTA
│   │   │   └── loading_indicator.dart           # Consistent loading spinner
│   │   ├── providers/
│   │   │   ├── pantry_providers.dart            # Riverpod providers for pantry state
│   │   │   ├── recipe_providers.dart            # Riverpod providers for recipe matching
│   │   │   ├── preferences_providers.dart       # Riverpod providers for user preferences
│   │   │   └── database_provider.dart           # Isar instance provider
│   │   └── models/
│   │       └── (shared models live in feature domains — no shared models needed for MVP)
│   │
│   └── routing/
│       └── app_router.dart                      # GoRouter config: ShellRoute with bottom nav
│
├── test/
│   ├── features/
│   │   ├── pantry/
│   │   │   └── data/
│   │   │       └── pantry_repository_test.dart  # CRUD operations
│   │   ├── recipes/
│   │   │   └── data/
│   │   │       ├── recipe_repository_test.dart  # Matching algorithm
│   │   │       └── substitution_repository_test.dart # Substitution lookups
│   │   └── settings/
│   │       └── data/
│   │           └── preferences_repository_test.dart # Preferences CRUD
│   └── core/
│       └── utils/
│           └── date_utils_test.dart             # Expiry date helpers
│
├── android/                             # Android platform config (auto-generated)
├── ios/                                 # iOS platform config (auto-generated)
└── .gitignore
```

---

## Data Models (Isar Collections)

### PantryItem

```dart
@collection
class PantryItem {
  Id id = Isar.autoIncrement;
  late String name;              // "Chicken Breast"
  @enumerated
  late IngredientCategory category; // IngredientCategory.meat
  String? quantity;              // "2 lbs" (optional, free-text)
  DateTime? expiryDate;         // null = no expiry set
  late DateTime addedAt;        // when added to pantry
}
```

### Recipe

```dart
@collection
class Recipe {
  Id id = Isar.autoIncrement;
  late String title;             // "Tomato & Egg Stir-Fry"
  late String description;       // Brief description
  late List<String> ingredients; // ["4 eggs", "2 tomatoes", ...]
  late List<String> ingredientNames; // ["eggs", "tomatoes", ...] — normalized for matching
  late List<String> steps;       // Step-by-step instructions
  late int cookTimeMinutes;      // 15
  late int prepTimeMinutes;      // 10
  late int servings;             // 2
  @enumerated
  late Difficulty difficulty;    // Difficulty.beginner
  @enumerated
  late CuisineType cuisineType;  // CuisineType.indian
  late List<String> dietaryTags; // ["vegetarian", "gluten-free"]
  String? imageAsset;            // Asset path to recipe image
}
```

### Substitution

```dart
@collection
class Substitution {
  Id id = Isar.autoIncrement;
  late String originalIngredient;    // "basil"
  late String substituteIngredient;  // "parsley"
  String? notes;                     // "Use dried oregano for Italian dishes"
}
```

### UserPreferences

```dart
@collection
class UserPreferences {
  Id id = 0; // Singleton — always id 0
  late List<String> dietaryFilters;  // ["vegetarian", "gluten-free"]
  late String skillLevel;            // "beginner", "intermediate", "advanced"
  late bool onboardingComplete;
  late bool darkMode;
}
```

---

## Recipe Matching Algorithm

The core value of PantryPal is the recipe matching engine. Here's how it works:

```
Input: User's pantry items (list of normalized ingredient names)
       User's dietary filters
       User's skill level

Process:
  1. Load all recipes from Isar
  2. Filter by dietary tags (exclude recipes that don't match user's filters)
  3. Filter by skill level (optionally prioritize recipes at/below user's level)
  4. For each recipe:
     a. Normalize recipe ingredient names (lowercase, strip plurals, strip quantities)
     b. Match against pantry items (fuzzy matching: "tomatoes" matches "tomato")
     c. Count matched vs total ingredients
     d. Calculate match percentage
     e. Check substitution database for any missing ingredients
     f. If recipe has expiring pantry items, add expiry priority boost
  5. Sort results:
     a. Primary: Expiry-priority recipes first (uses expiring ingredients)
     b. Secondary: Match percentage (highest first)
     c. Tertiary: Cook time (shortest first)
  6. Group into sections: "Use Expiring First", "Perfect Match", "Almost There"

Output: List<RecipeMatch> — sorted recipe matches with metadata
```

### Ingredient Normalization

```
"2 large tomatoes"     → "tomato"
"1 cup chicken breast" → "chicken"
"3 cloves garlic"      → "garlic"
"salt and pepper"      → ["salt", "pepper"]
"olive oil"            → "olive oil"
```

- Strip quantities and units
- Lowercase
- Singularize (remove trailing 's' for common cases)
- Maintain a synonym map: {"aubergine": "eggplant", "courgette": "zucchini", "capsicum": "bell pepper"}

---

## Routing

```dart
// GoRouter with ShellRoute for bottom navigation
GoRouter(
  initialLocation: '/recipes',
  redirect: (context, state) {
    // If onboarding not complete, redirect to onboarding
    if (!onboardingComplete && state.matchedLocation != '/onboarding') {
      return '/onboarding';
    }
    return null;
  },
  routes: [
    GoRoute(
      path: '/onboarding',
      builder: (_, __) => const OnboardingScreen(),
    ),
    ShellRoute(
      builder: (_, state, child) => AppShell(child: child),
      routes: [
        GoRoute(
          path: '/pantry',
          builder: (_, __) => const PantryScreen(),
        ),
        GoRoute(
          path: '/recipes',
          builder: (_, __) => const RecipesScreen(),
          routes: [
            GoRoute(
              path: ':id',
              builder: (_, state) => RecipeDetailScreen(
                recipeId: int.parse(state.pathParameters['id']!),
              ),
            ),
          ],
        ),
        GoRoute(
          path: '/settings',
          builder: (_, __) => const SettingsScreen(),
          routes: [
            GoRoute(path: 'privacy', builder: (_, __) => const PrivacyPolicyScreen()),
            GoRoute(path: 'about', builder: (_, __) => const AboutScreen()),
          ],
        ),
      ],
    ),
  ],
)
```

---

## State Management (Riverpod Providers)

### Core Providers

```dart
// Database instance
final isarProvider = Provider<Isar>((ref) => throw UnimplementedError('Initialized in main'));

// Pantry
final pantryRepositoryProvider = Provider<PantryRepository>((ref) => ...);
final pantryItemsProvider = StreamProvider<List<PantryItem>>((ref) => ...);
final expiringItemsProvider = Provider<List<PantryItem>>((ref) => ...);

// Recipes
final recipeRepositoryProvider = Provider<RecipeRepository>((ref) => ...);
final recipeMatchesProvider = Provider<List<RecipeMatch>>((ref) => ...);
final filteredRecipesProvider = Provider<List<RecipeMatch>>((ref) => ...);

// Substitutions
final substitutionRepositoryProvider = Provider<SubstitutionRepository>((ref) => ...);

// Preferences
final preferencesProvider = StateNotifierProvider<PreferencesNotifier, UserPreferences>((ref) => ...);

// Filters (UI state)
final cuisineFilterProvider = StateProvider<CuisineType?>((ref) => null);
final timeFilterProvider = StateProvider<int?>((ref) => null); // max minutes
final difficultyFilterProvider = StateProvider<Difficulty?>((ref) => null);
```

---

## File Count Summary

| Category | Count |
|----------|-------|
| Dart source files (lib/) | ~40 |
| Test files | ~6 |
| Asset files (data + images) | ~8 |
| Config files | ~4 |
| **Total files** | **~58** |

---

## Build & Development Notes

### Build Commands

```bash
# Install dependencies
flutter pub get

# Run code generation (Isar models, Riverpod, JSON serialization)
dart run build_runner build --delete-conflicting-outputs

# Analyze code (must pass with 0 issues)
dart analyze

# Run tests
flutter test
```

### Build Order (Phase 5)

1. **Project initialization** — flutter create, pubspec.yaml, analysis_options.yaml
2. **Core setup** — theme, constants, routing, Isar init
3. **Data layer** — Isar models, recipe/substitution JSON data, repositories
4. **Pantry feature** — pantry screen, add ingredient, expiry tracking
5. **Recipe matching** — matching algorithm, recipe screen, recipe detail
6. **Substitutions** — substitution engine integrated into recipe matching
7. **Onboarding** — 3-screen onboarding flow
8. **Settings** — dietary preferences, skill level, privacy policy, data management
9. **Polish** — empty states, error states, loading states, theming
10. **Testing** — unit tests for matching algorithm and substitution engine
