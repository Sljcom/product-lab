class Medication {
  final int id;
  final int petId;
  final String name;
  final String dosage;
  final String frequency;
  final List<int> reminderHours;
  final int? customIntervalDays;
  final DateTime startDate;
  final DateTime? endDate;
  final bool isActive;
  final String? notes;

  const Medication({
    required this.id,
    required this.petId,
    required this.name,
    required this.dosage,
    required this.frequency,
    required this.reminderHours,
    this.customIntervalDays,
    required this.startDate,
    this.endDate,
    this.isActive = true,
    this.notes,
  });

  Medication copyWith({
    int? id,
    int? petId,
    String? name,
    String? dosage,
    String? frequency,
    List<int>? reminderHours,
    int? customIntervalDays,
    DateTime? startDate,
    DateTime? endDate,
    bool? isActive,
    String? notes,
  }) {
    return Medication(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      name: name ?? this.name,
      dosage: dosage ?? this.dosage,
      frequency: frequency ?? this.frequency,
      reminderHours: reminderHours ?? this.reminderHours,
      customIntervalDays: customIntervalDays ?? this.customIntervalDays,
      startDate: startDate ?? this.startDate,
      endDate: endDate ?? this.endDate,
      isActive: isActive ?? this.isActive,
      notes: notes ?? this.notes,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'name': name,
    'dosage': dosage,
    'frequency': frequency,
    'reminderHours': reminderHours,
    'customIntervalDays': customIntervalDays,
    'startDate': startDate.toIso8601String(),
    'endDate': endDate?.toIso8601String(),
    'isActive': isActive,
    'notes': notes,
  };

  factory Medication.fromJson(Map<String, Object?> json) => Medication(
    id: json['id'] as int,
    petId: json['petId'] as int,
    name: json['name'] as String,
    dosage: json['dosage'] as String,
    frequency: json['frequency'] as String,
    reminderHours: (json['reminderHours'] as List<Object?>)
        .map((e) => (e as num).toInt())
        .toList(),
    customIntervalDays: json['customIntervalDays'] as int?,
    startDate: DateTime.parse(json['startDate'] as String),
    endDate: json['endDate'] != null
        ? DateTime.parse(json['endDate'] as String)
        : null,
    isActive: json['isActive'] as bool? ?? true,
    notes: json['notes'] as String?,
  );
}
