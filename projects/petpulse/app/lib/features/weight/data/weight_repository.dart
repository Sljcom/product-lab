import '../../../shared/services/json_storage_service.dart';
import '../domain/weight_entry.dart';

class WeightRepository {
  final JsonStorageService _storage;
  static const String _collection = 'weight_entries';

  WeightRepository(this._storage);

  Future<List<WeightEntry>> getForPet(int petId) async {
    final data = await _storage.readAll(_collection);
    final entries = data.map(WeightEntry.fromJson).toList();
    entries.retainWhere((e) => e.petId == petId);
    entries.sort((a, b) => a.date.compareTo(b.date));
    return entries;
  }

  Future<WeightEntry?> getLatest(int petId) async {
    final entries = await getForPet(petId);
    if (entries.isEmpty) return null;
    return entries.last;
  }

  Future<WeightEntry?> getEntryMonthsAgo(int petId, int months) async {
    final target = DateTime.now().subtract(Duration(days: months * 30));
    final lowerBound = target.subtract(const Duration(days: 15));
    final upperBound = target.add(const Duration(days: 15));
    final data = await _storage.readAll(_collection);
    final entries = data.map(WeightEntry.fromJson).toList();
    entries.retainWhere(
      (e) =>
          e.petId == petId &&
          e.date.isAfter(lowerBound) &&
          e.date.isBefore(upperBound),
    );
    entries.sort((a, b) => a.date.compareTo(b.date));
    return entries.isEmpty ? null : entries.first;
  }

  Future<int> add(WeightEntry entry) async {
    return _storage.insert(_collection, entry.toJson());
  }

  Future<void> delete(int id) async {
    await _storage.delete(_collection, id);
  }
}
