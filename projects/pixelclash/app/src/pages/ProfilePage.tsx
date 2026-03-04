import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/icons/RankBadge";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import { EmptyHistory } from "@/components/icons/illustrations/EmptyHistory";
import { useAuth } from "@/hooks/useAuth";
import { getXPProgressInLevel } from "@/lib/xp";
import { RANK_DISPLAY } from "@/lib/rank";
import type { Profile } from "@/types/user";

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user, profile: ownProfile } = useAuth();

  const isOwnProfile = !username;
  const profileToShow = isOwnProfile ? ownProfile : null;

  const { data: fetchedProfile, isLoading } = useQuery<Profile | null>({
    queryKey: ["profile", username],
    queryFn: async () => {
      if (!username) return null;
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("display_name", username)
        .single();
      return data as Profile | null;
    },
    enabled: !!username,
  });

  const profile = profileToShow ?? fetchedProfile;
  const loading = isLoading && !!username;

  const xpProgress = profile ? getXPProgressInLevel(profile.xp) : null;
  const rankDisplay = profile ? RANK_DISPLAY[profile.rank_tier] : null;
  const winRate =
    profile && profile.wins + profile.losses > 0
      ? Math.round((profile.wins / (profile.wins + profile.losses)) * 100)
      : 0;

  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {loading ? (
            <Card>
              <div className="flex gap-4">
                <Skeleton width="56px" height="56px" rounded="full" />
                <div className="flex-1 space-y-2">
                  <SkeletonText />
                  <SkeletonText className="w-2/3" />
                </div>
              </div>
            </Card>
          ) : !profile ? (
            <Card>
              <p className="text-ash text-center py-8 font-sans">
                {isOwnProfile && !user
                  ? "Log in to see your profile."
                  : "Player not found."}
              </p>
            </Card>
          ) : (
            <>
              {/* Profile header */}
              <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Avatar displayName={profile.display_name} size="xl" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h1 className="font-semibold text-xl text-white font-sans">
                      {profile.display_name}
                    </h1>
                    <RankBadge tier={profile.rank_tier} size="md" showLabel />
                  </div>
                  <p className="text-ash text-sm font-sans">
                    Level {profile.level}
                  </p>
                  {xpProgress && (
                    <div className="mt-3 max-w-xs">
                      <ProgressBar
                        value={xpProgress.percentage}
                        label={`${xpProgress.current}/${xpProgress.needed} XP to Level ${profile.level + 1}`}
                        variant="cyan"
                        size="md"
                      />
                    </div>
                  )}
                </div>
                {rankDisplay && (
                  <div className="text-center hidden sm:block">
                    <p className="text-xs text-fog font-sans">Rank Points</p>
                    <p className="font-pixel text-2xl" style={{ color: rankDisplay.color }}>
                      {profile.rank_points}
                    </p>
                  </div>
                )}
              </Card>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Wins", value: profile.wins, color: "#39FF14" },
                  { label: "Losses", value: profile.losses, color: "#FF3B3B" },
                  { label: "Win Rate", value: `${winRate}%`, color: "#00E5FF" },
                ].map(({ label, value, color }) => (
                  <Card key={label} padding="sm" className="text-center">
                    <p className="font-pixel text-xl" style={{ color }}>
                      {value}
                    </p>
                    <p className="text-fog text-xs font-sans mt-1">{label}</p>
                  </Card>
                ))}
              </div>

              {/* Match history placeholder */}
              <div>
                <h2 className="font-pixel text-sm text-ash mb-4">MATCH HISTORY</h2>
                <Card>
                  <div className="flex flex-col items-center gap-3 py-6">
                    <EmptyHistory />
                    <p className="text-ash font-sans text-sm">
                      No matches played yet
                    </p>
                  </div>
                </Card>
              </div>
            </>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
