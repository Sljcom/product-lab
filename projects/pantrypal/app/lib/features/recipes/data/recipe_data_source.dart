import 'dart:convert';

import 'package:flutter/services.dart';
import 'package:pantrypal/features/recipes/domain/recipe.dart';

class RecipeDataSource {
  List<Recipe>? _cachedRecipes;

  Future<List<Recipe>> loadRecipes() async {
    if (_cachedRecipes != null) return _cachedRecipes!;

    final jsonStr = await rootBundle.loadString('assets/data/recipes.json');
    final List<Object?> jsonList = jsonDecode(jsonStr) as List<Object?>;
    _cachedRecipes = jsonList
        .map((item) => Recipe.fromJson(item as Map<String, Object?>))
        .toList();
    return _cachedRecipes!;
  }
}
