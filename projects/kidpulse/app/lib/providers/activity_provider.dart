import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../data/repositories/activity_repository.dart';
import '../models/activity.dart';
import 'child_provider.dart';

final activityRepositoryProvider = Provider<ActivityRepository>((ref) {
  return ActivityRepository();
});

final todayActivitiesProvider = Provider<List<Activity>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(activityRepositoryProvider);
  return repository.getForChildToday(childId);
});

final allActivitiesProvider = Provider<List<Activity>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(activityRepositoryProvider);
  return repository.getForChild(childId);
});

final activityLoggerProvider =
    Provider<ActivityLogger>((ref) {
  final repository = ref.read(activityRepositoryProvider);
  return ActivityLogger(repository);
});

class ActivityLogger {
  final ActivityRepository _repository;
  static const _uuid = Uuid();

  ActivityLogger(this._repository);

  Future<Activity> logFeedBreast({
    required String childId,
    required DateTime startTime,
    DateTime? endTime,
    String? side,
    String? notes,
  }) async {
    final activity = Activity(
      id: _uuid.v4(),
      childId: childId,
      type: ActivityType.feedBreast,
      startTime: startTime,
      endTime: endTime,
      side: side,
      notes: notes,
      createdAt: DateTime.now(),
    );
    await _repository.save(activity);
    return activity;
  }

  Future<Activity> logFeedBottle({
    required String childId,
    required DateTime startTime,
    double? amount,
    String? notes,
  }) async {
    final activity = Activity(
      id: _uuid.v4(),
      childId: childId,
      type: ActivityType.feedBottle,
      startTime: startTime,
      amount: amount,
      notes: notes,
      createdAt: DateTime.now(),
    );
    await _repository.save(activity);
    return activity;
  }

  Future<Activity> logFeedSolid({
    required String childId,
    required DateTime startTime,
    String? notes,
  }) async {
    final activity = Activity(
      id: _uuid.v4(),
      childId: childId,
      type: ActivityType.feedSolid,
      startTime: startTime,
      notes: notes,
      createdAt: DateTime.now(),
    );
    await _repository.save(activity);
    return activity;
  }

  Future<Activity> logSleep({
    required String childId,
    required DateTime startTime,
    DateTime? endTime,
    String? notes,
  }) async {
    final activity = Activity(
      id: _uuid.v4(),
      childId: childId,
      type: ActivityType.sleep,
      startTime: startTime,
      endTime: endTime,
      notes: notes,
      createdAt: DateTime.now(),
    );
    await _repository.save(activity);
    return activity;
  }

  Future<Activity> logDiaper({
    required String childId,
    required ActivityType type,
    String? notes,
  }) async {
    final activity = Activity(
      id: _uuid.v4(),
      childId: childId,
      type: type,
      startTime: DateTime.now(),
      notes: notes,
      createdAt: DateTime.now(),
    );
    await _repository.save(activity);
    return activity;
  }

  Future<void> updateActivity(Activity activity) async {
    await _repository.save(activity);
  }

  Future<void> deleteActivity(String id) async {
    await _repository.delete(id);
  }
}
