import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:pantrypal/features/recipes/presentation/recipe_card.dart';
import 'package:pantrypal/features/recipes/presentation/recipe_filter_sheet.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:pantrypal/shared/providers/recipe_providers.dart';
import 'package:pantrypal/shared/widgets/empty_state.dart';
import 'package:pantrypal/shared/widgets/loading_indicator.dart';

class RecipesScreen extends ConsumerWidget {
  const RecipesScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final matchesAsync = ref.watch(recipeMatchesProvider);
    final pantryItems = ref.watch(pantryItemsProvider);
    final cuisineFilter = ref.watch(cuisineFilterProvider);
    final timeFilter = ref.watch(timeFilterProvider);
    final difficultyFilter = ref.watch(difficultyFilterProvider);

    final hasActiveFilters =
        cuisineFilter != null || timeFilter != null || difficultyFilter != null;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Recipes'),
        actions: [
          IconButton(
            icon: Badge(
              isLabelVisible: hasActiveFilters,
              child: const Icon(Icons.tune),
            ),
            onPressed: () => _showFilterSheet(context),
          ),
        ],
      ),
      body: pantryItems.isEmpty
          ? EmptyState(
              icon: Icons.restaurant_menu,
              title: 'Add ingredients first',
              subtitle:
                  'Head to the Pantry tab and add what you have. We\'ll find recipes you can make!',
              actionLabel: 'Go to Pantry',
              onAction: () => context.go('/pantry'),
            )
          : matchesAsync.when(
              data: (matches) {
                if (matches.isEmpty) {
                  return EmptyState(
                    icon: Icons.search_off,
                    title: 'No matches found',
                    subtitle: hasActiveFilters
                        ? 'Try removing some filters or adding more ingredients to your pantry.'
                        : 'Add more ingredients to your pantry to unlock more recipes!',
                    actionLabel: hasActiveFilters ? 'Clear Filters' : null,
                    onAction: hasActiveFilters
                        ? () {
                            ref.read(cuisineFilterProvider.notifier).state = null;
                            ref.read(timeFilterProvider.notifier).state = null;
                            ref.read(difficultyFilterProvider.notifier).state = null;
                          }
                        : null,
                  );
                }

                // Group matches
                final expiringMatches =
                    matches.where((m) => m.usesExpiringIngredient).toList();
                final perfectMatches = matches
                    .where((m) => m.isPerfectMatch && !m.usesExpiringIngredient)
                    .toList();
                final almostMatches = matches
                    .where(
                        (m) => !m.isPerfectMatch && !m.usesExpiringIngredient)
                    .toList();

                return ListView(
                  padding: const EdgeInsets.only(bottom: 16),
                  children: [
                    if (expiringMatches.isNotEmpty) ...[
                      _SectionTitle(
                        title: 'Use Expiring First',
                        icon: Icons.warning_amber,
                        count: expiringMatches.length,
                      ),
                      ...expiringMatches.map((match) => RecipeCard(
                            match: match,
                            onTap: () =>
                                context.go('/recipes/${match.recipe.id}'),
                          )),
                    ],
                    if (perfectMatches.isNotEmpty) ...[
                      _SectionTitle(
                        title: 'Perfect Match',
                        icon: Icons.check_circle,
                        count: perfectMatches.length,
                      ),
                      ...perfectMatches.map((match) => RecipeCard(
                            match: match,
                            onTap: () =>
                                context.go('/recipes/${match.recipe.id}'),
                          )),
                    ],
                    if (almostMatches.isNotEmpty) ...[
                      _SectionTitle(
                        title: 'Almost There',
                        icon: Icons.pie_chart,
                        count: almostMatches.length,
                      ),
                      ...almostMatches.map((match) => RecipeCard(
                            match: match,
                            onTap: () =>
                                context.go('/recipes/${match.recipe.id}'),
                          )),
                    ],
                  ],
                );
              },
              loading: () =>
                  const LoadingIndicator(message: 'Finding recipes...'),
              error: (error, _) => Center(
                child: Text('Error loading recipes: $error'),
              ),
            ),
    );
  }

  void _showFilterSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      builder: (context) => const RecipeFilterSheet(),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  final String title;
  final IconData icon;
  final int count;

  const _SectionTitle({
    required this.title,
    required this.icon,
    required this.count,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
      child: Row(
        children: [
          Icon(icon, size: 18, color: theme.colorScheme.primary),
          const SizedBox(width: 8),
          Text(
            title,
            style: theme.textTheme.titleSmall?.copyWith(
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(width: 8),
          Text(
            '($count)',
            style: theme.textTheme.bodySmall?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
        ],
      ),
    );
  }
}
