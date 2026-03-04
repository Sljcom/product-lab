import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';
import '../data/repositories/child_repository.dart';
import '../models/child.dart';

final childRepositoryProvider = Provider<ChildRepository>((ref) {
  return ChildRepository();
});

final childListProvider =
    StateNotifierProvider<ChildListNotifier, List<Child>>((ref) {
  final repository = ref.read(childRepositoryProvider);
  return ChildListNotifier(repository);
});

final activeChildIdProvider = StateProvider<String?>((ref) {
  final children = ref.watch(childListProvider);
  if (children.isEmpty) return null;
  return children.first.id;
});

final activeChildProvider = Provider<Child?>((ref) {
  final activeId = ref.watch(activeChildIdProvider);
  if (activeId == null) return null;
  final children = ref.watch(childListProvider);
  try {
    return children.firstWhere((c) => c.id == activeId);
  } catch (_) {
    return children.isNotEmpty ? children.first : null;
  }
});

class ChildListNotifier extends StateNotifier<List<Child>> {
  final ChildRepository _repository;
  static const _uuid = Uuid();

  ChildListNotifier(this._repository)
      : super(_repository.getAll());

  Future<Child> addChild({
    required String name,
    required DateTime dateOfBirth,
    String? gender,
    String? photoPath,
  }) async {
    final child = Child(
      id: _uuid.v4(),
      name: name,
      dateOfBirth: dateOfBirth,
      gender: gender,
      photoPath: photoPath,
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
    );
    await _repository.save(child);
    state = _repository.getAll();
    return child;
  }

  Future<void> updateChild(Child child) async {
    await _repository.save(child.copyWith(updatedAt: DateTime.now()));
    state = _repository.getAll();
  }

  Future<void> deleteChild(String id) async {
    await _repository.delete(id);
    state = _repository.getAll();
  }

  void refresh() {
    state = _repository.getAll();
  }
}
