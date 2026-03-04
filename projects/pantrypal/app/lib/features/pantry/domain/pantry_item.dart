import 'package:pantrypal/core/constants/ingredient_categories.dart';

class PantryItem {
  final String id;
  final String name;
  final IngredientCategory category;
  final String? quantity;
  final DateTime? expiryDate;
  final DateTime addedAt;

  const PantryItem({
    required this.id,
    required this.name,
    required this.category,
    this.quantity,
    this.expiryDate,
    required this.addedAt,
  });

  PantryItem copyWith({
    String? id,
    String? name,
    IngredientCategory? category,
    String? quantity,
    DateTime? expiryDate,
    DateTime? addedAt,
    bool clearExpiry = false,
  }) {
    return PantryItem(
      id: id ?? this.id,
      name: name ?? this.name,
      category: category ?? this.category,
      quantity: quantity ?? this.quantity,
      expiryDate: clearExpiry ? null : (expiryDate ?? this.expiryDate),
      addedAt: addedAt ?? this.addedAt,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'name': name,
    'category': category.name,
    'quantity': quantity,
    'expiryDate': expiryDate?.toIso8601String(),
    'addedAt': addedAt.toIso8601String(),
  };

  factory PantryItem.fromJson(Map<String, Object?> json) {
    return PantryItem(
      id: json['id'] as String,
      name: json['name'] as String,
      category: IngredientCategory.values.firstWhere(
        (c) => c.name == json['category'] as String,
        orElse: () => IngredientCategory.produce,
      ),
      quantity: json['quantity'] as String?,
      expiryDate: json['expiryDate'] != null
          ? DateTime.parse(json['expiryDate'] as String)
          : null,
      addedAt: DateTime.parse(json['addedAt'] as String),
    );
  }
}
