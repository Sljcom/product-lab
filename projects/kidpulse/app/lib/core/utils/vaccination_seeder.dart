import 'package:uuid/uuid.dart';
import '../../core/constants/app_constants.dart';
import '../../models/vaccination.dart';
import '../../data/repositories/health_repository.dart';

class VaccinationSeeder {
  static const _uuid = Uuid();

  /// Seeds CDC vaccination schedule for a child
  static Future<void> seedForChild({
    required String childId,
    required HealthRepository repository,
  }) async {
    // Check if vaccinations already exist for this child
    final existing = repository.getVaccinations(childId);
    if (existing.isNotEmpty) return;

    final List<Vaccination> vaccinations = AppConstants.cdcVaccinations
        .map((v) => Vaccination(
              id: _uuid.v4(),
              childId: childId,
              name: v['name'] as String,
              scheduledAgeMonths: v['ageMonths'] as int,
            ))
        .toList();

    await repository.saveAllVaccinations(vaccinations);
  }
}
