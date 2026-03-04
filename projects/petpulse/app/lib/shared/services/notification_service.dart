import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/utils/notification_utils.dart';

final notificationServiceProvider = Provider<NotificationService>((ref) {
  return NotificationService();
});

class NotificationService {
  final FlutterLocalNotificationsPlugin _plugin =
      FlutterLocalNotificationsPlugin();

  bool _isInitialized = false;

  Future<void> initialize() async {
    if (_isInitialized) return;

    const androidSettings =
        AndroidInitializationSettings('@mipmap/ic_launcher');
    const iosSettings = DarwinInitializationSettings(
      requestAlertPermission: true,
      requestBadgePermission: true,
      requestSoundPermission: true,
    );
    const settings = InitializationSettings(
      android: androidSettings,
      iOS: iosSettings,
    );

    await _plugin.initialize(
      settings,
      onDidReceiveNotificationResponse: _onNotificationTapped,
    );
    _isInitialized = true;
  }

  void _onNotificationTapped(NotificationResponse response) {
    // Navigation handled via payload parsing in app.dart
  }

  Future<void> requestPermissions() async {
    await _plugin
        .resolvePlatformSpecificImplementation<
            AndroidFlutterLocalNotificationsPlugin>()
        ?.requestNotificationsPermission();
    await _plugin
        .resolvePlatformSpecificImplementation<
            IOSFlutterLocalNotificationsPlugin>()
        ?.requestPermissions(alert: true, badge: true, sound: true);
  }

  Future<void> scheduleMedicationReminder({
    required int petId,
    required String petName,
    required String medicationName,
    required String dosage,
    required int hour,
    required int minute,
    required int index,
  }) async {
    final notificationId =
        NotificationUtils.generateNotificationId(petId, 'med', index);
    final details =
        NotificationUtils.medicationNotification(petName: petName);

    await _plugin.periodicallyShow(
      notificationId,
      'Time for $petName\'s medication',
      '$medicationName — $dosage',
      RepeatInterval.daily,
      details,
      payload: 'medication:$petId',
    );
  }

  Future<void> scheduleFeedingReminder({
    required int petId,
    required String petName,
    required int hour,
    required int index,
  }) async {
    final notificationId =
        NotificationUtils.generateNotificationId(petId, 'feed', index);
    final details = NotificationUtils.feedingNotification();

    await _plugin.periodicallyShow(
      notificationId,
      'Time to feed $petName',
      'Tap to mark as fed',
      RepeatInterval.daily,
      details,
      payload: 'feeding:$petId',
    );
  }

  Future<void> scheduleVetReminder({
    required int petId,
    required String petName,
    required String clinicName,
    required DateTime appointmentDate,
    required int index,
  }) async {
    final notificationId =
        NotificationUtils.generateNotificationId(petId, 'vet', index);
    final details = NotificationUtils.vetNotification();

    // Schedule for the day before
    final reminderDate = appointmentDate.subtract(const Duration(days: 1));
    if (reminderDate.isBefore(DateTime.now())) return;

    await _plugin.schedule(
      notificationId,
      'Vet appointment tomorrow for $petName',
      '$clinicName',
      reminderDate,
      details,
      payload: 'vet:$petId',
    );
  }

  Future<void> cancelPetNotifications(int petId) async {
    // Cancel all notification types for this pet (up to 10 per type)
    for (int i = 0; i < 10; i++) {
      final medId =
          NotificationUtils.generateNotificationId(petId, 'med', i);
      final feedId =
          NotificationUtils.generateNotificationId(petId, 'feed', i);
      final vetId =
          NotificationUtils.generateNotificationId(petId, 'vet', i);
      await _plugin.cancel(medId);
      await _plugin.cancel(feedId);
      await _plugin.cancel(vetId);
    }
  }

  Future<void> cancelAll() async {
    await _plugin.cancelAll();
  }
}
