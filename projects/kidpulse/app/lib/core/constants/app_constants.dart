class AppConstants {
  static const String appName = 'KidPulse';
  static const String appTagline = 'Track your child\'s world. From birth to 12.';

  // Free tier limits
  static const int freeChildLimit = 1;
  static const int freePhotosPerChild = 10;

  // Premium pricing
  static const String premiumYearlyPrice = '\$24.99/year';
  static const String premiumMonthlyPrice = '\$2.99/month';

  // CDC milestone age windows (months)
  static const List<int> milestoneAgeWindows = [
    2, 4, 6, 9, 12, 15, 18, 24, 30, 36, 48, 60, 72, 84, 96, 108, 120, 132, 144,
  ];

  // CDC recommended vaccination schedule
  static const List<Map<String, Object>> cdcVaccinations = [
    {'name': 'Hepatitis B (HepB) - Dose 1', 'ageMonths': 0},
    {'name': 'Hepatitis B (HepB) - Dose 2', 'ageMonths': 1},
    {'name': 'DTaP - Dose 1', 'ageMonths': 2},
    {'name': 'IPV (Polio) - Dose 1', 'ageMonths': 2},
    {'name': 'Hib - Dose 1', 'ageMonths': 2},
    {'name': 'PCV13 - Dose 1', 'ageMonths': 2},
    {'name': 'Rotavirus (RV) - Dose 1', 'ageMonths': 2},
    {'name': 'DTaP - Dose 2', 'ageMonths': 4},
    {'name': 'IPV (Polio) - Dose 2', 'ageMonths': 4},
    {'name': 'Hib - Dose 2', 'ageMonths': 4},
    {'name': 'PCV13 - Dose 2', 'ageMonths': 4},
    {'name': 'Rotavirus (RV) - Dose 2', 'ageMonths': 4},
    {'name': 'DTaP - Dose 3', 'ageMonths': 6},
    {'name': 'Hepatitis B (HepB) - Dose 3', 'ageMonths': 6},
    {'name': 'IPV (Polio) - Dose 3', 'ageMonths': 6},
    {'name': 'Hib - Dose 3', 'ageMonths': 6},
    {'name': 'PCV13 - Dose 3', 'ageMonths': 6},
    {'name': 'Influenza (annual)', 'ageMonths': 6},
    {'name': 'MMR - Dose 1', 'ageMonths': 12},
    {'name': 'Varicella - Dose 1', 'ageMonths': 12},
    {'name': 'Hepatitis A (HepA) - Dose 1', 'ageMonths': 12},
    {'name': 'PCV13 - Dose 4', 'ageMonths': 12},
    {'name': 'Hib - Booster', 'ageMonths': 12},
    {'name': 'DTaP - Dose 4', 'ageMonths': 15},
    {'name': 'Hepatitis A (HepA) - Dose 2', 'ageMonths': 18},
    {'name': 'DTaP - Dose 5', 'ageMonths': 48},
    {'name': 'IPV (Polio) - Dose 4', 'ageMonths': 48},
    {'name': 'MMR - Dose 2', 'ageMonths': 48},
    {'name': 'Varicella - Dose 2', 'ageMonths': 48},
    {'name': 'Tdap Booster', 'ageMonths': 132},
    {'name': 'HPV - Dose 1', 'ageMonths': 132},
    {'name': 'HPV - Dose 2', 'ageMonths': 138},
    {'name': 'Meningococcal (MenACWY) - Dose 1', 'ageMonths': 132},
  ];
}
