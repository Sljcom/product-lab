import 'dart:convert';
import 'package:flutter/services.dart';
import 'package:uuid/uuid.dart';
import '../../models/milestone.dart';
import '../../data/repositories/milestone_repository.dart';

class MilestoneSeeder {
  static const _uuid = Uuid();

  static MilestoneCategory _parseCategory(String category) {
    switch (category) {
      case 'motor':
        return MilestoneCategory.motor;
      case 'communication':
        return MilestoneCategory.communication;
      case 'cognitive':
        return MilestoneCategory.cognitive;
      case 'socialEmotional':
        return MilestoneCategory.socialEmotional;
      default:
        return MilestoneCategory.cognitive;
    }
  }

  /// Seeds CDC milestones for a child based on their age
  static Future<void> seedForChild({
    required String childId,
    required int ageInMonths,
    required MilestoneRepository repository,
  }) async {
    // Check if milestones already exist for this child
    final existing = repository.getForChild(childId);
    if (existing.isNotEmpty) return;

    final jsonString =
        await rootBundle.loadString('assets/data/cdc_milestones.json');
    final List<dynamic> data = json.decode(jsonString) as List<dynamic>;

    final List<Milestone> milestones = [];

    for (final ageGroup in data) {
      final map = ageGroup as Map<String, dynamic>;
      final ageMonths = map['ageMonths'] as int;
      final milestoneList = map['milestones'] as List<dynamic>;

      for (final m in milestoneList) {
        final mMap = m as Map<String, dynamic>;
        milestones.add(Milestone(
          id: _uuid.v4(),
          childId: childId,
          cdcId: 'cdc_${ageMonths}_${milestoneList.indexOf(m)}',
          title: mMap['title'] as String,
          category: _parseCategory(mMap['category'] as String),
          ageMonthsExpected: ageMonths,
          isCustom: false,
        ));
      }
    }

    await repository.saveAll(milestones);
  }
}
