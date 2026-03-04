import 'package:flutter_test/flutter_test.dart';
import 'package:petpulse/features/medications/domain/medication.dart';
import 'package:petpulse/features/medications/domain/medication_schedule.dart';
import 'package:petpulse/core/constants/app_constants.dart';

Medication _createMedication({
  String frequency = AppConstants.daily,
  List<int> reminderHours = const [8, 20],
  DateTime? startDate,
  DateTime? endDate,
  bool isActive = true,
  int? customIntervalDays,
}) {
  return Medication()
    ..id = 1
    ..petId = 1
    ..name = 'Test Med'
    ..dosage = '1 tablet'
    ..frequency = frequency
    ..reminderHours = reminderHours
    ..startDate = startDate ?? DateTime(2026, 1, 1)
    ..endDate = endDate
    ..isActive = isActive
    ..customIntervalDays = customIntervalDays;
}

void main() {
  group('MedicationSchedule', () {
    group('scheduledTimesForDay', () {
      test('daily medication returns all reminder hours', () {
        final med = _createMedication(
          frequency: AppConstants.daily,
          reminderHours: [8, 20],
        );
        final schedule = MedicationSchedule(med);
        final day = DateTime(2026, 2, 15);
        final times = schedule.scheduledTimesForDay(day);

        expect(times.length, 2);
        expect(times[0].hour, 8);
        expect(times[1].hour, 20);
      });

      test('returns empty if medication is inactive', () {
        final med = _createMedication(isActive: false);
        final schedule = MedicationSchedule(med);
        final times = schedule.scheduledTimesForDay(DateTime(2026, 2, 15));

        expect(times, isEmpty);
      });

      test('returns empty if day is before start date', () {
        final med = _createMedication(
          startDate: DateTime(2026, 3, 1),
        );
        final schedule = MedicationSchedule(med);
        final times = schedule.scheduledTimesForDay(DateTime(2026, 2, 15));

        expect(times, isEmpty);
      });

      test('returns empty if day is after end date', () {
        final med = _createMedication(
          endDate: DateTime(2026, 2, 10),
        );
        final schedule = MedicationSchedule(med);
        final times = schedule.scheduledTimesForDay(DateTime(2026, 2, 15));

        expect(times, isEmpty);
      });

      test('weekly medication only fires on correct weekday', () {
        final startDate = DateTime(2026, 2, 2); // Monday
        final med = _createMedication(
          frequency: AppConstants.weekly,
          startDate: startDate,
          reminderHours: [9],
        );
        final schedule = MedicationSchedule(med);

        // Next Monday should have times
        final nextMonday = DateTime(2026, 2, 9);
        expect(schedule.scheduledTimesForDay(nextMonday), isNotEmpty);

        // Tuesday should be empty
        final tuesday = DateTime(2026, 2, 10);
        expect(schedule.scheduledTimesForDay(tuesday), isEmpty);
      });

      test('monthly medication only fires on correct day of month', () {
        final startDate = DateTime(2026, 1, 15);
        final med = _createMedication(
          frequency: AppConstants.monthly,
          startDate: startDate,
          reminderHours: [10],
        );
        final schedule = MedicationSchedule(med);

        // 15th of next month should have times
        final feb15 = DateTime(2026, 2, 15);
        expect(schedule.scheduledTimesForDay(feb15), isNotEmpty);

        // 16th should be empty
        final feb16 = DateTime(2026, 2, 16);
        expect(schedule.scheduledTimesForDay(feb16), isEmpty);
      });

      test('custom interval fires every N days', () {
        final startDate = DateTime(2026, 1, 1);
        final med = _createMedication(
          frequency: AppConstants.custom,
          startDate: startDate,
          customIntervalDays: 3,
          reminderHours: [8],
        );
        final schedule = MedicationSchedule(med);

        // Day 0 (start) - should fire
        expect(schedule.scheduledTimesForDay(DateTime(2026, 1, 1)), isNotEmpty);
        // Day 1 - should not fire
        expect(schedule.scheduledTimesForDay(DateTime(2026, 1, 2)), isEmpty);
        // Day 2 - should not fire
        expect(schedule.scheduledTimesForDay(DateTime(2026, 1, 3)), isEmpty);
        // Day 3 - should fire
        expect(schedule.scheduledTimesForDay(DateTime(2026, 1, 4)), isNotEmpty);
        // Day 6 - should fire
        expect(schedule.scheduledTimesForDay(DateTime(2026, 1, 7)), isNotEmpty);
      });
    });

    group('calculateAdherence', () {
      test('returns 1.0 for perfect adherence', () {
        expect(MedicationSchedule.calculateAdherence(10, 10), 1.0);
      });

      test('returns 0.5 for half adherence', () {
        expect(MedicationSchedule.calculateAdherence(5, 10), 0.5);
      });

      test('returns 1.0 for zero total', () {
        expect(MedicationSchedule.calculateAdherence(0, 0), 1.0);
      });

      test('returns 0.0 for zero given', () {
        expect(MedicationSchedule.calculateAdherence(0, 10), 0.0);
      });
    });
  });
}
