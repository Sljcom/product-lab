import 'package:hive_flutter/hive_flutter.dart';
import '../../models/child.dart';
import '../../models/activity.dart';
import '../../models/milestone.dart';
import '../../models/growth_entry.dart';
import '../../models/vaccination.dart';
import '../../models/medication.dart';
import '../../models/medical_visit.dart';

class HiveService {
  static const String childrenBox = 'children';
  static const String activitiesBox = 'activities';
  static const String milestonesBox = 'milestones';
  static const String growthEntriesBox = 'growthEntries';
  static const String vaccinationsBox = 'vaccinations';
  static const String medicationsBox = 'medications';
  static const String medicalVisitsBox = 'medicalVisits';
  static const String settingsBox = 'settings';

  static Future<void> init() async {
    await Hive.initFlutter();

    // Register adapters
    Hive.registerAdapter(ChildAdapter());
    Hive.registerAdapter(ActivityAdapter());
    Hive.registerAdapter(ActivityTypeAdapter());
    Hive.registerAdapter(MilestoneAdapter());
    Hive.registerAdapter(MilestoneCategoryAdapter());
    Hive.registerAdapter(GrowthEntryAdapter());
    Hive.registerAdapter(VaccinationAdapter());
    Hive.registerAdapter(VaccinationStatusAdapter());
    Hive.registerAdapter(MedicationAdapter());
    Hive.registerAdapter(MedicalVisitAdapter());

    // Open all boxes
    await Future.wait([
      Hive.openBox<Child>(childrenBox),
      Hive.openBox<Activity>(activitiesBox),
      Hive.openBox<Milestone>(milestonesBox),
      Hive.openBox<GrowthEntry>(growthEntriesBox),
      Hive.openBox<Vaccination>(vaccinationsBox),
      Hive.openBox<Medication>(medicationsBox),
      Hive.openBox<MedicalVisit>(medicalVisitsBox),
      Hive.openBox<dynamic>(settingsBox),
    ]);
  }

  static Box<Child> get children => Hive.box<Child>(childrenBox);
  static Box<Activity> get activities => Hive.box<Activity>(activitiesBox);
  static Box<Milestone> get milestones => Hive.box<Milestone>(milestonesBox);
  static Box<GrowthEntry> get growthEntries =>
      Hive.box<GrowthEntry>(growthEntriesBox);
  static Box<Vaccination> get vaccinations =>
      Hive.box<Vaccination>(vaccinationsBox);
  static Box<Medication> get medications =>
      Hive.box<Medication>(medicationsBox);
  static Box<MedicalVisit> get medicalVisits =>
      Hive.box<MedicalVisit>(medicalVisitsBox);
  static Box<dynamic> get settings => Hive.box<dynamic>(settingsBox);

  static Future<void> clearAll() async {
    await children.clear();
    await activities.clear();
    await milestones.clear();
    await growthEntries.clear();
    await vaccinations.clear();
    await medications.clear();
    await medicalVisits.clear();
    await settings.clear();
  }

  static Future<void> deleteChildData(String childId) async {
    // Delete all data associated with a child
    final activityKeys = activities.keys
        .where((key) => activities.get(key)?.childId == childId)
        .toList();
    await activities.deleteAll(activityKeys);

    final milestoneKeys = milestones.keys
        .where((key) => milestones.get(key)?.childId == childId)
        .toList();
    await milestones.deleteAll(milestoneKeys);

    final growthKeys = growthEntries.keys
        .where((key) => growthEntries.get(key)?.childId == childId)
        .toList();
    await growthEntries.deleteAll(growthKeys);

    final vaccinationKeys = vaccinations.keys
        .where((key) => vaccinations.get(key)?.childId == childId)
        .toList();
    await vaccinations.deleteAll(vaccinationKeys);

    final medicationKeys = medications.keys
        .where((key) => medications.get(key)?.childId == childId)
        .toList();
    await medications.deleteAll(medicationKeys);

    final visitKeys = medicalVisits.keys
        .where((key) => medicalVisits.get(key)?.childId == childId)
        .toList();
    await medicalVisits.deleteAll(visitKeys);

    // Delete the child itself
    await children.delete(childId);
  }
}
