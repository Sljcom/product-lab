"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/use-auth";
import { useAppStore } from "@/stores/app-store";
import type { UserProfile } from "@/types/user";
import Link from "next/link";

interface SettingsClientProps {
  profile: UserProfile | null;
  email: string;
}

export function SettingsClient({ profile, email }: SettingsClientProps) {
  const { signOut } = useAuth();
  const addToast = useAppStore((s) => s.addToast);
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleSignOut = async () => {
    setLoggingOut(true);
    await signOut();
    router.push("/");
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      {/* Account */}
      <Card>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Account</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">{profile?.display_name || "No name set"}</p>
            <p className="text-sm text-gray-500">{email}</p>
          </div>
          <Button variant="ghost" size="sm">Edit</Button>
        </div>
      </Card>

      {/* Subscription */}
      <Card>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Subscription</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">Free Plan</p>
            <p className="text-sm text-gray-500">Track up to 3 debts</p>
          </div>
          <Link href="/pricing">
            <Button variant="primary" size="sm">Upgrade to Pro</Button>
          </Link>
        </div>
      </Card>

      {/* Data */}
      <Card>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Your Data</h2>
        <div className="flex flex-col gap-3">
          <Link href="/settings/data">
            <Button variant="secondary" size="sm" className="w-full">
              Export or Delete Data
            </Button>
          </Link>
        </div>
      </Card>

      {/* Cookie Preferences */}
      <Card>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">Privacy</h2>
        <div className="flex flex-col gap-2">
          <Link href="/privacy" className="text-sm text-emerald-600 hover:underline">
            Privacy Policy
          </Link>
          <button
            className="text-left text-sm text-emerald-600 hover:underline"
            onClick={() => {
              localStorage.removeItem("debtfree-cookie-consent");
              addToast({ message: "Cookie preferences cleared. Refresh to see the banner.", type: "info" });
            }}
          >
            Reset Cookie Preferences
          </button>
        </div>
      </Card>

      {/* Sign Out */}
      <Button variant="secondary" loading={loggingOut} onClick={handleSignOut}>
        Sign Out
      </Button>
    </div>
  );
}
