import 'package:hive/hive.dart';
import 'package:json_annotation/json_annotation.dart';

part 'activity.g.dart';

@HiveType(typeId: 1)
@JsonSerializable()
class Activity extends HiveObject {
  @HiveField(0)
  final String id;

  @HiveField(1)
  final String childId;

  @HiveField(2)
  final ActivityType type;

  @HiveField(3)
  final DateTime startTime;

  @HiveField(4)
  final DateTime? endTime;

  @HiveField(5)
  final double? amount;

  @HiveField(6)
  final String? side;

  @HiveField(7)
  final String? notes;

  @HiveField(8)
  final DateTime createdAt;

  Activity({
    required this.id,
    required this.childId,
    required this.type,
    required this.startTime,
    this.endTime,
    this.amount,
    this.side,
    this.notes,
    required this.createdAt,
  });

  factory Activity.fromJson(Map<String, dynamic> json) =>
      _$ActivityFromJson(json);
  Map<String, dynamic> toJson() => _$ActivityToJson(this);

  Activity copyWith({
    String? id,
    String? childId,
    ActivityType? type,
    DateTime? startTime,
    DateTime? endTime,
    double? amount,
    String? side,
    String? notes,
    DateTime? createdAt,
  }) {
    return Activity(
      id: id ?? this.id,
      childId: childId ?? this.childId,
      type: type ?? this.type,
      startTime: startTime ?? this.startTime,
      endTime: endTime ?? this.endTime,
      amount: amount ?? this.amount,
      side: side ?? this.side,
      notes: notes ?? this.notes,
      createdAt: createdAt ?? this.createdAt,
    );
  }

  Duration? get duration {
    if (endTime == null) return null;
    return endTime!.difference(startTime);
  }

  String get durationDisplay {
    final d = duration;
    if (d == null) return 'In progress...';
    final hours = d.inHours;
    final minutes = d.inMinutes % 60;
    if (hours > 0) {
      return '${hours}h ${minutes}m';
    }
    return '${minutes}m';
  }

  String get typeDisplayName {
    switch (type) {
      case ActivityType.feedBreast:
        return 'Breastfeeding${side != null ? ' ($side)' : ''}';
      case ActivityType.feedBottle:
        return 'Bottle${amount != null ? ' (${amount!.toStringAsFixed(0)} ml)' : ''}';
      case ActivityType.feedSolid:
        return 'Solid food';
      case ActivityType.sleep:
        return 'Sleep';
      case ActivityType.diaperWet:
        return 'Wet diaper';
      case ActivityType.diaperDirty:
        return 'Dirty diaper';
      case ActivityType.diaperBoth:
        return 'Mixed diaper';
    }
  }
}

@HiveType(typeId: 10)
enum ActivityType {
  @HiveField(0)
  feedBreast,
  @HiveField(1)
  feedBottle,
  @HiveField(2)
  feedSolid,
  @HiveField(3)
  sleep,
  @HiveField(4)
  diaperWet,
  @HiveField(5)
  diaperDirty,
  @HiveField(6)
  diaperBoth,
}
