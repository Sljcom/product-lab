import 'package:flutter/material.dart';
import 'package:pantrypal/core/constants/ingredient_categories.dart';

class IngredientGrid extends StatelessWidget {
  final IngredientCategory category;
  final Set<String> existingItems;
  final ScrollController scrollController;
  final void Function(String name, IngredientCategory category) onTap;

  const IngredientGrid({
    super.key,
    required this.category,
    required this.existingItems,
    required this.scrollController,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final ingredients = CommonIngredients.byCategory[category] ?? [];

    return GridView.builder(
      controller: scrollController,
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3,
        mainAxisSpacing: 8,
        crossAxisSpacing: 8,
        childAspectRatio: 2.5,
      ),
      itemCount: ingredients.length,
      itemBuilder: (context, index) {
        final name = ingredients[index];
        final isInPantry = existingItems.contains(name.toLowerCase());

        return Material(
          color: isInPantry
              ? theme.colorScheme.primaryContainer
              : theme.colorScheme.surfaceContainerHighest,
          borderRadius: BorderRadius.circular(12),
          child: InkWell(
            onTap: isInPantry ? null : () => onTap(name, category),
            borderRadius: BorderRadius.circular(12),
            child: Center(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    if (isInPantry)
                      Padding(
                        padding: const EdgeInsets.only(right: 4),
                        child: Icon(
                          Icons.check,
                          size: 14,
                          color: theme.colorScheme.primary,
                        ),
                      ),
                    Flexible(
                      child: Text(
                        name,
                        style: theme.textTheme.bodySmall?.copyWith(
                          color: isInPantry
                              ? theme.colorScheme.primary
                              : theme.colorScheme.onSurface,
                          fontWeight:
                              isInPantry ? FontWeight.w600 : FontWeight.normal,
                        ),
                        textAlign: TextAlign.center,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}
