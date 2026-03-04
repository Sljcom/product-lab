import '../../../shared/services/json_storage_service.dart';
import '../domain/feeding_schedule.dart';
import '../domain/feeding_log.dart';

class FeedingRepository {
  final JsonStorageService _storage;
  static const String _scheduleCollection = 'feeding_schedules';
  static const String _logCollection = 'feeding_logs';

  FeedingRepository(this._storage);

  // --- Schedules ---

  Future<List<FeedingSchedule>> getSchedulesForPet(int petId) async {
    final data = await _storage.readAll(_scheduleCollection);
    final schedules = data.map(FeedingSchedule.fromJson).toList();
    schedules.retainWhere((s) => s.petId == petId);
    return schedules;
  }

  Future<FeedingSchedule?> getScheduleById(int id) async {
    final data = await _storage.readById(_scheduleCollection, id);
    if (data == null) return null;
    return FeedingSchedule.fromJson(data);
  }

  Future<int> addSchedule(FeedingSchedule schedule) async {
    return _storage.insert(_scheduleCollection, schedule.toJson());
  }

  Future<void> updateSchedule(FeedingSchedule schedule) async {
    await _storage.update(_scheduleCollection, schedule.id, schedule.toJson());
  }

  Future<void> deleteSchedule(int id) async {
    await _storage.delete(_scheduleCollection, id);
  }

  // --- Logs ---

  Future<List<FeedingLog>> getLogsForPet(int petId, {int days = 7}) async {
    final cutoff = DateTime.now().subtract(Duration(days: days));
    final data = await _storage.readAll(_logCollection);
    final logs = data.map(FeedingLog.fromJson).toList();
    logs.retainWhere((l) => l.petId == petId && l.fedAt.isAfter(cutoff));
    logs.sort((a, b) => b.fedAt.compareTo(a.fedAt));
    return logs;
  }

  Future<FeedingLog?> getLastFeedingForPet(int petId) async {
    final data = await _storage.readAll(_logCollection);
    final logs = data.map(FeedingLog.fromJson).toList();
    logs.retainWhere((l) => l.petId == petId);
    logs.sort((a, b) => b.fedAt.compareTo(a.fedAt));
    return logs.isEmpty ? null : logs.first;
  }

  Future<void> addLog(FeedingLog log) async {
    await _storage.insert(_logCollection, log.toJson());
  }
}
