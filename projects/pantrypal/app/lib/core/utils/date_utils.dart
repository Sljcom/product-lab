import 'package:pantrypal/core/constants/app_constants.dart';

enum ExpiryStatus { fresh, warning, urgent, expired, noDate }

class ExpiryDateUtils {
  static ExpiryStatus getStatus(DateTime? expiryDate) {
    if (expiryDate == null) return ExpiryStatus.noDate;

    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final expiry = DateTime(expiryDate.year, expiryDate.month, expiryDate.day);
    final daysLeft = expiry.difference(today).inDays;

    if (daysLeft < 0) return ExpiryStatus.expired;
    if (daysLeft <= AppConstants.expiryUrgentDays) return ExpiryStatus.urgent;
    if (daysLeft <= AppConstants.expiryWarningDays) return ExpiryStatus.warning;
    return ExpiryStatus.fresh;
  }

  static int? daysUntilExpiry(DateTime? expiryDate) {
    if (expiryDate == null) return null;

    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final expiry = DateTime(expiryDate.year, expiryDate.month, expiryDate.day);
    return expiry.difference(today).inDays;
  }

  static String expiryLabel(DateTime? expiryDate) {
    final days = daysUntilExpiry(expiryDate);
    if (days == null) return 'No expiry set';
    if (days < 0) return 'Expired ${-days} day${-days == 1 ? '' : 's'} ago';
    if (days == 0) return 'Expires today';
    if (days == 1) return 'Expires tomorrow';
    return 'Expires in $days days';
  }
}
