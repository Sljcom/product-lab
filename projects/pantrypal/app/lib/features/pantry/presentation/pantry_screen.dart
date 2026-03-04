import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/core/constants/ingredient_categories.dart';
import 'package:pantrypal/features/pantry/presentation/add_ingredient_sheet.dart';
import 'package:pantrypal/features/pantry/presentation/expiring_soon_section.dart';
import 'package:pantrypal/features/pantry/presentation/pantry_category_section.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:pantrypal/shared/widgets/empty_state.dart';

class PantryScreen extends ConsumerWidget {
  const PantryScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pantryItems = ref.watch(pantryItemsProvider);
    final expiringItems = ref.watch(expiringItemsProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('My Pantry'),
        actions: [
          if (pantryItems.isNotEmpty)
            IconButton(
              icon: const Icon(Icons.search),
              onPressed: () => _showSearchSheet(context),
            ),
        ],
      ),
      body: pantryItems.isEmpty
          ? EmptyState(
              icon: Icons.kitchen,
              title: 'Your pantry is empty',
              subtitle:
                  'Add ingredients to see what meals you can make right now!',
              actionLabel: 'Add Ingredients',
              onAction: () => _showAddSheet(context),
            )
          : ListView(
              children: [
                if (expiringItems.isNotEmpty)
                  ExpiringSoonSection(items: expiringItems),
                Padding(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 8,
                  ),
                  child: Row(
                    children: [
                      Text(
                        '${pantryItems.length} items',
                        style: Theme.of(context).textTheme.bodySmall?.copyWith(
                              color: Theme.of(context)
                                  .colorScheme
                                  .onSurfaceVariant,
                            ),
                      ),
                      const Spacer(),
                    ],
                  ),
                ),
                for (final category in IngredientCategory.values)
                  PantryCategorySection(
                    category: category,
                    items: pantryItems
                        .where((item) => item.category == category)
                        .toList(),
                  ),
                const SizedBox(height: 80),
              ],
            ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => _showAddSheet(context),
        icon: const Icon(Icons.add),
        label: const Text('Add'),
      ),
    );
  }

  void _showAddSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      useSafeArea: true,
      builder: (context) => const AddIngredientSheet(),
    );
  }

  void _showSearchSheet(BuildContext context) {
    // Simple search - reuses AddIngredientSheet's search functionality
    _showAddSheet(context);
  }
}
