import 'package:flutter_test/flutter_test.dart';
import 'package:petpulse/core/utils/date_utils.dart';

void main() {
  group('AppDateUtils', () {
    group('formatFull', () {
      test('formats date correctly', () {
        final date = DateTime(2026, 2, 15);
        expect(AppDateUtils.formatFull(date), 'Feb 15, 2026');
      });
    });

    group('formatShort', () {
      test('formats date without year', () {
        final date = DateTime(2026, 3, 5);
        expect(AppDateUtils.formatShort(date), 'Mar 5');
      });
    });

    group('timeAgo', () {
      test('returns "Just now" for recent times', () {
        final now = DateTime.now();
        expect(AppDateUtils.timeAgo(now), 'Just now');
      });

      test('returns minutes ago', () {
        final fiveMinAgo = DateTime.now().subtract(const Duration(minutes: 5));
        expect(AppDateUtils.timeAgo(fiveMinAgo), '5 minutes ago');
      });

      test('returns hours ago', () {
        final threeHoursAgo = DateTime.now().subtract(const Duration(hours: 3));
        expect(AppDateUtils.timeAgo(threeHoursAgo), '3 hours ago');
      });

      test('returns days ago', () {
        final twoDaysAgo = DateTime.now().subtract(const Duration(days: 2));
        expect(AppDateUtils.timeAgo(twoDaysAgo), '2 days ago');
      });

      test('returns singular forms', () {
        final oneDayAgo = DateTime.now().subtract(const Duration(days: 1));
        expect(AppDateUtils.timeAgo(oneDayAgo), '1 day ago');
      });
    });

    group('dueIn', () {
      test('returns "Due today" for today', () {
        final today = DateTime.now();
        expect(AppDateUtils.dueIn(today), 'Due today');
      });

      test('returns "Due tomorrow" for tomorrow', () {
        final tomorrow = DateTime.now().add(const Duration(days: 1));
        expect(AppDateUtils.dueIn(tomorrow), 'Due tomorrow');
      });

      test('returns "Overdue" for past dates', () {
        final yesterday = DateTime.now().subtract(const Duration(days: 3));
        expect(AppDateUtils.dueIn(yesterday), contains('Overdue'));
      });

      test('returns "Due in X days" for near future', () {
        final inFiveDays = DateTime.now().add(const Duration(days: 5));
        expect(AppDateUtils.dueIn(inFiveDays), 'Due in 5 days');
      });
    });

    group('isOverdue', () {
      test('returns true for past dates', () {
        final yesterday = DateTime.now().subtract(const Duration(days: 1));
        expect(AppDateUtils.isOverdue(yesterday), isTrue);
      });

      test('returns false for future dates', () {
        final tomorrow = DateTime.now().add(const Duration(days: 1));
        expect(AppDateUtils.isOverdue(tomorrow), isFalse);
      });

      test('returns false for today', () {
        final today = DateTime.now();
        expect(AppDateUtils.isOverdue(today), isFalse);
      });
    });

    group('isDueToday', () {
      test('returns true for today', () {
        final now = DateTime.now();
        expect(AppDateUtils.isDueToday(now), isTrue);
      });

      test('returns false for tomorrow', () {
        final tomorrow = DateTime.now().add(const Duration(days: 1));
        expect(AppDateUtils.isDueToday(tomorrow), isFalse);
      });
    });

    group('isDueSoon', () {
      test('returns true for dates within default 7 days', () {
        final inFiveDays = DateTime.now().add(const Duration(days: 5));
        expect(AppDateUtils.isDueSoon(inFiveDays), isTrue);
      });

      test('returns false for dates beyond 7 days', () {
        final inTenDays = DateTime.now().add(const Duration(days: 10));
        expect(AppDateUtils.isDueSoon(inTenDays), isFalse);
      });

      test('returns true for today', () {
        final today = DateTime.now();
        expect(AppDateUtils.isDueSoon(today), isTrue);
      });
    });

    group('petAge', () {
      test('returns years for older pets', () {
        final birthdate = DateTime.now().subtract(const Duration(days: 365 * 3 + 60));
        final age = AppDateUtils.petAge(birthdate);
        expect(age, contains('yr'));
      });

      test('returns months for young pets', () {
        final birthdate = DateTime.now().subtract(const Duration(days: 90));
        final age = AppDateUtils.petAge(birthdate);
        expect(age, contains('month'));
      });

      test('returns days for very young pets', () {
        final birthdate = DateTime.now().subtract(const Duration(days: 10));
        final age = AppDateUtils.petAge(birthdate);
        expect(age, contains('day'));
      });
    });
  });
}
