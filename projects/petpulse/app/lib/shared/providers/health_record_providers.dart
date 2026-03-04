import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/health_records/data/health_record_repository.dart';
import '../../features/health_records/domain/health_record.dart';
import 'database_provider.dart';

final healthRecordRepositoryProvider =
    Provider<HealthRecordRepository>((ref) {
  return HealthRecordRepository(ref.read(storageServiceProvider));
});

final healthRecordsForPetProvider =
    FutureProvider.family<List<HealthRecord>, int>((ref, petId) async {
  final repo = ref.read(healthRecordRepositoryProvider);
  return repo.getForPet(petId);
});

final upcomingVaccinationsProvider =
    FutureProvider.family<List<HealthRecord>, int>((ref, petId) async {
  final repo = ref.read(healthRecordRepositoryProvider);
  return repo.getUpcomingVaccinations(petId);
});
