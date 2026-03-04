import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/core/utils/string_utils.dart';
import 'package:pantrypal/features/recipes/presentation/ingredient_status_tile.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:pantrypal/shared/providers/recipe_providers.dart';
import 'package:pantrypal/shared/widgets/loading_indicator.dart';

class RecipeDetailScreen extends ConsumerWidget {
  final String recipeId;

  const RecipeDetailScreen({super.key, required this.recipeId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final matchesAsync = ref.watch(recipeMatchesProvider);
    final pantryItems = ref.watch(pantryItemsProvider);
    final pantryNames = pantryItems.map((i) => i.name).toList();

    return matchesAsync.when(
      data: (matches) {
        final match = matches.where((m) => m.recipe.id == recipeId).firstOrNull;

        if (match == null) {
          return Scaffold(
            appBar: AppBar(),
            body: const Center(child: Text('Recipe not found')),
          );
        }

        final recipe = match.recipe;
        final theme = Theme.of(context);

        return Scaffold(
          appBar: AppBar(
            title: Text(recipe.title),
          ),
          body: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              // Title and description
              Text(
                recipe.title,
                style: theme.textTheme.headlineSmall?.copyWith(
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                recipe.description,
                style: theme.textTheme.bodyLarge?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),
              const SizedBox(height: 16),

              // Quick info row
              Row(
                children: [
                  _QuickInfo(
                    icon: Icons.schedule,
                    label: '${recipe.prepTimeMinutes} prep',
                  ),
                  const SizedBox(width: 16),
                  _QuickInfo(
                    icon: Icons.local_fire_department,
                    label: '${recipe.cookTimeMinutes} cook',
                  ),
                  const SizedBox(width: 16),
                  _QuickInfo(
                    icon: Icons.people,
                    label: '${recipe.servings} servings',
                  ),
                  const SizedBox(width: 16),
                  _QuickInfo(
                    icon: Icons.signal_cellular_alt,
                    label: recipe.difficulty.label,
                  ),
                ],
              ),
              const SizedBox(height: 8),

              // Dietary tags
              if (recipe.dietaryTags.isNotEmpty) ...[
                Wrap(
                  spacing: 6,
                  runSpacing: 4,
                  children: recipe.dietaryTags
                      .map((tag) => Chip(
                            label: Text(tag),
                            labelStyle: theme.textTheme.labelSmall,
                            materialTapTargetSize:
                                MaterialTapTargetSize.shrinkWrap,
                            visualDensity: VisualDensity.compact,
                          ))
                      .toList(),
                ),
                const SizedBox(height: 16),
              ],

              // Ingredients section
              const Divider(),
              const SizedBox(height: 8),
              Text(
                'Ingredients',
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 8),
              ...recipe.ingredients.map((ingredient) {
                final hasIt = pantryNames.any(
                  (p) => StringUtils.ingredientsMatch(p, ingredient.name),
                );
                final substitution = match.availableSubstitutions
                    .where((s) => StringUtils.ingredientsMatch(
                        s.originalIngredient, ingredient.name))
                    .firstOrNull;

                return IngredientStatusTile(
                  ingredient: ingredient,
                  hasIngredient: hasIt,
                  substitution: substitution,
                );
              }),

              // Steps section
              const SizedBox(height: 16),
              const Divider(),
              const SizedBox(height: 8),
              Text(
                'Instructions',
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 12),
              ...recipe.steps.asMap().entries.map((entry) {
                final stepNum = entry.key + 1;
                final step = entry.value;

                return Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: 28,
                        height: 28,
                        decoration: BoxDecoration(
                          color: theme.colorScheme.primaryContainer,
                          shape: BoxShape.circle,
                        ),
                        alignment: Alignment.center,
                        child: Text(
                          '$stepNum',
                          style: theme.textTheme.labelMedium?.copyWith(
                            color: theme.colorScheme.primary,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          step,
                          style: theme.textTheme.bodyMedium,
                        ),
                      ),
                    ],
                  ),
                );
              }),
              const SizedBox(height: 40),
            ],
          ),
        );
      },
      loading: () => Scaffold(
        appBar: AppBar(),
        body: const LoadingIndicator(),
      ),
      error: (error, _) => Scaffold(
        appBar: AppBar(),
        body: Center(child: Text('Error: $error')),
      ),
    );
  }
}

class _QuickInfo extends StatelessWidget {
  final IconData icon;
  final String label;

  const _QuickInfo({required this.icon, required this.label});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: theme.colorScheme.primary),
        const SizedBox(width: 4),
        Text(label, style: theme.textTheme.bodySmall),
      ],
    );
  }
}
