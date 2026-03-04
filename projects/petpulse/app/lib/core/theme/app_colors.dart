import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  // Primary — warm teal/green (pet-friendly, calming)
  static const Color primarySeed = Color(0xFF2A9D8F);

  // Status colors
  static const Color success = Color(0xFF4CAF50);
  static const Color warning = Color(0xFFFFA726);
  static const Color error = Color(0xFFEF5350);
  static const Color overdue = Color(0xFFE53935);

  // Pet species colors (for avatar fallbacks)
  static const Color dogColor = Color(0xFF8D6E63);
  static const Color catColor = Color(0xFFFF8A65);
  static const Color birdColor = Color(0xFF4FC3F7);
  static const Color reptileColor = Color(0xFF81C784);
  static const Color fishColor = Color(0xFF4DD0E1);
  static const Color otherColor = Color(0xFFBA68C8);

  static Color speciesColor(String species) {
    switch (species.toLowerCase()) {
      case 'dog':
        return dogColor;
      case 'cat':
        return catColor;
      case 'bird':
        return birdColor;
      case 'reptile':
        return reptileColor;
      case 'fish':
        return fishColor;
      default:
        return otherColor;
    }
  }
}
