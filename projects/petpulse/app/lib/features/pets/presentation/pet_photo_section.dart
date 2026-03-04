import 'dart:io';
import 'package:flutter/material.dart';

class PetPhotoSection extends StatelessWidget {
  final String? photoPath;
  final String petName;
  final double height;

  const PetPhotoSection({
    super.key,
    this.photoPath,
    required this.petName,
    this.height = 200,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    if (photoPath != null && File(photoPath!).existsSync()) {
      return SizedBox(
        height: height,
        width: double.infinity,
        child: Image.file(
          File(photoPath!),
          fit: BoxFit.cover,
        ),
      );
    }

    return Container(
      height: height,
      width: double.infinity,
      decoration: BoxDecoration(
        color: theme.colorScheme.primaryContainer.withOpacity(0.3),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.pets,
            size: 64,
            color: theme.colorScheme.primary.withOpacity(0.4),
          ),
          const SizedBox(height: 8),
          Text(
            petName,
            style: theme.textTheme.headlineSmall?.copyWith(
              color: theme.colorScheme.primary.withOpacity(0.6),
            ),
          ),
        ],
      ),
    );
  }
}
