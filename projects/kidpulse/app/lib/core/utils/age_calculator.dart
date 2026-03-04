class AgeCalculator {
  static int monthsBetween(DateTime from, DateTime to) {
    return (to.year - from.year) * 12 + to.month - from.month;
  }

  static String ageString(DateTime dateOfBirth) {
    final now = DateTime.now();
    final months = monthsBetween(dateOfBirth, now);

    if (months < 1) {
      final days = now.difference(dateOfBirth).inDays;
      return '$days day${days == 1 ? '' : 's'}';
    } else if (months < 24) {
      return '$months month${months == 1 ? '' : 's'}';
    } else {
      final years = months ~/ 12;
      final remainingMonths = months % 12;
      if (remainingMonths == 0) {
        return '$years year${years == 1 ? '' : 's'}';
      }
      return '$years yr${years == 1 ? '' : 's'}, $remainingMonths mo';
    }
  }

  /// Returns the nearest CDC milestone age window for the given age in months
  static int nearestMilestoneWindow(int ageInMonths) {
    const windows = [2, 4, 6, 9, 12, 15, 18, 24, 30, 36, 48, 60];
    int nearest = windows.first;
    int minDiff = (ageInMonths - nearest).abs();

    for (final window in windows) {
      final diff = (ageInMonths - window).abs();
      if (diff < minDiff) {
        minDiff = diff;
        nearest = window;
      }
    }
    return nearest;
  }
}
