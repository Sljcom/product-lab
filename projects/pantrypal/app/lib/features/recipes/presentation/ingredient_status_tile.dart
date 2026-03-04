import 'package:flutter/material.dart';
import 'package:pantrypal/features/recipes/domain/recipe.dart';
import 'package:pantrypal/features/recipes/domain/substitution.dart';

class IngredientStatusTile extends StatelessWidget {
  final RecipeIngredient ingredient;
  final bool hasIngredient;
  final Substitution? substitution;

  const IngredientStatusTile({
    super.key,
    required this.ingredient,
    required this.hasIngredient,
    this.substitution,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    final IconData statusIcon;
    final Color statusColor;
    final String? statusText;

    if (hasIngredient) {
      statusIcon = Icons.check_circle;
      statusColor = Colors.green;
      statusText = null;
    } else if (substitution != null) {
      statusIcon = Icons.swap_horiz;
      statusColor = theme.colorScheme.tertiary;
      statusText =
          'Use ${substitution!.substituteIngredient}${substitution!.notes != null ? ' (${substitution!.notes})' : ''}';
    } else if (ingredient.isOptional) {
      statusIcon = Icons.remove_circle_outline;
      statusColor = theme.colorScheme.onSurfaceVariant.withOpacity(0.5);
      statusText = 'Optional';
    } else {
      statusIcon = Icons.cancel;
      statusColor = Colors.red;
      statusText = 'Missing';
    }

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(statusIcon, size: 20, color: statusColor),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  ingredient.displayText,
                  style: theme.textTheme.bodyMedium?.copyWith(
                    decoration: hasIngredient
                        ? null
                        : (ingredient.isOptional
                            ? TextDecoration.lineThrough
                            : null),
                  ),
                ),
                if (statusText != null)
                  Text(
                    statusText,
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: statusColor,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
