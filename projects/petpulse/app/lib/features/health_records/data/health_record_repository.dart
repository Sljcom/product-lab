import '../../../shared/services/json_storage_service.dart';
import '../domain/health_record.dart';

class HealthRecordRepository {
  final JsonStorageService _storage;
  static const String _collection = 'health_records';

  HealthRecordRepository(this._storage);

  Future<List<HealthRecord>> getForPet(int petId) async {
    final data = await _storage.readAll(_collection);
    final records = data.map(HealthRecord.fromJson).toList();
    records.retainWhere((r) => r.petId == petId);
    records.sort((a, b) => b.date.compareTo(a.date));
    return records;
  }

  Future<List<HealthRecord>> getVaccinationsForPet(int petId) async {
    final data = await _storage.readAll(_collection);
    final records = data.map(HealthRecord.fromJson).toList();
    records.retainWhere((r) => r.petId == petId && r.type == 'vaccination');
    records.sort((a, b) => b.date.compareTo(a.date));
    return records;
  }

  Future<List<HealthRecord>> getUpcomingVaccinations(int petId) async {
    final now = DateTime.now();
    final threshold = now.subtract(const Duration(days: 30));
    final data = await _storage.readAll(_collection);
    final records = data.map(HealthRecord.fromJson).toList();
    records.retainWhere(
      (r) =>
          r.petId == petId &&
          r.type == 'vaccination' &&
          r.nextDueDate != null &&
          r.nextDueDate!.isAfter(threshold),
    );
    records.sort((a, b) => a.nextDueDate!.compareTo(b.nextDueDate!));
    return records;
  }

  Future<List<HealthRecord>> getRecentNotes(
    int petId, {
    int days = 90,
  }) async {
    final cutoff = DateTime.now().subtract(Duration(days: days));
    final data = await _storage.readAll(_collection);
    final records = data.map(HealthRecord.fromJson).toList();
    records.retainWhere(
      (r) =>
          r.petId == petId &&
          r.type == 'note' &&
          r.date.isAfter(cutoff),
    );
    records.sort((a, b) => b.date.compareTo(a.date));
    return records;
  }

  Future<HealthRecord?> getById(int id) async {
    final data = await _storage.readById(_collection, id);
    if (data == null) return null;
    return HealthRecord.fromJson(data);
  }

  Future<int> add(HealthRecord record) async {
    return _storage.insert(_collection, record.toJson());
  }

  Future<void> update(HealthRecord record) async {
    await _storage.update(_collection, record.id, record.toJson());
  }

  Future<void> delete(int id) async {
    await _storage.delete(_collection, id);
  }
}
