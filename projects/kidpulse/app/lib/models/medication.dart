import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'medication.g.dart';

@HiveType(typeId: 5)
@JsonSerializable()
class Medication extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final String name;

  @HiveField(3)
  final String dosage;

  @HiveField(4)
  final String frequency;

  @HiveField(5)
  final DateTime startDate;

  @HiveField(6)
  final DateTime? endDate;

  @HiveField(7)
  final bool reminderEnabled;

  @HiveField(8)
  final String? notes;

  Medication({
    required this.id,
    required this.childId,
    required this.name,
    required this.dosage,
    required this.frequency,
    required this.startDate,
    this.endDate,
    this.reminderEnabled = false,
    this.notes,
  });

  factory Medication.fromJson(Map<String, dynamic> json) =>
      _$MedicationFromJson(json);
  Map<String, dynamic> toJson() => _$MedicationToJson(this);

  Medication copyWith({
    String? id,
    String? childId,
    String? name,
    String? dosage,
    String? frequency,
    DateTime? startDate,
    DateTime? endDate,
    bool? reminderEnabled,
    String? notes,
  }) {
    return Medication(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      name: name ?? this.name,
      dosage: dosage ?? this.dosage,
      frequency: frequency ?? this.frequency,
      startDate: startDate ?? this.startDate,
      endDate: endDate ?? this.endDate,
      reminderEnabled: reminderEnabled ?? this.reminderEnabled,
      notes: notes ?? this.notes,
    );
  }

  bool get isActive {
    if (endDate == null) return true;
    return DateTime.now().isBefore(endDate!);
  }
}
