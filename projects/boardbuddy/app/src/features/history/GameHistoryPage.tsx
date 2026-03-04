import { useEffect } from "react";
import { useGameHistory } from "@/hooks/useGameHistory";
import PageContainer from "@/components/layout/PageContainer";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import GameHistoryList from "./GameHistoryList";

function GameHistoryPage() {
  const { games, isLoading, fetchGames } = useGameHistory();

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  return (
    <PageContainer narrow>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">My Games</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <GameHistoryList games={games} />
      )}
    </PageContainer>
  );
}

export default GameHistoryPage;
