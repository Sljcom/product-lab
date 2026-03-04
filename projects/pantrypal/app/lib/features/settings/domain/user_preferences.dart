class UserPreferences {
  final List<String> dietaryFilters;
  final String skillLevel;
  final bool onboardingComplete;
  final bool darkMode;

  const UserPreferences({
    this.dietaryFilters = const [],
    this.skillLevel = 'beginner',
    this.onboardingComplete = false,
    this.darkMode = false,
  });

  UserPreferences copyWith({
    List<String>? dietaryFilters,
    String? skillLevel,
    bool? onboardingComplete,
    bool? darkMode,
  }) {
    return UserPreferences(
      dietaryFilters: dietaryFilters ?? this.dietaryFilters,
      skillLevel: skillLevel ?? this.skillLevel,
      onboardingComplete: onboardingComplete ?? this.onboardingComplete,
      darkMode: darkMode ?? this.darkMode,
    );
  }

  Map<String, Object?> toJson() => {
    'dietaryFilters': dietaryFilters,
    'skillLevel': skillLevel,
    'onboardingComplete': onboardingComplete,
    'darkMode': darkMode,
  };

  factory UserPreferences.fromJson(Map<String, Object?> json) {
    return UserPreferences(
      dietaryFilters: (json['dietaryFilters'] as List<Object?>?)?.cast<String>() ?? [],
      skillLevel: json['skillLevel'] as String? ?? 'beginner',
      onboardingComplete: json['onboardingComplete'] as bool? ?? false,
      darkMode: json['darkMode'] as bool? ?? false,
    );
  }
}
