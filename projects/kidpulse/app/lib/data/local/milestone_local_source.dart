import '../../models/milestone.dart';
import 'hive_service.dart';

class MilestoneLocalSource {
  List<Milestone> getForChild(String childId) {
    return HiveService.milestones.values
        .where((m) => m.childId == childId)
        .toList()
      ..sort((a, b) => a.ageMonthsExpected.compareTo(b.ageMonthsExpected));
  }

  List<Milestone> getForChildByAge(String childId, int ageMonths) {
    return HiveService.milestones.values
        .where((m) =>
            m.childId == childId && m.ageMonthsExpected == ageMonths)
        .toList();
  }

  List<Milestone> getForChildByCategory(
      String childId, MilestoneCategory category) {
    return HiveService.milestones.values
        .where((m) =>
            m.childId == childId && m.category == category)
        .toList()
      ..sort((a, b) => a.ageMonthsExpected.compareTo(b.ageMonthsExpected));
  }

  List<Milestone> getAchievedForChild(String childId) {
    return HiveService.milestones.values
        .where((m) => m.childId == childId && m.isAchieved)
        .toList()
      ..sort((a, b) => b.achievedDate!.compareTo(a.achievedDate!));
  }

  Future<void> save(Milestone milestone) async {
    await HiveService.milestones.put(milestone.id, milestone);
  }

  Future<void> saveAll(List<Milestone> milestones) async {
    final Map<String, Milestone> entries = {
      for (final m in milestones) m.id: m,
    };
    await HiveService.milestones.putAll(entries);
  }

  Future<void> delete(String id) async {
    await HiveService.milestones.delete(id);
  }

  int achievedCount(String childId) {
    return HiveService.milestones.values
        .where((m) => m.childId == childId && m.isAchieved)
        .length;
  }

  int totalCount(String childId) {
    return HiveService.milestones.values
        .where((m) => m.childId == childId)
        .length;
  }
}
