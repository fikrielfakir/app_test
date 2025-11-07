export interface NotificationPreferences {
  email_notifications: boolean;
  push_notifications: boolean;
  booking_reminders: boolean;
  promotional_notifications: boolean;
  review_notifications: boolean;
}

export interface PushNotificationData {
  title: string;
  body: string;
  data?: Record<string, any>;
}
