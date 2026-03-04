import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../features/pets/data/pet_repository.dart';
import '../../features/pets/domain/pet.dart';
import 'database_provider.dart';

final petRepositoryProvider = Provider<PetRepository>((ref) {
  return PetRepository(ref.read(storageServiceProvider));
});

final allPetsProvider = FutureProvider<List<Pet>>((ref) async {
  final repo = ref.read(petRepositoryProvider);
  return repo.getAll();
});

final petByIdProvider = FutureProvider.family<Pet?, int>((ref, petId) async {
  final repo = ref.read(petRepositoryProvider);
  return repo.getById(petId);
});
