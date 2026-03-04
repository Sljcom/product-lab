import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../services/json_storage_service.dart';

final storageServiceProvider = Provider<JsonStorageService>((ref) {
  throw UnimplementedError('Storage service must be initialized before use');
});
