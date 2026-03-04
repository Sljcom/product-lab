import 'dart:convert';
import 'dart:io';

import 'package:path_provider/path_provider.dart';

class JsonStorageService {
  String? _basePath;

  Future<String> get basePath async {
    if (_basePath != null) return _basePath!;
    final dir = await getApplicationDocumentsDirectory();
    _basePath = '${dir.path}/petpulse_data';
    final dataDir = Directory(_basePath!);
    if (!await dataDir.exists()) {
      await dataDir.create(recursive: true);
    }
    return _basePath!;
  }

  Future<File> _getFile(String collection) async {
    final path = await basePath;
    return File('$path/$collection.json');
  }

  Future<List<Map<String, Object?>>> readAll(String collection) async {
    final file = await _getFile(collection);
    if (!await file.exists()) return <Map<String, Object?>>[];
    final content = await file.readAsString();
    if (content.isEmpty) return <Map<String, Object?>>[];
    final List<Object?> decoded = jsonDecode(content) as List<Object?>;
    return decoded
        .whereType<Map<String, Object?>>()
        .toList();
  }

  Future<void> writeAll(String collection, List<Map<String, Object?>> data) async {
    final file = await _getFile(collection);
    final content = const JsonEncoder.withIndent('  ').convert(data);
    await file.writeAsString(content);
  }

  Future<Map<String, Object?>?> readById(String collection, int id) async {
    final all = await readAll(collection);
    for (final item in all) {
      if (item['id'] == id) return item;
    }
    return null;
  }

  Future<int> nextId(String collection) async {
    final all = await readAll(collection);
    if (all.isEmpty) return 1;
    int maxId = 0;
    for (final item in all) {
      final id = item['id'] as int? ?? 0;
      if (id > maxId) maxId = id;
    }
    return maxId + 1;
  }

  Future<int> insert(String collection, Map<String, Object?> data) async {
    final all = await readAll(collection);
    final id = await nextId(collection);
    data['id'] = id;
    all.add(data);
    await writeAll(collection, all);
    return id;
  }

  Future<void> update(String collection, int id, Map<String, Object?> data) async {
    final all = await readAll(collection);
    final index = all.indexWhere((item) => item['id'] == id);
    if (index == -1) return;
    data['id'] = id;
    all[index] = data;
    await writeAll(collection, all);
  }

  Future<void> delete(String collection, int id) async {
    final all = await readAll(collection);
    all.removeWhere((item) => item['id'] == id);
    await writeAll(collection, all);
  }

  Future<void> deleteWhere(
    String collection,
    bool Function(Map<String, Object?>) predicate,
  ) async {
    final all = await readAll(collection);
    all.removeWhere(predicate);
    await writeAll(collection, all);
  }

  Future<void> deleteAll(String collection) async {
    final file = await _getFile(collection);
    if (await file.exists()) {
      await file.delete();
    }
  }

  Future<void> deleteAllData() async {
    final path = await basePath;
    final dir = Directory(path);
    if (await dir.exists()) {
      await dir.delete(recursive: true);
      await dir.create(recursive: true);
    }
  }

  Future<Map<String, List<Map<String, Object?>>>> exportAllData() async {
    final collections = [
      'pets',
      'medications',
      'medication_logs',
      'health_records',
      'vet_visits',
      'weight_entries',
      'feeding_schedules',
      'feeding_logs',
      'user_preferences',
    ];

    final Map<String, List<Map<String, Object?>>> result = {};
    for (final collection in collections) {
      result[collection] = await readAll(collection);
    }
    return result;
  }
}
