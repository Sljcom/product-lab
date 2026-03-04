import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/shared/providers/database_provider.dart';

class PantryRepository {
  final LocalStore _store;

  PantryRepository(this._store);

  List<PantryItem> getAll() => _store.pantryItems;

  List<PantryItem> getExpiringItems({int withinDays = 3}) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final threshold = today.add(Duration(days: withinDays));

    return _store.pantryItems
        .where((item) =>
            item.expiryDate != null &&
            item.expiryDate!.isBefore(threshold))
        .toList()
      ..sort((a, b) {
        if (a.expiryDate == null) return 1;
        if (b.expiryDate == null) return -1;
        return a.expiryDate!.compareTo(b.expiryDate!);
      });
  }

  Future<void> add(PantryItem item) => _store.addPantryItem(item);

  Future<void> update(PantryItem item) => _store.updatePantryItem(item);

  Future<void> remove(String id) => _store.removePantryItem(id);

  Future<void> clearAll() => _store.clearPantry();

  List<String> getIngredientNames() =>
      _store.pantryItems.map((item) => item.name).toList();
}
