"use client";

import { Card, CardHeader } from "@/components/ui/card";
import { EditProfileForm } from "@/features/profile/edit-profile-form";
import { DataExport } from "@/features/profile/data-export";
import { DeleteAccount } from "@/features/profile/delete-account";
import { NotificationList } from "@/features/notifications/notification-list";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>
      </div>

      <Card>
        <CardHeader title="Edit Profile" />
        <EditProfileForm />
      </Card>

      <Card>
        <CardHeader title="Notifications" />
        <NotificationList />
      </Card>

      <Card>
        <CardHeader title="Privacy & Data" />
        <div className="space-y-4">
          <DataExport />
          <DeleteAccount />
        </div>
      </Card>
    </div>
  );
}
