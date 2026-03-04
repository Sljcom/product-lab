export type NotificationType =
  | "challenge_invite"
  | "rank_change"
  | "badge_earned"
  | "challenge_complete"
  | "daily_reminder"
  | "friend_checkin";

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  data: Record<string, unknown> | null;
  is_read: boolean;
  created_at: string;
}
