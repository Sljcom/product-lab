import '../../../shared/services/json_storage_service.dart';
import '../domain/vet_visit.dart';

class VetVisitRepository {
  final JsonStorageService _storage;
  static const String _collection = 'vet_visits';

  VetVisitRepository(this._storage);

  Future<List<VetVisit>> getForPet(int petId) async {
    final data = await _storage.readAll(_collection);
    final visits = data.map(VetVisit.fromJson).toList();
    visits.retainWhere((v) => v.petId == petId);
    visits.sort((a, b) => b.date.compareTo(a.date));
    return visits;
  }

  Future<List<VetVisit>> getUpcoming(int petId) async {
    final now = DateTime.now();
    final data = await _storage.readAll(_collection);
    final visits = data.map(VetVisit.fromJson).toList();
    visits.retainWhere((v) => v.petId == petId && v.date.isAfter(now));
    visits.sort((a, b) => a.date.compareTo(b.date));
    return visits;
  }

  Future<VetVisit?> getLastVisit(int petId) async {
    final now = DateTime.now();
    final data = await _storage.readAll(_collection);
    final visits = data.map(VetVisit.fromJson).toList();
    visits.retainWhere((v) => v.petId == petId && v.date.isBefore(now));
    visits.sort((a, b) => b.date.compareTo(a.date));
    return visits.isEmpty ? null : visits.first;
  }

  Future<VetVisit?> getById(int id) async {
    final data = await _storage.readById(_collection, id);
    if (data == null) return null;
    return VetVisit.fromJson(data);
  }

  Future<int> add(VetVisit visit) async {
    return _storage.insert(_collection, visit.toJson());
  }

  Future<void> update(VetVisit visit) async {
    await _storage.update(_collection, visit.id, visit.toJson());
  }

  Future<void> delete(int id) async {
    await _storage.delete(_collection, id);
  }
}
