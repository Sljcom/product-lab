class StringUtils {
  static final Map<String, String> _synonyms = {
    'aubergine': 'eggplant',
    'courgette': 'zucchini',
    'capsicum': 'bell pepper',
    'coriander': 'cilantro',
    'rocket': 'arugula',
    'spring onion': 'green onion',
    'scallion': 'green onion',
    'prawns': 'shrimp',
    'mince': 'ground beef',
    'minced meat': 'ground beef',
    'caster sugar': 'superfine sugar',
    'icing sugar': 'powdered sugar',
    'plain flour': 'all-purpose flour',
    'self-raising flour': 'self-rising flour',
    'single cream': 'light cream',
    'double cream': 'heavy cream',
  };

  static String normalize(String ingredient) {
    var normalized = ingredient.toLowerCase().trim();

    // Remove quantities and units
    normalized = normalized.replaceAll(
      RegExp(r'^\d+[\s/]*\d*\s*(cups?|tbsp|tsp|tablespoons?|teaspoons?|oz|ounces?|lbs?|pounds?|g|grams?|kg|ml|liters?|litres?|cloves?|large|medium|small|whole|pieces?|slices?|cans?|canned|of)\s+'),
      '',
    );

    // Apply synonyms
    if (_synonyms.containsKey(normalized)) {
      normalized = _synonyms[normalized]!;
    }

    // Singularize common patterns
    if (normalized.endsWith('ies')) {
      normalized = '${normalized.substring(0, normalized.length - 3)}y';
    } else if (normalized.endsWith('oes')) {
      normalized = normalized.substring(0, normalized.length - 2);
    } else if (normalized.endsWith('es') && !normalized.endsWith('cheese')) {
      normalized = normalized.substring(0, normalized.length - 2);
    } else if (normalized.endsWith('s') &&
        !normalized.endsWith('ss') &&
        !normalized.endsWith('us') &&
        normalized.length > 3) {
      normalized = normalized.substring(0, normalized.length - 1);
    }

    return normalized.trim();
  }

  static bool ingredientsMatch(String pantryItem, String recipeIngredient) {
    final normalizedPantry = normalize(pantryItem);
    final normalizedRecipe = normalize(recipeIngredient);

    if (normalizedPantry == normalizedRecipe) return true;
    if (normalizedPantry.contains(normalizedRecipe)) return true;
    if (normalizedRecipe.contains(normalizedPantry)) return true;

    return false;
  }
}
