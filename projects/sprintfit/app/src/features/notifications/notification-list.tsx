"use client";

import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/features/auth/use-auth";
import { formatRelativeTime } from "@/lib/utils";
import type { Notification } from "@/types/notification";
import { useCallback, useEffect, useRef, useState } from "react";
import { Trophy, TrendingUp, Award, Bell } from "lucide-react";

interface NotificationListProps {
  onClose?: () => void;
  onRead?: () => void;
}

const ICONS: Record<string, typeof Bell> = {
  challenge_invite: Trophy,
  rank_change: TrendingUp,
  badge_earned: Award,
  challenge_complete: Trophy,
  daily_reminder: Bell,
  friend_checkin: Bell,
};

export function NotificationList({ onClose, onRead }: NotificationListProps = {}) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);
    setNotifications((data as Notification[]) ?? []);
    setLoading(false);
  }, [user, supabase]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  useEffect(() => {
    if (!onClose) return;
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose?.();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const markAllRead = async () => {
    if (!user) return;
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    onRead?.();
  };

  const isDropdown = Boolean(onClose);

  return (
    <div
      ref={ref}
      className={
        isDropdown
          ? "absolute right-0 top-12 z-50 w-80 rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900"
          : "w-full"
      }
    >
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Notifications
        </h3>
        <button
          onClick={markAllRead}
          className="text-xs text-emerald-600 hover:text-emerald-700"
        >
          Mark all read
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {loading ? (
          <p className="py-8 text-center text-sm text-gray-500">Loading...</p>
        ) : notifications.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            No notifications yet
          </p>
        ) : (
          notifications.map((n) => {
            const Icon = ICONS[n.type] ?? Bell;
            return (
              <div
                key={n.id}
                className={`flex gap-3 px-4 py-3 ${
                  n.is_read
                    ? "bg-white dark:bg-gray-900"
                    : "bg-emerald-50 dark:bg-emerald-950/20"
                }`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {n.title}
                  </p>
                  {n.body && (
                    <p className="text-xs text-gray-500">{n.body}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-400">
                    {formatRelativeTime(n.created_at)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
