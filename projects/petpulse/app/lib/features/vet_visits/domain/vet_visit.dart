class VetVisit {
  final int id;
  final int petId;
  final DateTime date;
  final String clinicName;
  final String reason;
  final String? notes;
  final double? cost;
  final String? vetName;
  final bool isUpcoming;

  const VetVisit({
    required this.id,
    required this.petId,
    required this.date,
    required this.clinicName,
    required this.reason,
    this.notes,
    this.cost,
    this.vetName,
    this.isUpcoming = false,
  });

  VetVisit copyWith({
    int? id,
    int? petId,
    DateTime? date,
    String? clinicName,
    String? reason,
    String? notes,
    double? cost,
    String? vetName,
    bool? isUpcoming,
  }) {
    return VetVisit(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      date: date ?? this.date,
      clinicName: clinicName ?? this.clinicName,
      reason: reason ?? this.reason,
      notes: notes ?? this.notes,
      cost: cost ?? this.cost,
      vetName: vetName ?? this.vetName,
      isUpcoming: isUpcoming ?? this.isUpcoming,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'date': date.toIso8601String(),
    'clinicName': clinicName,
    'reason': reason,
    'notes': notes,
    'cost': cost,
    'vetName': vetName,
    'isUpcoming': isUpcoming,
  };

  factory VetVisit.fromJson(Map<String, Object?> json) => VetVisit(
    id: json['id'] as int,
    petId: json['petId'] as int,
    date: DateTime.parse(json['date'] as String),
    clinicName: json['clinicName'] as String,
    reason: json['reason'] as String,
    notes: json['notes'] as String?,
    cost: (json['cost'] as num?)?.toDouble(),
    vetName: json['vetName'] as String?,
    isUpcoming: json['isUpcoming'] as bool? ?? false,
  );
}
