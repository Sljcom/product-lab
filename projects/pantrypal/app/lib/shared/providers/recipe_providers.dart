import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/features/recipes/data/recipe_data_source.dart';
import 'package:pantrypal/features/recipes/data/recipe_repository.dart';
import 'package:pantrypal/features/recipes/data/substitution_repository.dart';
import 'package:pantrypal/features/recipes/domain/cuisine_type.dart';
import 'package:pantrypal/features/recipes/domain/difficulty.dart';
import 'package:pantrypal/features/recipes/domain/recipe_match.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:pantrypal/shared/providers/preferences_providers.dart';

final recipeDataSourceProvider = Provider<RecipeDataSource>((ref) {
  return RecipeDataSource();
});

final substitutionRepositoryProvider = Provider<SubstitutionRepository>((ref) {
  return SubstitutionRepository();
});

final recipeRepositoryProvider = Provider<RecipeRepository>((ref) {
  final dataSource = ref.watch(recipeDataSourceProvider);
  final substitutionRepo = ref.watch(substitutionRepositoryProvider);
  return RecipeRepository(dataSource, substitutionRepo);
});

// UI filter state
final cuisineFilterProvider = StateProvider<CuisineType?>((ref) => null);
final timeFilterProvider = StateProvider<int?>((ref) => null);
final difficultyFilterProvider = StateProvider<Difficulty?>((ref) => null);

final recipeMatchesProvider = FutureProvider<List<RecipeMatch>>((ref) async {
  final repository = ref.watch(recipeRepositoryProvider);
  final pantryItems = ref.watch(pantryItemsProvider);
  final preferences = ref.watch(preferencesProvider);
  final cuisineFilter = ref.watch(cuisineFilterProvider);
  final timeFilter = ref.watch(timeFilterProvider);
  final difficultyFilter = ref.watch(difficultyFilterProvider);

  return repository.getMatches(
    pantryItems: pantryItems,
    dietaryFilters: preferences.dietaryFilters,
    cuisineFilter: cuisineFilter,
    difficultyFilter: difficultyFilter,
    maxTimeMinutes: timeFilter,
  );
});
