import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/weight/data/weight_repository.dart';
import '../../features/weight/domain/weight_entry.dart';
import 'database_provider.dart';

final weightRepositoryProvider = Provider<WeightRepository>((ref) {
  return WeightRepository(ref.read(storageServiceProvider));
});

final weightEntriesProvider =
    FutureProvider.family<List<WeightEntry>, int>((ref, petId) async {
  final repo = ref.read(weightRepositoryProvider);
  return repo.getForPet(petId);
});

final latestWeightProvider =
    FutureProvider.family<WeightEntry?, int>((ref, petId) async {
  final repo = ref.read(weightRepositoryProvider);
  return repo.getLatest(petId);
});
