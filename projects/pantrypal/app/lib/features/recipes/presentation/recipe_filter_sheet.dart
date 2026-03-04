import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/features/recipes/domain/cuisine_type.dart';
import 'package:pantrypal/features/recipes/domain/difficulty.dart';
import 'package:pantrypal/shared/providers/recipe_providers.dart';

class RecipeFilterSheet extends ConsumerWidget {
  const RecipeFilterSheet({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);
    final cuisineFilter = ref.watch(cuisineFilterProvider);
    final timeFilter = ref.watch(timeFilterProvider);
    final difficultyFilter = ref.watch(difficultyFilterProvider);

    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text('Filters', style: theme.textTheme.titleLarge),
              const Spacer(),
              TextButton(
                onPressed: () {
                  ref.read(cuisineFilterProvider.notifier).state = null;
                  ref.read(timeFilterProvider.notifier).state = null;
                  ref.read(difficultyFilterProvider.notifier).state = null;
                },
                child: const Text('Clear All'),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Cuisine
          Text('Cuisine', style: theme.textTheme.titleSmall),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 4,
            children: CuisineType.values.map((cuisine) {
              final isSelected = cuisineFilter == cuisine;
              return FilterChip(
                label: Text(cuisine.label),
                selected: isSelected,
                onSelected: (_) {
                  ref.read(cuisineFilterProvider.notifier).state =
                      isSelected ? null : cuisine;
                },
              );
            }).toList(),
          ),
          const SizedBox(height: 16),

          // Difficulty
          Text('Difficulty', style: theme.textTheme.titleSmall),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 4,
            children: Difficulty.values.map((diff) {
              final isSelected = difficultyFilter == diff;
              return FilterChip(
                label: Text(diff.label),
                selected: isSelected,
                onSelected: (_) {
                  ref.read(difficultyFilterProvider.notifier).state =
                      isSelected ? null : diff;
                },
              );
            }).toList(),
          ),
          const SizedBox(height: 16),

          // Max time
          Text('Max Cooking Time', style: theme.textTheme.titleSmall),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 4,
            children: [15, 30, 45, 60].map((minutes) {
              final isSelected = timeFilter == minutes;
              return FilterChip(
                label: Text('$minutes min'),
                selected: isSelected,
                onSelected: (_) {
                  ref.read(timeFilterProvider.notifier).state =
                      isSelected ? null : minutes;
                },
              );
            }).toList(),
          ),
          const SizedBox(height: 24),

          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text('Apply Filters'),
            ),
          ),
          const SizedBox(height: 16),
        ],
      ),
    );
  }
}
