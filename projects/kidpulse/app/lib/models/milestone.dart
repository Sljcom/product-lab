import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'milestone.g.dart';

@HiveType(typeId: 2)
@JsonSerializable()
class Milestone extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final String? cdcId;

  @HiveField(3)
  final String title;

  @HiveField(4)
  final MilestoneCategory category;

  @HiveField(5)
  final int ageMonthsExpected;

  @HiveField(6)
  final DateTime? achievedDate;

  @HiveField(7)
  final String? photoPath;

  @HiveField(8)
  final bool isCustom;

  @HiveField(9)
  final String? notes;

  Milestone({
    required this.id,
    required this.childId,
    this.cdcId,
    required this.title,
    required this.category,
    required this.ageMonthsExpected,
    this.achievedDate,
    this.photoPath,
    this.isCustom = false,
    this.notes,
  });

  factory Milestone.fromJson(Map<String, dynamic> json) =>
      _$MilestoneFromJson(json);
  Map<String, dynamic> toJson() => _$MilestoneToJson(this);

  Milestone copyWith({
    String? id,
    String? childId,
    String? cdcId,
    String? title,
    MilestoneCategory? category,
    int? ageMonthsExpected,
    DateTime? achievedDate,
    String? photoPath,
    bool? isCustom,
    String? notes,
  }) {
    return Milestone(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      cdcId: cdcId ?? this.cdcId,
      title: title ?? this.title,
      category: category ?? this.category,
      ageMonthsExpected: ageMonthsExpected ?? this.ageMonthsExpected,
      achievedDate: achievedDate ?? this.achievedDate,
      photoPath: photoPath ?? this.photoPath,
      isCustom: isCustom ?? this.isCustom,
      notes: notes ?? this.notes,
    );
  }

  bool get isAchieved => achievedDate != null;
}

@HiveType(typeId: 11)
enum MilestoneCategory {
  @HiveField(0)
  motor,
  @HiveField(1)
  communication,
  @HiveField(2)
  cognitive,
  @HiveField(3)
  socialEmotional,
}

extension MilestoneCategoryExtension on MilestoneCategory {
  String get displayName {
    switch (this) {
      case MilestoneCategory.motor:
        return 'Motor';
      case MilestoneCategory.communication:
        return 'Communication';
      case MilestoneCategory.cognitive:
        return 'Cognitive';
      case MilestoneCategory.socialEmotional:
        return 'Social-Emotional';
    }
  }

  String get icon {
    switch (this) {
      case MilestoneCategory.motor:
        return 'directions_run';
      case MilestoneCategory.communication:
        return 'chat_bubble';
      case MilestoneCategory.cognitive:
        return 'psychology';
      case MilestoneCategory.socialEmotional:
        return 'favorite';
    }
  }
}
