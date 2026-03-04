import 'package:flutter/material.dart';
import 'package:pantrypal/features/recipes/domain/dietary_tag.dart';

class DietaryPage extends StatelessWidget {
  final Set<String> selectedTags;
  final void Function(String tag) onToggle;

  const DietaryPage({
    super.key,
    required this.selectedTags,
    required this.onToggle,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Padding(
      padding: const EdgeInsets.all(32),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Any dietary needs?',
            style: theme.textTheme.headlineSmall?.copyWith(
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Select any that apply. We\'ll only show recipes that match. You can change these later in Settings.',
            style: theme.textTheme.bodyMedium?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 24),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: DietaryTag.values.map((tag) {
              final isSelected = selectedTags.contains(tag.name);
              return FilterChip(
                label: Text(tag.label),
                selected: isSelected,
                onSelected: (_) => onToggle(tag.name),
              );
            }).toList(),
          ),
          const Spacer(),
          Center(
            child: Text(
              'No dietary restrictions? Just tap "Get Started"!',
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
                fontStyle: FontStyle.italic,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
