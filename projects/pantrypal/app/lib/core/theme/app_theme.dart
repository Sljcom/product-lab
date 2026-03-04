import 'package:flutter/material.dart';
import 'package:pantrypal/core/theme/app_colors.dart';

class AppTheme {
  static ThemeData light() {
    return ThemeData(
      useMaterial3: true,
      colorSchemeSeed: AppColors.seedColor,
      brightness: Brightness.light,
    );
  }

  static ThemeData dark() {
    return ThemeData(
      useMaterial3: true,
      colorSchemeSeed: AppColors.seedColor,
      brightness: Brightness.dark,
    );
  }
}
