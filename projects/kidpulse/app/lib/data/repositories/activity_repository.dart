import '../../models/activity.dart';
import '../local/activity_local_source.dart';

class ActivityRepository {
  final ActivityLocalSource _localSource;

  ActivityRepository({ActivityLocalSource? localSource})
      : _localSource = localSource ?? ActivityLocalSource();

  List<Activity> getForChild(String childId) =>
      _localSource.getForChild(childId);

  List<Activity> getForChildToday(String childId) =>
      _localSource.getForChildToday(childId);

  List<Activity> getForChildByType(String childId, ActivityType type) =>
      _localSource.getForChildByType(childId, type);

  Future<void> save(Activity activity) => _localSource.save(activity);

  Future<void> delete(String id) => _localSource.delete(id);

  int countTodayByType(String childId, ActivityType type) =>
      _localSource.countTodayByType(childId, type);
}
