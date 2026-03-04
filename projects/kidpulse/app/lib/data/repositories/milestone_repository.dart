import '../../models/milestone.dart';
import '../local/milestone_local_source.dart';

class MilestoneRepository {
  final MilestoneLocalSource _localSource;

  MilestoneRepository({MilestoneLocalSource? localSource})
      : _localSource = localSource ?? MilestoneLocalSource();

  List<Milestone> getForChild(String childId) =>
      _localSource.getForChild(childId);

  List<Milestone> getForChildByAge(String childId, int ageMonths) =>
      _localSource.getForChildByAge(childId, ageMonths);

  List<Milestone> getForChildByCategory(
          String childId, MilestoneCategory category) =>
      _localSource.getForChildByCategory(childId, category);

  List<Milestone> getAchievedForChild(String childId) =>
      _localSource.getAchievedForChild(childId);

  Future<void> save(Milestone milestone) => _localSource.save(milestone);

  Future<void> saveAll(List<Milestone> milestones) =>
      _localSource.saveAll(milestones);

  Future<void> delete(String id) => _localSource.delete(id);

  int achievedCount(String childId) => _localSource.achievedCount(childId);

  int totalCount(String childId) => _localSource.totalCount(childId);
}
