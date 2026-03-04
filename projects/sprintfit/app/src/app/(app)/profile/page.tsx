"use client";

import { ProfileHeader } from "@/features/profile/profile-header";
import { BadgeGrid } from "@/features/xp/badge-grid";
import { ChallengeHistory } from "@/features/profile/challenge-history";
import { useAuth } from "@/features/auth/use-auth";
import { useUserBadges } from "@/features/xp/use-xp";
import { Button } from "@/components/ui/button";
import { Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { profile, user, signOut } = useAuth();
  const { data: badges } = useUserBadges(user?.id ?? "");
  const router = useRouter();

  if (!profile || !user) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  async function handleSignOut() {
    await signOut();
    router.push("/");
  }

  return (
    <div className="space-y-8">
      <ProfileHeader profile={profile} />

      <BadgeGrid earnedBadges={badges ?? []} />

      <section>
        <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Challenge History
        </h2>
        <ChallengeHistory userId={user.id} />
      </section>

      <div className="space-y-2">
        <Link href="/profile/settings" className="block">
          <Button variant="secondary" className="w-full justify-start">
            <Settings className="mr-2 h-4 w-4" />
            Account Settings
          </Button>
        </Link>
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700"
          onClick={handleSignOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
