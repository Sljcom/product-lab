import 'package:intl/intl.dart';

class AppDateUtils {
  AppDateUtils._();

  static final DateFormat _fullDate = DateFormat('MMM d, yyyy');
  static final DateFormat _shortDate = DateFormat('MMM d');
  static final DateFormat _time = DateFormat('h:mm a');
  static final DateFormat _monthYear = DateFormat('MMM yyyy');

  static String formatFull(DateTime date) => _fullDate.format(date);

  static String formatShort(DateTime date) => _shortDate.format(date);

  static String formatTime(DateTime date) => _time.format(date);

  static String formatMonthYear(DateTime date) => _monthYear.format(date);

  static String timeAgo(DateTime date) {
    final now = DateTime.now();
    final diff = now.difference(date);

    if (diff.inDays > 365) {
      final years = (diff.inDays / 365).floor();
      return '$years ${years == 1 ? 'year' : 'years'} ago';
    } else if (diff.inDays > 30) {
      final months = (diff.inDays / 30).floor();
      return '$months ${months == 1 ? 'month' : 'months'} ago';
    } else if (diff.inDays > 0) {
      return '${diff.inDays} ${diff.inDays == 1 ? 'day' : 'days'} ago';
    } else if (diff.inHours > 0) {
      return '${diff.inHours} ${diff.inHours == 1 ? 'hour' : 'hours'} ago';
    } else if (diff.inMinutes > 0) {
      return '${diff.inMinutes} ${diff.inMinutes == 1 ? 'minute' : 'minutes'} ago';
    } else {
      return 'Just now';
    }
  }

  static String dueIn(DateTime dueDate) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final due = DateTime(dueDate.year, dueDate.month, dueDate.day);
    final diff = due.difference(today).inDays;

    if (diff < 0) {
      final overdue = diff.abs();
      return 'Overdue by $overdue ${overdue == 1 ? 'day' : 'days'}';
    } else if (diff == 0) {
      return 'Due today';
    } else if (diff == 1) {
      return 'Due tomorrow';
    } else if (diff <= 7) {
      return 'Due in $diff days';
    } else if (diff <= 30) {
      final weeks = (diff / 7).floor();
      return 'Due in $weeks ${weeks == 1 ? 'week' : 'weeks'}';
    } else {
      return 'Due ${formatShort(dueDate)}';
    }
  }

  static bool isOverdue(DateTime dueDate) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final due = DateTime(dueDate.year, dueDate.month, dueDate.day);
    return due.isBefore(today);
  }

  static bool isDueToday(DateTime dueDate) {
    final now = DateTime.now();
    return dueDate.year == now.year &&
        dueDate.month == now.month &&
        dueDate.day == now.day;
  }

  static bool isDueSoon(DateTime dueDate, {int withinDays = 7}) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final due = DateTime(dueDate.year, dueDate.month, dueDate.day);
    final diff = due.difference(today).inDays;
    return diff >= 0 && diff <= withinDays;
  }

  static String petAge(DateTime birthdate) {
    final now = DateTime.now();
    final years = now.year - birthdate.year;
    final months = now.month - birthdate.month;
    final adjustedYears = months < 0 ? years - 1 : years;
    final adjustedMonths = months < 0 ? months + 12 : months;

    if (adjustedYears > 0) {
      if (adjustedMonths > 0) {
        return '$adjustedYears ${adjustedYears == 1 ? 'yr' : 'yrs'}, '
            '$adjustedMonths ${adjustedMonths == 1 ? 'mo' : 'mos'}';
      }
      return '$adjustedYears ${adjustedYears == 1 ? 'year' : 'years'} old';
    } else if (adjustedMonths > 0) {
      return '$adjustedMonths ${adjustedMonths == 1 ? 'month' : 'months'} old';
    } else {
      final days = now.difference(birthdate).inDays;
      return '$days ${days == 1 ? 'day' : 'days'} old';
    }
  }

  static DateTime timeOfDay(int hour, {int minute = 0}) {
    final now = DateTime.now();
    return DateTime(now.year, now.month, now.day, hour, minute);
  }
}
