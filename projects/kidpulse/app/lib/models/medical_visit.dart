import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'medical_visit.g.dart';

@HiveType(typeId: 6)
@JsonSerializable()
class MedicalVisit extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final DateTime date;

  @HiveField(3)
  final String? provider;

  @HiveField(4)
  final String reason;

  @HiveField(5)
  final String? notes;

  @HiveField(6)
  final double? weightKg;

  @HiveField(7)
  final double? heightCm;

  MedicalVisit({
    required this.id,
    required this.childId,
    required this.date,
    this.provider,
    required this.reason,
    this.notes,
    this.weightKg,
    this.heightCm,
  });

  factory MedicalVisit.fromJson(Map<String, dynamic> json) =>
      _$MedicalVisitFromJson(json);
  Map<String, dynamic> toJson() => _$MedicalVisitToJson(this);

  MedicalVisit copyWith({
    String? id,
    String? childId,
    DateTime? date,
    String? provider,
    String? reason,
    String? notes,
    double? weightKg,
    double? heightCm,
  }) {
    return MedicalVisit(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      date: date ?? this.date,
      provider: provider ?? this.provider,
      reason: reason ?? this.reason,
      notes: notes ?? this.notes,
      weightKg: weightKg ?? this.weightKg,
      heightCm: heightCm ?? this.heightCm,
    );
  }
}
