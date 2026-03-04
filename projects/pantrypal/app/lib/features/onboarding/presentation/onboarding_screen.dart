import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:pantrypal/features/onboarding/presentation/dietary_page.dart';
import 'package:pantrypal/features/onboarding/presentation/pantry_setup_page.dart';
import 'package:pantrypal/features/onboarding/presentation/welcome_page.dart';
import 'package:pantrypal/core/constants/ingredient_categories.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:pantrypal/shared/providers/preferences_providers.dart';
import 'package:uuid/uuid.dart';

class OnboardingScreen extends ConsumerStatefulWidget {
  const OnboardingScreen({super.key});

  @override
  ConsumerState<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends ConsumerState<OnboardingScreen> {
  final _pageController = PageController();
  int _currentPage = 0;
  final Set<String> _selectedIngredients = {};
  final Set<String> _selectedDietary = {};

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            // Page indicator
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: List.generate(3, (index) {
                  return Expanded(
                    child: Container(
                      margin: const EdgeInsets.symmetric(horizontal: 4),
                      height: 4,
                      decoration: BoxDecoration(
                        color: index <= _currentPage
                            ? theme.colorScheme.primary
                            : theme.colorScheme.surfaceContainerHighest,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  );
                }),
              ),
            ),
            // Pages
            Expanded(
              child: PageView(
                controller: _pageController,
                onPageChanged: (page) =>
                    setState(() => _currentPage = page),
                children: [
                  const WelcomePage(),
                  PantrySetupPage(
                    selectedIngredients: _selectedIngredients,
                    onToggle: (name) {
                      setState(() {
                        if (_selectedIngredients.contains(name)) {
                          _selectedIngredients.remove(name);
                        } else {
                          _selectedIngredients.add(name);
                        }
                      });
                    },
                  ),
                  DietaryPage(
                    selectedTags: _selectedDietary,
                    onToggle: (tag) {
                      setState(() {
                        if (_selectedDietary.contains(tag)) {
                          _selectedDietary.remove(tag);
                        } else {
                          _selectedDietary.add(tag);
                        }
                      });
                    },
                  ),
                ],
              ),
            ),
            // Navigation buttons
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: [
                  if (_currentPage > 0)
                    TextButton(
                      onPressed: () => _pageController.previousPage(
                        duration: const Duration(milliseconds: 300),
                        curve: Curves.easeInOut,
                      ),
                      child: const Text('Back'),
                    )
                  else
                    const SizedBox(width: 80),
                  const Spacer(),
                  if (_currentPage < 2)
                    FilledButton(
                      onPressed: () => _pageController.nextPage(
                        duration: const Duration(milliseconds: 300),
                        curve: Curves.easeInOut,
                      ),
                      child: const Text('Next'),
                    )
                  else
                    FilledButton(
                      onPressed: _completeOnboarding,
                      child: const Text('Get Started'),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _completeOnboarding() async {
    const uuid = Uuid();

    // Add selected ingredients to pantry
    for (final name in _selectedIngredients) {
      final category = _findCategory(name);
      final item = PantryItem(
        id: uuid.v4(),
        name: name,
        category: category,
        addedAt: DateTime.now(),
      );
      await ref.read(pantryItemsProvider.notifier).addItem(item);
    }

    // Save dietary preferences
    if (_selectedDietary.isNotEmpty) {
      await ref
          .read(preferencesProvider.notifier)
          .setDietaryFilters(_selectedDietary.toList());
    }

    // Mark onboarding complete
    await ref.read(preferencesProvider.notifier).completeOnboarding();

    if (mounted) {
      context.go('/recipes');
    }
  }

  IngredientCategory _findCategory(String ingredientName) {
    for (final category in IngredientCategory.values) {
      final items = CommonIngredients.byCategory[category] ?? [];
      if (items.contains(ingredientName)) return category;
    }
    return IngredientCategory.produce;
  }
}
