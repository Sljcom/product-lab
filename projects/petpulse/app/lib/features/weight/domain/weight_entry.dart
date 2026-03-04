class WeightEntry {
  final int id;
  final int petId;
  final double weight;
  final String unit;
  final DateTime date;

  const WeightEntry({
    required this.id,
    required this.petId,
    required this.weight,
    required this.unit,
    required this.date,
  });

  WeightEntry copyWith({
    int? id,
    int? petId,
    double? weight,
    String? unit,
    DateTime? date,
  }) {
    return WeightEntry(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      weight: weight ?? this.weight,
      unit: unit ?? this.unit,
      date: date ?? this.date,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'weight': weight,
    'unit': unit,
    'date': date.toIso8601String(),
  };

  factory WeightEntry.fromJson(Map<String, Object?> json) => WeightEntry(
    id: json['id'] as int,
    petId: json['petId'] as int,
    weight: (json['weight'] as num).toDouble(),
    unit: json['unit'] as String,
    date: DateTime.parse(json['date'] as String),
  );
}
