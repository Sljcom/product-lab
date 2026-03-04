class FeedingSchedule {
  final int id;
  final int petId;
  final String foodType;
  final String amount;
  final List<int> feedingHours;

  const FeedingSchedule({
    required this.id,
    required this.petId,
    required this.foodType,
    required this.amount,
    required this.feedingHours,
  });

  FeedingSchedule copyWith({
    int? id,
    int? petId,
    String? foodType,
    String? amount,
    List<int>? feedingHours,
  }) {
    return FeedingSchedule(
      id: id ?? this.id,
      petId: petId ?? this.petId,
      foodType: foodType ?? this.foodType,
      amount: amount ?? this.amount,
      feedingHours: feedingHours ?? this.feedingHours,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'petId': petId,
    'foodType': foodType,
    'amount': amount,
    'feedingHours': feedingHours,
  };

  factory FeedingSchedule.fromJson(Map<String, Object?> json) => FeedingSchedule(
    id: json['id'] as int,
    petId: json['petId'] as int,
    foodType: json['foodType'] as String,
    amount: json['amount'] as String,
    feedingHours: (json['feedingHours'] as List<Object?>)
        .map((e) => (e as num).toInt())
        .toList(),
  );
}
