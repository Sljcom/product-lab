import { useEffect, useMemo } from "react";
import { useGameHistory } from "@/hooks/useGameHistory";
import { useAuthStore } from "@/features/auth/AuthContext";
import PageContainer from "@/components/layout/PageContainer";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import PlayerStatsCard from "./PlayerStatsCard";

function StatsPage() {
  const { user } = useAuthStore();
  const { games, isLoading, fetchGames } = useGameHistory();

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const stats = useMemo(() => {
    if (games.length === 0) return null;

    const displayName =
      user?.user_metadata?.display_name as string | undefined ?? "You";
    const totalGames = games.length;
    const wins = games.filter((g) => g.winner_name === displayName).length;
    const winRate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

    const gameNames = games.map((g) => g.name);
    const nameCounts = gameNames.reduce<Record<string, number>>((acc, name) => {
      acc[name] = (acc[name] ?? 0) + 1;
      return acc;
    }, {});
    const favoriteGame = Object.entries(nameCounts).sort(
      ([, a], [, b]) => b - a
    )[0]?.[0] ?? "N/A";

    return { totalGames, wins, winRate, favoriteGame };
  }, [games, user]);

  if (isLoading) {
    return (
      <PageContainer narrow className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  return (
    <PageContainer narrow>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Your Stats</h1>

      {!stats ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 py-12 text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-slate-500">
            Play some games to see your stats here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <PlayerStatsCard
            label="Games Played"
            value={stats.totalGames}
            icon="🎲"
          />
          <PlayerStatsCard label="Wins" value={stats.wins} icon="🏆" />
          <PlayerStatsCard
            label="Win Rate"
            value={`${stats.winRate}%`}
            icon="📈"
          />
          <PlayerStatsCard
            label="Favorite Game"
            value={stats.favoriteGame}
            icon="❤️"
          />
        </div>
      )}
    </PageContainer>
  );
}

export default StatsPage;
