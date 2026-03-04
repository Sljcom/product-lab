import '../../../core/constants/app_constants.dart';
import 'medication.dart';

class MedicationSchedule {
  final Medication medication;

  MedicationSchedule(this.medication);

  List<DateTime> scheduledTimesForDay(DateTime day) {
    if (!medication.isActive) return [];

    final dayStart = DateTime(day.year, day.month, day.day);
    final startDay = DateTime(
      medication.startDate.year,
      medication.startDate.month,
      medication.startDate.day,
    );

    if (dayStart.isBefore(startDay)) return [];

    if (medication.endDate != null) {
      final endDay = DateTime(
        medication.endDate!.year,
        medication.endDate!.month,
        medication.endDate!.day,
      );
      if (dayStart.isAfter(endDay)) return [];
    }

    if (!_isScheduledDay(dayStart, startDay)) return [];

    return medication.reminderHours
        .map((hour) => DateTime(day.year, day.month, day.day, hour))
        .toList();
  }

  bool _isScheduledDay(DateTime day, DateTime startDay) {
    switch (medication.frequency) {
      case AppConstants.daily:
      case AppConstants.twiceDaily:
        return true;

      case AppConstants.weekly:
        return day.weekday == startDay.weekday;

      case AppConstants.monthly:
        return day.day == startDay.day;

      case AppConstants.custom:
        if (medication.customIntervalDays == null ||
            medication.customIntervalDays! <= 0) {
          return true;
        }
        final daysDiff = day.difference(startDay).inDays;
        return daysDiff % medication.customIntervalDays! == 0;

      default:
        return true;
    }
  }

  static double calculateAdherence(int given, int total) {
    if (total == 0) return 1.0;
    return given / total;
  }
}
