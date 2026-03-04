import '../../../core/utils/date_utils.dart';

class Pet {
  final int id;
  final String name;
  final String species;
  final String? breed;
  final DateTime? birthdate;
  final String? photoPath;
  final DateTime createdAt;
  final bool isArchived;
  final String? emergencyVetName;
  final String? emergencyVetPhone;

  const Pet({
    required this.id,
    required this.name,
    required this.species,
    this.breed,
    this.birthdate,
    this.photoPath,
    required this.createdAt,
    this.isArchived = false,
    this.emergencyVetName,
    this.emergencyVetPhone,
  });

  String get ageDisplay {
    if (birthdate == null) return 'Age unknown';
    return AppDateUtils.petAge(birthdate!);
  }

  Pet copyWith({
    int? id,
    String? name,
    String? species,
    String? breed,
    DateTime? birthdate,
    String? photoPath,
    DateTime? createdAt,
    bool? isArchived,
    String? emergencyVetName,
    String? emergencyVetPhone,
  }) {
    return Pet(
      id: id ?? this.id,
      name: name ?? this.name,
      species: species ?? this.species,
      breed: breed ?? this.breed,
      birthdate: birthdate ?? this.birthdate,
      photoPath: photoPath ?? this.photoPath,
      createdAt: createdAt ?? this.createdAt,
      isArchived: isArchived ?? this.isArchived,
      emergencyVetName: emergencyVetName ?? this.emergencyVetName,
      emergencyVetPhone: emergencyVetPhone ?? this.emergencyVetPhone,
    );
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'name': name,
    'species': species,
    'breed': breed,
    'birthdate': birthdate?.toIso8601String(),
    'photoPath': photoPath,
    'createdAt': createdAt.toIso8601String(),
    'isArchived': isArchived,
    'emergencyVetName': emergencyVetName,
    'emergencyVetPhone': emergencyVetPhone,
  };

  factory Pet.fromJson(Map<String, Object?> json) => Pet(
    id: json['id'] as int,
    name: json['name'] as String,
    species: json['species'] as String,
    breed: json['breed'] as String?,
    birthdate: json['birthdate'] != null
        ? DateTime.parse(json['birthdate'] as String)
        : null,
    photoPath: json['photoPath'] as String?,
    createdAt: DateTime.parse(json['createdAt'] as String),
    isArchived: json['isArchived'] as bool? ?? false,
    emergencyVetName: json['emergencyVetName'] as String?,
    emergencyVetPhone: json['emergencyVetPhone'] as String?,
  );
}
