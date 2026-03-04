import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/medications/data/medication_repository.dart';
import '../../features/medications/domain/medication.dart';
import '../../features/medications/domain/medication_log.dart';
import 'database_provider.dart';

final medicationRepositoryProvider = Provider<MedicationRepository>((ref) {
  return MedicationRepository(ref.read(storageServiceProvider));
});

final medicationsForPetProvider =
    FutureProvider.family<List<Medication>, int>((ref, petId) async {
  final repo = ref.read(medicationRepositoryProvider);
  return repo.getForPet(petId);
});

final medicationLogsProvider =
    FutureProvider.family<List<MedicationLog>, int>((ref, medicationId) async {
  final repo = ref.read(medicationRepositoryProvider);
  return repo.getRecentLogs(medicationId);
});

final adherenceRateProvider =
    FutureProvider.family<double, int>((ref, medicationId) async {
  final repo = ref.read(medicationRepositoryProvider);
  return repo.adherenceRate(medicationId);
});
