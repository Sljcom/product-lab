import 'package:pantrypal/features/recipes/domain/recipe.dart';
import 'package:pantrypal/features/recipes/domain/substitution.dart';

class RecipeMatch {
  final Recipe recipe;
  final int matchedCount;
  final int totalCount;
  final List<String> matchedIngredients;
  final List<String> missingIngredients;
  final List<Substitution> availableSubstitutions;
  final bool usesExpiringIngredient;

  const RecipeMatch({
    required this.recipe,
    required this.matchedCount,
    required this.totalCount,
    required this.matchedIngredients,
    required this.missingIngredients,
    required this.availableSubstitutions,
    this.usesExpiringIngredient = false,
  });

  double get matchPercentage =>
      totalCount > 0 ? matchedCount / totalCount : 0.0;

  int get missingCount => totalCount - matchedCount;

  bool get isPerfectMatch => matchedCount == totalCount;

  bool get canMakeWithSubstitutions =>
      missingIngredients.every(
        (missing) => availableSubstitutions.any(
          (sub) => sub.originalIngredient.toLowerCase() == missing.toLowerCase(),
        ),
      );
}
