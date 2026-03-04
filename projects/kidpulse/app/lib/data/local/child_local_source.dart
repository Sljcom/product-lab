import '../../models/child.dart';
import 'hive_service.dart';

class ChildLocalSource {
  List<Child> getAll() {
    return HiveService.children.values.toList()
      ..sort((a, b) => a.createdAt.compareTo(b.createdAt));
  }

  Child? getById(String id) {
    return HiveService.children.get(id);
  }

  Future<void> save(Child child) async {
    await HiveService.children.put(child.id, child);
  }

  Future<void> delete(String id) async {
    await HiveService.deleteChildData(id);
  }

  int get count => HiveService.children.length;
}
