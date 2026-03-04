class MedicationLog {
  final int id;
  final int medicationId;
  final DateTime scheduledTime;
  final DateTime? givenTime;
  final String? givenBy;
  final bool wasGiven;

  const MedicationLog({
    required this.id,
    required this.medicationId,
    required this.scheduledTime,
    this.givenTime,
    this.givenBy,
    this.wasGiven = false,
  });

  MedicationLog copyWith({
    int? id,
    int? medicationId,
    DateTime? scheduledTime,
    DateTime? givenTime,
    String? givenBy,
    bool? wasGiven,
  }) {
    return MedicationLog(
      id: id ?? this.id,
      medicationId: medicationId ?? this.medicationId,
      scheduledTime: scheduledTime ?? this.scheduledTime,
      givenTime: givenTime ?? this.givenTime,
      givenBy: givenBy ?? this.givenBy,
      wasGiven: wasGiven ?? this.wasGiven,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'medicationId': medicationId,
    'scheduledTime': scheduledTime.toIso8601String(),
    'givenTime': givenTime?.toIso8601String(),
    'givenBy': givenBy,
    'wasGiven': wasGiven,
  };

  factory MedicationLog.fromJson(Map<String, Object?> json) => MedicationLog(
    id: json['id'] as int,
    medicationId: json['medicationId'] as int,
    scheduledTime: DateTime.parse(json['scheduledTime'] as String),
    givenTime: json['givenTime'] != null
        ? DateTime.parse(json['givenTime'] as String)
        : null,
    givenBy: json['givenBy'] as String?,
    wasGiven: json['wasGiven'] as bool? ?? false,
  );
}
