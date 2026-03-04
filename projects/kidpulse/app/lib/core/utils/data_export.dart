import 'dart:convert';
import '../../data/local/hive_service.dart';

class DataExporter {
  static Map<String, Object> exportAllData() {
    final children = HiveService.children.values.map((c) => c.toJson()).toList();
    final activities =
        HiveService.activities.values.map((a) => a.toJson()).toList();
    final milestones =
        HiveService.milestones.values.map((m) => m.toJson()).toList();
    final growthEntries =
        HiveService.growthEntries.values.map((g) => g.toJson()).toList();
    final vaccinations =
        HiveService.vaccinations.values.map((v) => v.toJson()).toList();
    final medications =
        HiveService.medications.values.map((m) => m.toJson()).toList();
    final medicalVisits =
        HiveService.medicalVisits.values.map((v) => v.toJson()).toList();

    return {
      'exportDate': DateTime.now().toIso8601String(),
      'appVersion': '1.0.0',
      'children': children,
      'activities': activities,
      'milestones': milestones,
      'growthEntries': growthEntries,
      'vaccinations': vaccinations,
      'medications': medications,
      'medicalVisits': medicalVisits,
    };
  }

  static String exportAsJson() {
    final data = exportAllData();
    const encoder = JsonEncoder.withIndent('  ');
    return encoder.convert(data);
  }
}
