import 'package:flutter/material.dart';
import 'package:pantrypal/core/constants/ingredient_categories.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/features/pantry/presentation/pantry_item_tile.dart';

class PantryCategorySection extends StatefulWidget {
  final IngredientCategory category;
  final List<PantryItem> items;

  const PantryCategorySection({
    super.key,
    required this.category,
    required this.items,
  });

  @override
  State<PantryCategorySection> createState() => _PantryCategorySectionState();
}

class _PantryCategorySectionState extends State<PantryCategorySection> {
  bool _isExpanded = true;

  @override
  Widget build(BuildContext context) {
    if (widget.items.isEmpty) return const SizedBox.shrink();

    final theme = Theme.of(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        InkWell(
          onTap: () => setState(() => _isExpanded = !_isExpanded),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            child: Row(
              children: [
                Icon(
                  widget.category.icon,
                  size: 20,
                  color: theme.colorScheme.primary,
                ),
                const SizedBox(width: 8),
                Text(
                  widget.category.label,
                  style: theme.textTheme.titleSmall?.copyWith(
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 2,
                  ),
                  decoration: BoxDecoration(
                    color: theme.colorScheme.surfaceContainerHighest,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    '${widget.items.length}',
                    style: theme.textTheme.labelSmall,
                  ),
                ),
                const Spacer(),
                Icon(
                  _isExpanded ? Icons.expand_less : Icons.expand_more,
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ],
            ),
          ),
        ),
        if (_isExpanded)
          ...widget.items.map(
            (item) => PantryItemTile(item: item),
          ),
      ],
    );
  }
}
