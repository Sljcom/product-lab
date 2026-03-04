import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../data/repositories/health_repository.dart';
import '../models/growth_entry.dart';
import '../models/vaccination.dart';
import '../models/medication.dart';
import '../models/medical_visit.dart';
import 'child_provider.dart';

final healthRepositoryProvider = Provider<HealthRepository>((ref) {
  return HealthRepository();
});

// Growth providers
final growthEntriesProvider = Provider<List<GrowthEntry>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getGrowthEntries(childId);
});

final latestGrowthProvider = Provider<GrowthEntry?>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return null;
  final repository = ref.read(healthRepositoryProvider);
  return repository.getLatestGrowth(childId);
});

// Vaccination providers
final vaccinationsProvider = Provider<List<Vaccination>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getVaccinations(childId);
});

final upcomingVaccinationsProvider = Provider<List<Vaccination>>((ref) {
  final child = ref.watch(activeChildProvider);
  if (child == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getUpcomingVaccinations(child.id, child.ageInMonths);
});

// Medication providers
final medicationsProvider = Provider<List<Medication>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getMedications(childId);
});

final activeMedicationsProvider = Provider<List<Medication>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getActiveMedications(childId);
});

// Medical visit providers
final medicalVisitsProvider = Provider<List<MedicalVisit>>((ref) {
  final childId = ref.watch(activeChildIdProvider);
  if (childId == null) return [];
  final repository = ref.read(healthRepositoryProvider);
  return repository.getMedicalVisits(childId);
});
