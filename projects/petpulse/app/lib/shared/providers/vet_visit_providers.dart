import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/vet_visits/data/vet_visit_repository.dart';
import '../../features/vet_visits/domain/vet_visit.dart';
import 'database_provider.dart';

final vetVisitRepositoryProvider = Provider<VetVisitRepository>((ref) {
  return VetVisitRepository(ref.read(storageServiceProvider));
});

final vetVisitsForPetProvider =
    FutureProvider.family<List<VetVisit>, int>((ref, petId) async {
  final repo = ref.read(vetVisitRepositoryProvider);
  return repo.getForPet(petId);
});

final upcomingVetVisitsProvider =
    FutureProvider.family<List<VetVisit>, int>((ref, petId) async {
  final repo = ref.read(vetVisitRepositoryProvider);
  return repo.getUpcoming(petId);
});
