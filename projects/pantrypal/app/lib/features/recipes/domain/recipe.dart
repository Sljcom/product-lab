import 'package:pantrypal/features/recipes/domain/cuisine_type.dart';
import 'package:pantrypal/features/recipes/domain/difficulty.dart';

class RecipeIngredient {
  final String name;
  final String displayText;
  final bool isOptional;

  const RecipeIngredient({
    required this.name,
    required this.displayText,
    this.isOptional = false,
  });

  factory RecipeIngredient.fromJson(Map<String, Object?> json) {
    return RecipeIngredient(
      name: json['name'] as String,
      displayText: json['displayText'] as String,
      isOptional: json['isOptional'] as bool? ?? false,
    );
  }

  Map<String, Object?> toJson() => {
    'name': name,
    'displayText': displayText,
    'isOptional': isOptional,
  };
}

class Recipe {
  final String id;
  final String title;
  final String description;
  final List<RecipeIngredient> ingredients;
  final List<String> steps;
  final int cookTimeMinutes;
  final int prepTimeMinutes;
  final int servings;
  final Difficulty difficulty;
  final CuisineType cuisineType;
  final List<String> dietaryTags;

  const Recipe({
    required this.id,
    required this.title,
    required this.description,
    required this.ingredients,
    required this.steps,
    required this.cookTimeMinutes,
    required this.prepTimeMinutes,
    required this.servings,
    required this.difficulty,
    required this.cuisineType,
    required this.dietaryTags,
  });

  int get totalTimeMinutes => cookTimeMinutes + prepTimeMinutes;

  List<String> get ingredientNames =>
      ingredients.map((i) => i.name).toList();

  factory Recipe.fromJson(Map<String, Object?> json) {
    return Recipe(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String,
      ingredients: (json['ingredients'] as List<Object?>)
          .map((i) => RecipeIngredient.fromJson(i as Map<String, Object?>))
          .toList(),
      steps: (json['steps'] as List<Object?>).cast<String>(),
      cookTimeMinutes: json['cookTimeMinutes'] as int,
      prepTimeMinutes: json['prepTimeMinutes'] as int,
      servings: json['servings'] as int,
      difficulty: Difficulty.values.firstWhere(
        (d) => d.name == json['difficulty'] as String,
        orElse: () => Difficulty.beginner,
      ),
      cuisineType: CuisineType.values.firstWhere(
        (c) => c.name == json['cuisineType'] as String,
        orElse: () => CuisineType.other,
      ),
      dietaryTags: (json['dietaryTags'] as List<Object?>).cast<String>(),
    );
  }
}
