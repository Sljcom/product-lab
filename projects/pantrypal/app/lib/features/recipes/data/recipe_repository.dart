import 'package:pantrypal/core/utils/date_utils.dart';
import 'package:pantrypal/core/utils/string_utils.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/features/recipes/data/recipe_data_source.dart';
import 'package:pantrypal/features/recipes/data/substitution_repository.dart';
import 'package:pantrypal/features/recipes/domain/cuisine_type.dart';
import 'package:pantrypal/features/recipes/domain/difficulty.dart';
import 'package:pantrypal/features/recipes/domain/recipe.dart';
import 'package:pantrypal/features/recipes/domain/recipe_match.dart';
import 'package:pantrypal/features/recipes/domain/substitution.dart';

class RecipeRepository {
  final RecipeDataSource _dataSource;
  final SubstitutionRepository _substitutionRepo;

  RecipeRepository(this._dataSource, this._substitutionRepo);

  Future<List<RecipeMatch>> getMatches({
    required List<PantryItem> pantryItems,
    List<String> dietaryFilters = const [],
    CuisineType? cuisineFilter,
    Difficulty? difficultyFilter,
    int? maxTimeMinutes,
  }) async {
    final recipes = await _dataSource.loadRecipes();
    final substitutions = await _substitutionRepo.loadSubstitutions();
    final pantryNames = pantryItems.map((i) => i.name).toList();

    final expiringNames = pantryItems
        .where((item) {
          final status = ExpiryDateUtils.getStatus(item.expiryDate);
          return status == ExpiryStatus.urgent ||
              status == ExpiryStatus.warning;
        })
        .map((i) => i.name)
        .toSet();

    final matches = <RecipeMatch>[];

    for (final recipe in recipes) {
      // Apply dietary filters
      if (dietaryFilters.isNotEmpty) {
        final recipeTags = recipe.dietaryTags.map((t) => t.toLowerCase()).toSet();
        final filterTags = dietaryFilters.map((f) => f.toLowerCase()).toSet();
        if (!filterTags.every((f) => recipeTags.contains(f))) continue;
      }

      // Apply cuisine filter
      if (cuisineFilter != null && recipe.cuisineType != cuisineFilter) continue;

      // Apply difficulty filter
      if (difficultyFilter != null && recipe.difficulty != difficultyFilter) continue;

      // Apply time filter
      if (maxTimeMinutes != null && recipe.totalTimeMinutes > maxTimeMinutes) continue;

      // Match ingredients
      final matched = <String>[];
      final missing = <String>[];

      for (final recipeIngredient in recipe.ingredients) {
        if (recipeIngredient.isOptional) continue;

        final hasIngredient = pantryNames.any(
          (pantryName) =>
              StringUtils.ingredientsMatch(pantryName, recipeIngredient.name),
        );

        if (hasIngredient) {
          matched.add(recipeIngredient.name);
        } else {
          missing.add(recipeIngredient.name);
        }
      }

      final requiredCount = recipe.ingredients
          .where((i) => !i.isOptional)
          .length;

      // Find substitutions for missing ingredients
      final availableSubs = <Substitution>[];
      for (final missingItem in missing) {
        final subs = substitutions.where((s) {
          final matchesOriginal =
              StringUtils.ingredientsMatch(s.originalIngredient, missingItem);
          final hasSub = pantryNames.any(
            (p) => StringUtils.ingredientsMatch(p, s.substituteIngredient),
          );
          return matchesOriginal && hasSub;
        }).toList();
        availableSubs.addAll(subs);
      }

      // Check if recipe uses expiring ingredients
      final usesExpiring = matched.any(
        (m) => expiringNames.any(
          (e) => StringUtils.ingredientsMatch(e, m),
        ),
      );

      if (matched.isNotEmpty) {
        matches.add(RecipeMatch(
          recipe: recipe,
          matchedCount: matched.length,
          totalCount: requiredCount,
          matchedIngredients: matched,
          missingIngredients: missing,
          availableSubstitutions: availableSubs,
          usesExpiringIngredient: usesExpiring,
        ));
      }
    }

    // Sort: expiring first, then by match percentage, then by cook time
    matches.sort((a, b) {
      if (a.usesExpiringIngredient && !b.usesExpiringIngredient) return -1;
      if (!a.usesExpiringIngredient && b.usesExpiringIngredient) return 1;

      final matchCompare = b.matchPercentage.compareTo(a.matchPercentage);
      if (matchCompare != 0) return matchCompare;

      return a.recipe.totalTimeMinutes.compareTo(b.recipe.totalTimeMinutes);
    });

    return matches;
  }

  Future<Recipe?> getById(String id) async {
    final recipes = await _dataSource.loadRecipes();
    try {
      return recipes.firstWhere((r) => r.id == id);
    } catch (_) {
      return null;
    }
  }
}
