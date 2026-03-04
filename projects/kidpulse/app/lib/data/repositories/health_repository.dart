import '../../models/growth_entry.dart';
import '../../models/vaccination.dart';
import '../../models/medication.dart';
import '../../models/medical_visit.dart';
import '../local/health_local_source.dart';

class HealthRepository {
  final HealthLocalSource _localSource;

  HealthRepository({HealthLocalSource? localSource})
      : _localSource = localSource ?? HealthLocalSource();

  // Growth
  List<GrowthEntry> getGrowthEntries(String childId) =>
      _localSource.getGrowthEntries(childId);

  GrowthEntry? getLatestGrowth(String childId) =>
      _localSource.getLatestGrowth(childId);

  Future<void> saveGrowthEntry(GrowthEntry entry) =>
      _localSource.saveGrowthEntry(entry);

  Future<void> deleteGrowthEntry(String id) =>
      _localSource.deleteGrowthEntry(id);

  // Vaccinations
  List<Vaccination> getVaccinations(String childId) =>
      _localSource.getVaccinations(childId);

  List<Vaccination> getUpcomingVaccinations(
          String childId, int currentAgeMonths) =>
      _localSource.getUpcomingVaccinations(childId, currentAgeMonths);

  Future<void> saveVaccination(Vaccination vaccination) =>
      _localSource.saveVaccination(vaccination);

  Future<void> saveAllVaccinations(List<Vaccination> vaccinations) =>
      _localSource.saveAllVaccinations(vaccinations);

  Future<void> deleteVaccination(String id) =>
      _localSource.deleteVaccination(id);

  // Medications
  List<Medication> getMedications(String childId) =>
      _localSource.getMedications(childId);

  List<Medication> getActiveMedications(String childId) =>
      _localSource.getActiveMedications(childId);

  Future<void> saveMedication(Medication medication) =>
      _localSource.saveMedication(medication);

  Future<void> deleteMedication(String id) =>
      _localSource.deleteMedication(id);

  // Medical visits
  List<MedicalVisit> getMedicalVisits(String childId) =>
      _localSource.getMedicalVisits(childId);

  Future<void> saveMedicalVisit(MedicalVisit visit) =>
      _localSource.saveMedicalVisit(visit);

  Future<void> deleteMedicalVisit(String id) =>
      _localSource.deleteMedicalVisit(id);
}
