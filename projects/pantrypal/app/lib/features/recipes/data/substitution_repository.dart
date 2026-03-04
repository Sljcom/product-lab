import 'dart:convert';

import 'package:flutter/services.dart';
import 'package:pantrypal/features/recipes/domain/substitution.dart';

class SubstitutionRepository {
  List<Substitution>? _cachedSubstitutions;

  Future<List<Substitution>> loadSubstitutions() async {
    if (_cachedSubstitutions != null) return _cachedSubstitutions!;

    final jsonStr = await rootBundle.loadString('assets/data/substitutions.json');
    final List<Object?> jsonList = jsonDecode(jsonStr) as List<Object?>;
    _cachedSubstitutions = jsonList
        .map((item) => Substitution.fromJson(item as Map<String, Object?>))
        .toList();
    return _cachedSubstitutions!;
  }

  Future<List<Substitution>> findSubstitutionsFor(String ingredient) async {
    final all = await loadSubstitutions();
    final normalized = ingredient.toLowerCase().trim();
    return all
        .where((s) =>
            s.originalIngredient.toLowerCase() == normalized ||
            s.substituteIngredient.toLowerCase() == normalized)
        .toList();
  }
}
