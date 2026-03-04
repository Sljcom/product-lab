import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/core/constants/ingredient_categories.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/features/pantry/presentation/ingredient_grid.dart';
import 'package:pantrypal/shared/providers/pantry_providers.dart';
import 'package:uuid/uuid.dart';

class AddIngredientSheet extends ConsumerStatefulWidget {
  const AddIngredientSheet({super.key});

  @override
  ConsumerState<AddIngredientSheet> createState() => _AddIngredientSheetState();
}

class _AddIngredientSheetState extends ConsumerState<AddIngredientSheet> {
  final _searchController = TextEditingController();
  IngredientCategory _selectedCategory = IngredientCategory.produce;
  String _searchQuery = '';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final pantryItems = ref.watch(pantryItemsProvider);
    final pantryNames = pantryItems.map((i) => i.name.toLowerCase()).toSet();

    return DraggableScrollableSheet(
      initialChildSize: 0.85,
      minChildSize: 0.5,
      maxChildSize: 0.95,
      expand: false,
      builder: (context, scrollController) => Column(
        children: [
          // Handle
          Container(
            margin: const EdgeInsets.only(top: 8),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: theme.colorScheme.onSurfaceVariant.withOpacity(0.3),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          // Header
          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                Text(
                  'Add Ingredients',
                  style: theme.textTheme.titleLarge,
                ),
                const Spacer(),
                TextButton(
                  onPressed: () => Navigator.of(context).pop(),
                  child: const Text('Done'),
                ),
              ],
            ),
          ),
          // Search
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: TextField(
              controller: _searchController,
              decoration: InputDecoration(
                hintText: 'Search or type ingredient...',
                prefixIcon: const Icon(Icons.search),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
                suffixIcon: _searchQuery.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          _searchController.clear();
                          setState(() => _searchQuery = '');
                        },
                      )
                    : null,
              ),
              onChanged: (value) => setState(() => _searchQuery = value),
              onSubmitted: (value) {
                if (value.trim().isNotEmpty) {
                  _addCustomIngredient(value.trim());
                }
              },
            ),
          ),
          const SizedBox(height: 12),
          // Category tabs
          if (_searchQuery.isEmpty)
            SizedBox(
              height: 40,
              child: ListView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                children: IngredientCategory.values.map((category) {
                  final isSelected = category == _selectedCategory;
                  return Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: FilterChip(
                      selected: isSelected,
                      label: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(category.icon, size: 16),
                          const SizedBox(width: 4),
                          Text(category.label),
                        ],
                      ),
                      onSelected: (_) =>
                          setState(() => _selectedCategory = category),
                    ),
                  );
                }).toList(),
              ),
            ),
          const SizedBox(height: 8),
          // Ingredient grid
          Expanded(
            child: _searchQuery.isNotEmpty
                ? _buildSearchResults(pantryNames, scrollController)
                : IngredientGrid(
                    category: _selectedCategory,
                    existingItems: pantryNames,
                    scrollController: scrollController,
                    onTap: _addIngredient,
                  ),
          ),
        ],
      ),
    );
  }

  Widget _buildSearchResults(
    Set<String> pantryNames,
    ScrollController scrollController,
  ) {
    final query = _searchQuery.toLowerCase();
    final allIngredients = <MapEntry<String, IngredientCategory>>[];

    for (final category in IngredientCategory.values) {
      final items = CommonIngredients.byCategory[category] ?? [];
      for (final item in items) {
        if (item.toLowerCase().contains(query)) {
          allIngredients.add(MapEntry(item, category));
        }
      }
    }

    return ListView(
      controller: scrollController,
      children: [
        ...allIngredients.map((entry) {
          final isInPantry = pantryNames.contains(entry.key.toLowerCase());
          return ListTile(
            leading: Icon(
              entry.value.icon,
              color: isInPantry
                  ? Theme.of(context).colorScheme.primary
                  : null,
            ),
            title: Text(entry.key),
            subtitle: Text(entry.value.label),
            trailing: isInPantry
                ? const Icon(Icons.check_circle, color: Colors.green)
                : const Icon(Icons.add_circle_outline),
            onTap: isInPantry ? null : () => _addIngredient(entry.key, entry.value),
          );
        }),
        if (allIngredients.isEmpty)
          ListTile(
            leading: const Icon(Icons.add),
            title: Text('Add "$_searchQuery" as custom ingredient'),
            onTap: () => _addCustomIngredient(_searchQuery),
          ),
      ],
    );
  }

  void _addIngredient(String name, IngredientCategory category) {
    const uuid = Uuid();
    final item = PantryItem(
      id: uuid.v4(),
      name: name,
      category: category,
      addedAt: DateTime.now(),
    );
    ref.read(pantryItemsProvider.notifier).addItem(item);

    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$name added'),
        duration: const Duration(seconds: 1),
      ),
    );
  }

  void _addCustomIngredient(String name) {
    _addIngredient(name, _selectedCategory);
    _searchController.clear();
    setState(() => _searchQuery = '');
  }
}
