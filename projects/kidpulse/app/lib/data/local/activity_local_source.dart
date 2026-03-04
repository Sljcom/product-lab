import '../../models/activity.dart';
import 'hive_service.dart';

class ActivityLocalSource {
  List<Activity> getForChild(String childId) {
    return HiveService.activities.values
        .where((activity) => activity.childId == childId)
        .toList()
      ..sort((a, b) => b.startTime.compareTo(a.startTime));
  }

  List<Activity> getForChildToday(String childId) {
    final now = DateTime.now();
    final startOfDay = DateTime(now.year, now.month, now.day);
    final endOfDay = startOfDay.add(const Duration(days: 1));

    return HiveService.activities.values
        .where((activity) =>
            activity.childId == childId &&
            activity.startTime.isAfter(startOfDay) &&
            activity.startTime.isBefore(endOfDay))
        .toList()
      ..sort((a, b) => b.startTime.compareTo(a.startTime));
  }

  List<Activity> getForChildByType(String childId, ActivityType type) {
    return HiveService.activities.values
        .where((activity) =>
            activity.childId == childId && activity.type == type)
        .toList()
      ..sort((a, b) => b.startTime.compareTo(a.startTime));
  }

  Future<void> save(Activity activity) async {
    await HiveService.activities.put(activity.id, activity);
  }

  Future<void> delete(String id) async {
    await HiveService.activities.delete(id);
  }

  int countTodayByType(String childId, ActivityType type) {
    final now = DateTime.now();
    final startOfDay = DateTime(now.year, now.month, now.day);
    return HiveService.activities.values
        .where((a) =>
            a.childId == childId &&
            a.type == type &&
            a.startTime.isAfter(startOfDay))
        .length;
  }
}
