import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import '../constants/app_constants.dart';

class NotificationUtils {
  NotificationUtils._();

  static NotificationDetails medicationNotification({
    required String petName,
  }) {
    return NotificationDetails(
      android: AndroidNotificationDetails(
        AppConstants.medicationChannelId,
        'Medication Reminders',
        channelDescription: 'Reminders for pet medications',
        importance: Importance.high,
        priority: Priority.high,
        category: AndroidNotificationCategory.reminder,
      ),
      iOS: const DarwinNotificationDetails(
        presentAlert: true,
        presentBadge: true,
        presentSound: true,
      ),
    );
  }

  static NotificationDetails feedingNotification() {
    return NotificationDetails(
      android: AndroidNotificationDetails(
        AppConstants.feedingChannelId,
        'Feeding Reminders',
        channelDescription: 'Reminders for pet feeding times',
        importance: Importance.high,
        priority: Priority.high,
        category: AndroidNotificationCategory.reminder,
      ),
      iOS: const DarwinNotificationDetails(
        presentAlert: true,
        presentBadge: true,
        presentSound: true,
      ),
    );
  }

  static NotificationDetails vetNotification() {
    return NotificationDetails(
      android: AndroidNotificationDetails(
        AppConstants.vetChannelId,
        'Vet Appointment Reminders',
        channelDescription: 'Reminders for upcoming vet visits',
        importance: Importance.high,
        priority: Priority.high,
        category: AndroidNotificationCategory.reminder,
      ),
      iOS: const DarwinNotificationDetails(
        presentAlert: true,
        presentBadge: true,
        presentSound: true,
      ),
    );
  }

  static int generateNotificationId(int petId, String type, int index) {
    // Create deterministic notification IDs to allow cancellation
    return '${petId}_${type}_$index'.hashCode.abs() % 2147483647;
  }
}
