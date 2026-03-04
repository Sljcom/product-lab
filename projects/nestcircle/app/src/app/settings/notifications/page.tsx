"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { updateNotificationPreferences } from "@/app/actions/account";
import Card from "@/components/ui/Card";
import { Bell } from "lucide-react";

interface CirclePrefs {
  circleId: string;
  circleName: string;
  emailPosts: boolean;
  emailEvents: boolean;
  emailReminders: boolean;
}

export default function NotificationSettingsPage() {
  const [circles, setCircles] = useState<CirclePrefs[]>([]);
  const [saving, setSaving] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: memberships } = await supabase
        .from("members")
        .select("circle_id, circles(name)")
        .eq("user_id", user.id);

      const { data: prefs } = await supabase
        .from("notification_preferences")
        .select("*")
        .eq("user_id", user.id);

      const circlePrefs: CirclePrefs[] = (memberships ?? []).map((m) => {
        const circle = (m.circles as unknown as { name: string }[] | null)?.[0] ?? null;
        const pref = prefs?.find((p) => p.circle_id === m.circle_id);
        return {
          circleId: m.circle_id,
          circleName: circle?.name ?? "Unknown",
          emailPosts: pref?.email_posts ?? true,
          emailEvents: pref?.email_events ?? true,
          emailReminders: pref?.email_reminders ?? true,
        };
      });

      setCircles(circlePrefs);
    }
    load();
  }, [supabase]);

  async function handleToggle(circleId: string, field: keyof Pick<CirclePrefs, "emailPosts" | "emailEvents" | "emailReminders">) {
    setSaving(circleId);
    const circle = circles.find((c) => c.circleId === circleId);
    if (!circle) return;

    const updated = { ...circle, [field]: !circle[field] };
    setCircles(circles.map((c) => c.circleId === circleId ? updated : c));

    await updateNotificationPreferences(circleId, {
      email_posts: updated.emailPosts,
      email_events: updated.emailEvents,
      email_reminders: updated.emailReminders,
    });
    setSaving(null);
  }

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Notification Preferences</h2>
      <p className="mb-6 text-sm text-gray-500">Control which email notifications you receive for each circle.</p>

      {circles.length === 0 ? (
        <div className="py-8 text-center">
          <Bell className="mx-auto mb-2 h-8 w-8 text-gray-300" />
          <p className="text-sm text-gray-500">Join a circle to manage notifications.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {circles.map((circle) => (
            <div key={circle.circleId} className="border-b border-gray-100 pb-4 last:border-0">
              <h3 className="mb-3 font-medium text-gray-900">{circle.circleName}</h3>
              <div className="space-y-2">
                <Toggle label="New posts" checked={circle.emailPosts} onChange={() => handleToggle(circle.circleId, "emailPosts")} />
                <Toggle label="New events" checked={circle.emailEvents} onChange={() => handleToggle(circle.circleId, "emailEvents")} />
                <Toggle label="Event reminders" checked={circle.emailReminders} onChange={() => handleToggle(circle.circleId, "emailReminders")} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-sm text-gray-700">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? "bg-amber-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </label>
  );
}
