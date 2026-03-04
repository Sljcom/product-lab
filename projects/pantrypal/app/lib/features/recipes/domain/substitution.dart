class Substitution {
  final String originalIngredient;
  final String substituteIngredient;
  final String? notes;

  const Substitution({
    required this.originalIngredient,
    required this.substituteIngredient,
    this.notes,
  });

  factory Substitution.fromJson(Map<String, Object?> json) {
    return Substitution(
      originalIngredient: json['original'] as String,
      substituteIngredient: json['substitute'] as String,
      notes: json['notes'] as String?,
    );
  }
}
