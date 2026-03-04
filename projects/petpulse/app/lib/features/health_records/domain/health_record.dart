class HealthRecord {
  final int id;
  final int petId;
  final String type;
  final String title;
  final String? description;
  final DateTime date;
  final DateTime? nextDueDate;
  final String? vetClinic;

  const HealthRecord({
    required this.id,
    required this.petId,
    required this.type,
    required this.title,
    this.description,
    required this.date,
    this.nextDueDate,
    this.vetClinic,
  });

  HealthRecord copyWith({
    int? id,
    int? petId,
    String? type,
    String? title,
    String? description,
    DateTime? date,
    DateTime? nextDueDate,
    String? vetClinic,
  }) {
    return HealthRecord(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      type: type ?? this.type,
      title: title ?? this.title,
      description: description ?? this.description,
      date: date ?? this.date,
      nextDueDate: nextDueDate ?? this.nextDueDate,
      vetClinic: vetClinic ?? this.vetClinic,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'type': type,
    'title': title,
    'description': description,
    'date': date.toIso8601String(),
    'nextDueDate': nextDueDate?.toIso8601String(),
    'vetClinic': vetClinic,
  };

  factory HealthRecord.fromJson(Map<String, Object?> json) => HealthRecord(
    id: json['id'] as int,
    petId: json['petId'] as int,
    type: json['type'] as String,
    title: json['title'] as String,
    description: json['description'] as String?,
    date: DateTime.parse(json['date'] as String),
    nextDueDate: json['nextDueDate'] != null
        ? DateTime.parse(json['nextDueDate'] as String)
        : null,
    vetClinic: json['vetClinic'] as String?,
  );
}
