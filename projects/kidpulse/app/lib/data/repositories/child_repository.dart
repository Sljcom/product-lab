import '../../models/child.dart';
import '../local/child_local_source.dart';

class ChildRepository {
  final ChildLocalSource _localSource;

  ChildRepository({ChildLocalSource? localSource})
      : _localSource = localSource ?? ChildLocalSource();

  List<Child> getAll() => _localSource.getAll();

  Child? getById(String id) => _localSource.getById(id);

  Future<void> save(Child child) => _localSource.save(child);

  Future<void> delete(String id) => _localSource.delete(id);

  int get count => _localSource.count;

  bool get hasChildren => count > 0;
}
