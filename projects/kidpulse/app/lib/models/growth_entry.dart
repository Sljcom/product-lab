import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'growth_entry.g.dart';

@HiveType(typeId: 3)
@JsonSerializable()
class GrowthEntry extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final DateTime date;

  @HiveField(3)
  final double? weightKg;

  @HiveField(4)
  final double? heightCm;

  @HiveField(5)
  final double? headCircumferenceCm;

  @HiveField(6)
  final String? notes;

  GrowthEntry({
    required this.id,
    required this.childId,
    required this.date,
    this.weightKg,
    this.heightCm,
    this.headCircumferenceCm,
    this.notes,
  });

  factory GrowthEntry.fromJson(Map<String, dynamic> json) =>
      _$GrowthEntryFromJson(json);
  Map<String, dynamic> toJson() => _$GrowthEntryToJson(this);

  GrowthEntry copyWith({
    String? id,
    String? childId,
    DateTime? date,
    double? weightKg,
    double? heightCm,
    double? headCircumferenceCm,
    String? notes,
  }) {
    return GrowthEntry(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      date: date ?? this.date,
      weightKg: weightKg ?? this.weightKg,
      heightCm: heightCm ?? this.heightCm,
      headCircumferenceCm: headCircumferenceCm ?? this.headCircumferenceCm,
      notes: notes ?? this.notes,
    );
  }
}
