import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/feeding/data/feeding_repository.dart';
import '../../features/feeding/domain/feeding_schedule.dart';
import '../../features/feeding/domain/feeding_log.dart';
import 'database_provider.dart';

final feedingRepositoryProvider = Provider<FeedingRepository>((ref) {
  return FeedingRepository(ref.read(storageServiceProvider));
});

final feedingSchedulesProvider =
    FutureProvider.family<List<FeedingSchedule>, int>((ref, petId) async {
  final repo = ref.read(feedingRepositoryProvider);
  return repo.getSchedulesForPet(petId);
});

final feedingLogsProvider =
    FutureProvider.family<List<FeedingLog>, int>((ref, petId) async {
  final repo = ref.read(feedingRepositoryProvider);
  return repo.getLogsForPet(petId);
});

final lastFeedingProvider =
    FutureProvider.family<FeedingLog?, int>((ref, petId) async {
  final repo = ref.read(feedingRepositoryProvider);
  return repo.getLastFeedingForPet(petId);
});
