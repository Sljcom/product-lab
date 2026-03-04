import 'package:flutter/material.dart';
import 'package:pantrypal/features/recipes/domain/recipe_match.dart';
import 'package:pantrypal/shared/widgets/match_badge.dart';

class RecipeCard extends StatelessWidget {
  final RecipeMatch match;
  final VoidCallback onTap;

  const RecipeCard({
    super.key,
    required this.match,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final recipe = match.recipe;

    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          recipe.title,
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          recipe.description,
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurfaceVariant,
                          ),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 12),
                  MatchBadge(
                    matchPercentage: match.matchPercentage,
                    matchedCount: match.matchedCount,
                    totalCount: match.totalCount,
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  _InfoChip(
                    icon: Icons.schedule,
                    label: '${recipe.totalTimeMinutes} min',
                  ),
                  const SizedBox(width: 8),
                  _InfoChip(
                    icon: Icons.signal_cellular_alt,
                    label: recipe.difficulty.label,
                  ),
                  const SizedBox(width: 8),
                  _InfoChip(
                    icon: Icons.public,
                    label: recipe.cuisineType.label,
                  ),
                  if (match.usesExpiringIngredient) ...[
                    const SizedBox(width: 8),
                    _InfoChip(
                      icon: Icons.warning_amber,
                      label: 'Uses expiring',
                      isHighlighted: true,
                    ),
                  ],
                ],
              ),
              if (match.missingIngredients.isNotEmpty &&
                  match.availableSubstitutions.isNotEmpty) ...[
                const SizedBox(height: 8),
                Text(
                  'Substitutions available for: ${match.missingIngredients.take(3).join(", ")}',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: theme.colorScheme.tertiary,
                    fontStyle: FontStyle.italic,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

class _InfoChip extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool isHighlighted;

  const _InfoChip({
    required this.icon,
    required this.label,
    this.isHighlighted = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final color = isHighlighted
        ? theme.colorScheme.error
        : theme.colorScheme.onSurfaceVariant;

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 14, color: color),
        const SizedBox(width: 2),
        Text(
          label,
          style: theme.textTheme.labelSmall?.copyWith(color: color),
        ),
      ],
    );
  }
}
