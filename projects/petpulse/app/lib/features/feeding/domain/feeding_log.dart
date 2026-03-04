class FeedingLog {
  final int id;
  final int petId;
  final DateTime fedAt;
  final String? fedBy;

  const FeedingLog({
    required this.id,
    required this.petId,
    required this.fedAt,
    this.fedBy,
  });

  FeedingLog copyWith({
    int? id,
    int? petId,
    DateTime? fedAt,
    String? fedBy,
  }) {
    return FeedingLog(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      fedAt: fedAt ?? this.fedAt,
      fedBy: fedBy ?? this.fedBy,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'fedAt': fedAt.toIso8601String(),
    'fedBy': fedBy,
  };

  factory FeedingLog.fromJson(Map<String, Object?> json) => FeedingLog(
    id: json['id'] as int,
    petId: json['petId'] as int,
    fedAt: DateTime.parse(json['fedAt'] as String),
    fedBy: json['fedBy'] as String?,
  );
}
