class OnboardingState {
  final int currentPage;
  final Set<String> selectedIngredients;
  final Set<String> selectedDietary;

  const OnboardingState({
    this.currentPage = 0,
    this.selectedIngredients = const {},
    this.selectedDietary = const {},
  });

  OnboardingState copyWith({
    int? currentPage,
    Set<String>? selectedIngredients,
    Set<String>? selectedDietary,
  }) {
    return OnboardingState(
      currentPage: currentPage ?? this.currentPage,
      selectedIngredients: selectedIngredients ?? this.selectedIngredients,
      selectedDietary: selectedDietary ?? this.selectedDietary,
    );
  }
}
