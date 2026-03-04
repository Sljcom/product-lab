class UserPreferences {
  final int id;
  final bool hasCompletedOnboarding;
  final String weightUnit;
  final bool medicationRemindersEnabled;
  final bool feedingRemindersEnabled;
  final bool vetRemindersEnabled;
  final bool isDarkMode;

  const UserPreferences({
    this.id = 0,
    this.hasCompletedOnboarding = false,
    this.weightUnit = 'lbs',
    this.medicationRemindersEnabled = true,
    this.feedingRemindersEnabled = true,
    this.vetRemindersEnabled = true,
    this.isDarkMode = false,
  });

  UserPreferences copyWith({
    int? id,
    bool? hasCompletedOnboarding,
    String? weightUnit,
    bool? medicationRemindersEnabled,
    bool? feedingRemindersEnabled,
    bool? vetRemindersEnabled,
    bool? isDarkMode,
  }) {
    return UserPreferences(
      id: id ?? this.id,
      hasCompletedOnboarding: hasCompletedOnboarding ?? this.hasCompletedOnboarding,
      weightUnit: weightUnit ?? this.weightUnit,
      medicationRemindersEnabled: medicationRemindersEnabled ?? this.medicationRemindersEnabled,
      feedingRemindersEnabled: feedingRemindersEnabled ?? this.feedingRemindersEnabled,
      vetRemindersEnabled: vetRemindersEnabled ?? this.vetRemindersEnabled,
      isDarkMode: isDarkMode ?? this.isDarkMode,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'hasCompletedOnboarding': hasCompletedOnboarding,
    'weightUnit': weightUnit,
    'medicationRemindersEnabled': medicationRemindersEnabled,
    'feedingRemindersEnabled': feedingRemindersEnabled,
    'vetRemindersEnabled': vetRemindersEnabled,
    'isDarkMode': isDarkMode,
  };

  factory UserPreferences.fromJson(Map<String, Object?> json) => UserPreferences(
    id: json['id'] as int? ?? 0,
    hasCompletedOnboarding: json['hasCompletedOnboarding'] as bool? ?? false,
    weightUnit: json['weightUnit'] as String? ?? 'lbs',
    medicationRemindersEnabled: json['medicationRemindersEnabled'] as bool? ?? true,
    feedingRemindersEnabled: json['feedingRemindersEnabled'] as bool? ?? true,
    vetRemindersEnabled: json['vetRemindersEnabled'] as bool? ?? true,
    isDarkMode: json['isDarkMode'] as bool? ?? false,
  );
}
