import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'vaccination.g.dart';

@HiveType(typeId: 4)
@JsonSerializable()
class Vaccination extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final String name;

  @HiveField(3)
  final int scheduledAgeMonths;

  @HiveField(4)
  final DateTime? givenDate;

  @HiveField(5)
  final String? provider;

  @HiveField(6)
  final VaccinationStatus status;

  @HiveField(7)
  final String? notes;

  Vaccination({
    required this.id,
    required this.childId,
    required this.name,
    required this.scheduledAgeMonths,
    this.givenDate,
    this.provider,
    this.status = VaccinationStatus.scheduled,
    this.notes,
  });

  factory Vaccination.fromJson(Map<String, dynamic> json) =>
      _$VaccinationFromJson(json);
  Map<String, dynamic> toJson() => _$VaccinationToJson(this);

  Vaccination copyWith({
    String? id,
    String? childId,
    String? name,
    int? scheduledAgeMonths,
    DateTime? givenDate,
    String? provider,
    VaccinationStatus? status,
    String? notes,
  }) {
    return Vaccination(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      name: name ?? this.name,
      scheduledAgeMonths: scheduledAgeMonths ?? this.scheduledAgeMonths,
      givenDate: givenDate ?? this.givenDate,
      provider: provider ?? this.provider,
      status: status ?? this.status,
      notes: notes ?? this.notes,
    );
  }

  bool get isDue => status == VaccinationStatus.scheduled;
  bool get isGiven => status == VaccinationStatus.given;
}

@HiveType(typeId: 12)
enum VaccinationStatus {
  @HiveField(0)
  scheduled,
  @HiveField(1)
  given,
  @HiveField(2)
  skipped,
  @HiveField(3)
  delayed,
}

extension VaccinationStatusExtension on VaccinationStatus {
  String get displayName {
    switch (this) {
      case VaccinationStatus.scheduled:
        return 'Scheduled';
      case VaccinationStatus.given:
        return 'Given';
      case VaccinationStatus.skipped:
        return 'Skipped';
      case VaccinationStatus.delayed:
        return 'Delayed';
    }
  }
}
