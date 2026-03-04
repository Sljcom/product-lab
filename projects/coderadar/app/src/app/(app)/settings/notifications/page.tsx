"use client";

import { useState } from "react";
import { ArrowLeft, Bell, Mail } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function NotificationsPage() {
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [scoreDropAlert, setScoreDropAlert] = useState(true);
  const [criticalAlert, setCriticalAlert] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-text-primary"
        >
          <ArrowLeft size={14} />
          Settings
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-text-primary">
          Notification Preferences
        </h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-text-muted" />
            <h2 className="text-sm font-semibold text-text-primary">
              Email Notifications
            </h2>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <ToggleRow
            label="Weekly Score Reports"
            description="Receive a weekly email summary with score changes and top issues"
            checked={weeklyReports}
            onChange={setWeeklyReports}
          />
          <ToggleRow
            label="Score Drop Alerts"
            description="Get notified when your score drops by 10+ points"
            checked={scoreDropAlert}
            onChange={setScoreDropAlert}
          />
          <ToggleRow
            label="Critical Issue Alerts"
            description="Immediate notification when critical security issues are found"
            checked={criticalAlert}
            onChange={setCriticalAlert}
          />
        </CardContent>
      </Card>

      <Button size="sm">Save Preferences</Button>
    </div>
  );
}

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-muted">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-radar-600" : "bg-surface-elevated"
        }`}
        role="switch"
        aria-checked={checked}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
