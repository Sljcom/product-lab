import { Link } from "react-router-dom";
import { Gamepad2, CalendarDays, GalleryHorizontalEnd, TrendingUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { RankBadge } from "@/components/icons/RankBadge";
import { Avatar } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/layout/PageTransition";
import { getXPProgressInLevel } from "@/lib/xp";
import { RANK_DISPLAY } from "@/lib/rank";

export function HomePage() {
  const { profile } = useAuth();

  const xpProgress = profile ? getXPProgressInLevel(profile.xp) : null;
  const rankDisplay = profile ? RANK_DISPLAY[profile.rank_tier] : null;

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Profile summary */}
        {profile && (
          <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Avatar displayName={profile.display_name} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-semibold text-white font-sans truncate">
                  {profile.display_name}
                </p>
                <RankBadge tier={profile.rank_tier} size="sm" showLabel />
              </div>
              <p className="text-ash text-sm font-sans mt-0.5">
                Level {profile.level} &bull; {profile.wins}W / {profile.losses}L
              </p>
              {xpProgress && (
                <div className="mt-2">
                  <ProgressBar
                    value={xpProgress.percentage}
                    label={`${xpProgress.current} / ${xpProgress.needed} XP`}
                    variant="cyan"
                  />
                </div>
              )}
            </div>
            {rankDisplay && (
              <div className="text-right hidden sm:block">
                <p className="text-xs text-fog font-sans">Rank Points</p>
                <p
                  className="font-pixel text-lg"
                  style={{ color: rankDisplay.color }}
                >
                  {profile.rank_points}
                </p>
              </div>
            )}
          </Card>
        )}

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/play" className="group">
            <Card
              className="h-full flex flex-col gap-3 hover:border-cyan/40 transition-colors cursor-pointer"
              glow="cyan"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan/10 rounded-lg">
                  <Gamepad2 className="text-cyan" size={22} />
                </div>
                <div>
                  <p className="font-semibold text-white font-sans">Quick Match</p>
                  <p className="text-ash text-sm font-sans">Find an opponent now</p>
                </div>
              </div>
              <Button variant="primary" size="sm" className="self-start">
                Play Now
              </Button>
            </Card>
          </Link>

          <Link to="/challenge" className="group">
            <Card className="h-full flex flex-col gap-3 hover:border-magenta/40 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-magenta/10 rounded-lg">
                  <CalendarDays className="text-magenta" size={22} />
                </div>
                <div>
                  <p className="font-semibold text-white font-sans">Daily Challenge</p>
                  <p className="text-ash text-sm font-sans">+25 XP &bull; Streak bonus</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="self-start border-magenta/40 text-magenta hover:bg-magenta/10">
                View Challenge
              </Button>
            </Card>
          </Link>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/gallery">
            <Card className="flex items-center gap-3 hover:border-ash/30 transition-colors cursor-pointer">
              <GalleryHorizontalEnd className="text-ash" size={20} />
              <div>
                <p className="font-semibold text-white text-sm font-sans">Community Gallery</p>
                <p className="text-fog text-xs font-sans">Browse and vote on pixel art</p>
              </div>
            </Card>
          </Link>
          <Link to="/profile">
            <Card className="flex items-center gap-3 hover:border-ash/30 transition-colors cursor-pointer">
              <TrendingUp className="text-ash" size={20} />
              <div>
                <p className="font-semibold text-white text-sm font-sans">My Profile</p>
                <p className="text-fog text-xs font-sans">Stats, art history, achievements</p>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
