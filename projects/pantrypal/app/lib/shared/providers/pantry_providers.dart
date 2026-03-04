import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:pantrypal/features/pantry/data/pantry_repository.dart';
import 'package:pantrypal/features/pantry/domain/pantry_item.dart';
import 'package:pantrypal/shared/providers/database_provider.dart';

final pantryRepositoryProvider = Provider<PantryRepository>((ref) {
  final store = ref.watch(localStoreProvider);
  return PantryRepository(store);
});

final pantryItemsProvider = StateNotifierProvider<PantryNotifier, List<PantryItem>>((ref) {
  final repository = ref.watch(pantryRepositoryProvider);
  return PantryNotifier(repository);
});

final expiringItemsProvider = Provider<List<PantryItem>>((ref) {
  final repository = ref.watch(pantryRepositoryProvider);
  return repository.getExpiringItems();
});

class PantryNotifier extends StateNotifier<List<PantryItem>> {
  final PantryRepository _repository;

  PantryNotifier(this._repository) : super(_repository.getAll());

  Future<void> addItem(PantryItem item) async {
    await _repository.add(item);
    state = _repository.getAll();
  }

  Future<void> updateItem(PantryItem item) async {
    await _repository.update(item);
    state = _repository.getAll();
  }

  Future<void> removeItem(String id) async {
    await _repository.remove(id);
    state = _repository.getAll();
  }

  Future<void> clearAll() async {
    await _repository.clearAll();
    state = _repository.getAll();
  }

  void refresh() {
    state = _repository.getAll();
  }
}
