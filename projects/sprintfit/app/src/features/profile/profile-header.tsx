"use client";

import { Avatar } from "@/components/ui/avatar";
import { XpDisplay } from "@/features/xp/xp-display";
import type { UserProfile } from "@/types/user";
import { Flame } from "lucide-react";

interface ProfileHeaderProps {
  profile: UserProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <Avatar src={profile.avatar_url} name={profile.display_name} size="xl" />
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          {profile.display_name}
        </h1>
        {profile.bio && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{profile.bio}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <XpDisplay xp={profile.xp} level={profile.level} compact />
        {profile.streak_days > 0 && (
          <div className="flex items-center gap-1 text-sm">
            <Flame className="h-4 w-4 text-orange-500" />
            <span className="font-medium">{profile.streak_days} day streak</span>
          </div>
        )}
      </div>
      <div className="w-full max-w-xs">
        <XpDisplay xp={profile.xp} level={profile.level} />
      </div>
    </div>
  );
}
