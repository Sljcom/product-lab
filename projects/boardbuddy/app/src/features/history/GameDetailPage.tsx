import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import type { GameResult, FinalScoreEntry } from "@/types/game";
import PageContainer from "@/components/layout/PageContainer";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import PlayerAvatar from "@/components/PlayerAvatar";
import Button from "@/components/ui/Button";
import { ordinalSuffix } from "@/lib/utils";

function GameDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [game, setGame] = useState<GameResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const { data } = await supabase
        .from("games")
        .select()
        .eq("id", id)
        .single();

      if (data) {
        const result = data as unknown as GameResult;
        result.final_scores =
          typeof result.final_scores === "string"
            ? (JSON.parse(result.final_scores) as FinalScoreEntry[])
            : result.final_scores;
        setGame(result);
      }
      setIsLoading(false);
    }
    load();
  }, [id]);

  if (isLoading) {
    return (
      <PageContainer narrow className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  if (!game) {
    return (
      <PageContainer narrow>
        <p className="text-slate-500">Game not found.</p>
        <Button variant="secondary" onClick={() => navigate("/games")}>
          Back to Games
        </Button>
      </PageContainer>
    );
  }

  const scores = game.final_scores;

  return (
    <PageContainer narrow>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/games")}
      >
        &larr; Back
      </Button>

      <div className="mt-4 mb-6 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{game.name}</h1>
        <p className="text-sm text-slate-500">
          {new Date(game.played_at).toLocaleDateString()} &middot;{" "}
          {game.player_count} players &middot; {game.room_code}
        </p>
        <p className="mt-2 text-lg font-semibold text-amber-600">
          🏆 {game.winner_name}
        </p>
      </div>

      <div className="space-y-3">
        {scores.map((entry, i) => (
          <div
            key={entry.player_name}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"
          >
            <span className="w-8 text-lg font-bold text-slate-400">
              {ordinalSuffix(i + 1)}
            </span>
            <PlayerAvatar name={entry.player_name} color={entry.color} />
            <span className="flex-1 font-semibold text-slate-900">
              {entry.player_name}
            </span>
            <span className="text-xl font-black text-slate-900">
              {entry.total}
            </span>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}

export default GameDetailPage;
