import '../../../shared/services/json_storage_service.dart';
import '../domain/medication.dart';
import '../domain/medication_log.dart';

class MedicationRepository {
  final JsonStorageService _storage;
  static const String _medCollection = 'medications';
  static const String _logCollection = 'medication_logs';

  MedicationRepository(this._storage);

  // --- Medications ---

  Future<List<Medication>> getForPet(int petId) async {
    final data = await _storage.readAll(_medCollection);
    final meds = data.map(Medication.fromJson).toList();
    meds.retainWhere((m) => m.petId == petId && m.isActive);
    meds.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    return meds;
  }

  Future<List<Medication>> getAllForPet(int petId) async {
    final data = await _storage.readAll(_medCollection);
    final meds = data.map(Medication.fromJson).toList();
    meds.retainWhere((m) => m.petId == petId);
    meds.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    return meds;
  }

  Future<Medication?> getById(int id) async {
    final data = await _storage.readById(_medCollection, id);
    if (data == null) return null;
    return Medication.fromJson(data);
  }

  Future<int> add(Medication medication) async {
    return _storage.insert(_medCollection, medication.toJson());
  }

  Future<void> update(Medication medication) async {
    await _storage.update(_medCollection, medication.id, medication.toJson());
  }

  Future<void> deactivate(int id) async {
    final med = await getById(id);
    if (med != null) {
      await update(med.copyWith(isActive: false));
    }
  }

  Future<void> delete(int id) async {
    await _storage.delete(_medCollection, id);
  }

  // --- Medication Logs ---

  Future<List<MedicationLog>> getLogsForMedication(int medicationId) async {
    final data = await _storage.readAll(_logCollection);
    final logs = data.map(MedicationLog.fromJson).toList();
    logs.retainWhere((l) => l.medicationId == medicationId);
    logs.sort((a, b) => b.scheduledTime.compareTo(a.scheduledTime));
    return logs;
  }

  Future<List<MedicationLog>> getRecentLogs(
    int medicationId, {
    int days = 30,
  }) async {
    final cutoff = DateTime.now().subtract(Duration(days: days));
    final data = await _storage.readAll(_logCollection);
    final logs = data.map(MedicationLog.fromJson).toList();
    logs.retainWhere(
      (l) => l.medicationId == medicationId && l.scheduledTime.isAfter(cutoff),
    );
    logs.sort((a, b) => a.scheduledTime.compareTo(b.scheduledTime));
    return logs;
  }

  Future<void> addLog(MedicationLog log) async {
    await _storage.insert(_logCollection, log.toJson());
  }

  Future<double> adherenceRate(int medicationId, {int days = 30}) async {
    final logs = await getRecentLogs(medicationId, days: days);
    if (logs.isEmpty) return 0.0;
    final given = logs.where((log) => log.wasGiven).length;
    return given / logs.length;
  }

  Future<void> deleteLogsForMedication(int medicationId) async {
    await _storage.deleteWhere(
      _logCollection,
      (item) => item['medicationId'] == medicationId,
    );
  }
}
