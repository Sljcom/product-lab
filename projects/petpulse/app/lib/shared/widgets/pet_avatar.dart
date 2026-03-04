import 'dart:io';
import 'package:flutter/material.dart';
import '../../core/theme/app_colors.dart';
import '../../features/pets/domain/species.dart';

class PetAvatar extends StatelessWidget {
  final String? photoPath;
  final String species;
  final String name;
  final double radius;

  const PetAvatar({
    super.key,
    this.photoPath,
    required this.species,
    required this.name,
    this.radius = 24,
  });

  @override
  Widget build(BuildContext context) {
    if (photoPath != null && File(photoPath!).existsSync()) {
      return CircleAvatar(
        radius: radius,
        backgroundImage: FileImage(File(photoPath!)),
      );
    }

    final speciesType = SpeciesType.fromString(species);

    return CircleAvatar(
      radius: radius,
      backgroundColor: AppColors.speciesColor(species).withOpacity(0.2),
      child: Icon(
        speciesType.icon,
        size: radius * 0.9,
        color: AppColors.speciesColor(species),
      ),
    );
  }
}
