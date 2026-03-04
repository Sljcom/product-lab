import '../../models/growth_entry.dart';
import '../../models/vaccination.dart';
import '../../models/medication.dart';
import '../../models/medical_visit.dart';
import 'hive_service.dart';

class HealthLocalSource {
  // Growth entries
  List<GrowthEntry> getGrowthEntries(String childId) {
    return HiveService.growthEntries.values
        .where((e) => e.childId == childId)
        .toList()
      ..sort((a, b) => a.date.compareTo(b.date));
  }

  Future<void> saveGrowthEntry(GrowthEntry entry) async {
    await HiveService.growthEntries.put(entry.id, entry);
  }

  Future<void> deleteGrowthEntry(String id) async {
    await HiveService.growthEntries.delete(id);
  }

  GrowthEntry? getLatestGrowth(String childId) {
    final entries = getGrowthEntries(childId);
    if (entries.isEmpty) return null;
    return entries.last;
  }

  // Vaccinations
  List<Vaccination> getVaccinations(String childId) {
    return HiveService.vaccinations.values
        .where((v) => v.childId == childId)
        .toList()
      ..sort((a, b) =>
          a.scheduledAgeMonths.compareTo(b.scheduledAgeMonths));
  }

  List<Vaccination> getUpcomingVaccinations(
      String childId, int currentAgeMonths) {
    return HiveService.vaccinations.values
        .where((v) =>
            v.childId == childId &&
            v.isDue &&
            v.scheduledAgeMonths >= currentAgeMonths)
        .toList()
      ..sort((a, b) =>
          a.scheduledAgeMonths.compareTo(b.scheduledAgeMonths));
  }

  Future<void> saveVaccination(Vaccination vaccination) async {
    await HiveService.vaccinations.put(vaccination.id, vaccination);
  }

  Future<void> saveAllVaccinations(List<Vaccination> vaccinations) async {
    final Map<String, Vaccination> entries = {
      for (final v in vaccinations) v.id: v,
    };
    await HiveService.vaccinations.putAll(entries);
  }

  Future<void> deleteVaccination(String id) async {
    await HiveService.vaccinations.delete(id);
  }

  // Medications
  List<Medication> getMedications(String childId) {
    return HiveService.medications.values
        .where((m) => m.childId == childId)
        .toList()
      ..sort((a, b) => b.startDate.compareTo(a.startDate));
  }

  List<Medication> getActiveMedications(String childId) {
    return getMedications(childId)
        .where((m) => m.isActive)
        .toList();
  }

  Future<void> saveMedication(Medication medication) async {
    await HiveService.medications.put(medication.id, medication);
  }

  Future<void> deleteMedication(String id) async {
    await HiveService.medications.delete(id);
  }

  // Medical visits
  List<MedicalVisit> getMedicalVisits(String childId) {
    return HiveService.medicalVisits.values
        .where((v) => v.childId == childId)
        .toList()
      ..sort((a, b) => b.date.compareTo(a.date));
  }

  Future<void> saveMedicalVisit(MedicalVisit visit) async {
    await HiveService.medicalVisits.put(visit.id, visit);
  }

  Future<void> deleteMedicalVisit(String id) async {
    await HiveService.medicalVisits.delete(id);
  }
}
