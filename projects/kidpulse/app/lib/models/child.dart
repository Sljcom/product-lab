import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'child.g.dart';

@HiveType(typeId: 0)
@JsonSerializable()
class Child extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String name;

  @HiveField(2)
  final DateTime dateOfBirth;

  @HiveField(3)
  final String? gender;

  @HiveField(4)
  final String? photoPath;

  @HiveField(5)
  final DateTime createdAt;

  @HiveField(6)
  final DateTime updatedAt;

  Child({
    required this.id,
    required this.name,
    required this.dateOfBirth,
    this.gender,
    this.photoPath,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Child.fromJson(Map<String, dynamic> json) => _$ChildFromJson(json);
  Map<String, dynamic> toJson() => _$ChildToJson(this);

  Child copyWith({
    String? id,
    String? name,
    DateTime? dateOfBirth,
    String? gender,
    String? photoPath,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return Child(
      id: id ?? this.id,
      name: name ?? this.name,
      dateOfBirth: dateOfBirth ?? this.dateOfBirth,
      gender: gender ?? this.gender,
      photoPath: photoPath ?? this.photoPath,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? DateTime.now(),
    );
  }

  int get ageInMonths {
    final now = DateTime.now();
    return (now.year - dateOfBirth.year) * 12 +
        now.month -
        dateOfBirth.month;
  }

  int get ageInYears => ageInMonths ~/ 12;

  String get ageDisplay {
    final months = ageInMonths;
    if (months < 1) {
      final days = DateTime.now().difference(dateOfBirth).inDays;
      return '$days day${days == 1 ? '' : 's'}';
    } else if (months < 24) {
      return '$months month${months == 1 ? '' : 's'}';
    } else {
      final years = months ~/ 12;
      final remainingMonths = months % 12;
      if (remainingMonths == 0) {
        return '$years year${years == 1 ? '' : 's'}';
      }
      return '$years yr${years == 1 ? '' : 's'}, $remainingMonths mo';
    }
  }

  /// Returns the age stage for adaptive UI
  AgeStage get ageStage {
    final months = ageInMonths;
    if (months < 12) return AgeStage.infant;
    if (months < 36) return AgeStage.toddler;
    if (months < 60) return AgeStage.preschool;
    return AgeStage.schoolAge;
  }
}

enum AgeStage {
  infant,    // 0-12 months
  toddler,   // 1-3 years
  preschool, // 3-5 years
  schoolAge, // 5-12 years
}
