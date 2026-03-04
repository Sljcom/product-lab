import { useCallback } from "react";
import { useGameStore } from "@/stores/gameStore";
import { useMatchmaking } from "@/hooks/useMatchmaking";
import { MatchmakingOverlay } from "./MatchmakingOverlay";
import { PromptReveal } from "./PromptReveal";
import { DrawingPhase } from "./DrawingPhase";
import { VotingView } from "./VotingView";
import { ResultsView } from "./ResultsView";
import { XP_MATCH_PLAYED, XP_MATCH_WIN, RP_WIN, RP_LOSE } from "@/lib/constants";

export function MatchView() {
  const { phase, setPhase, setRewards, reset } = useGameStore();
  const { isSearching, startSearch, cancelSearch } = useMatchmaking();

  const handleTimeUp = useCallback(() => {
    // Simulate voting results (in production this would come from Supabase)
    const xp = XP_MATCH_PLAYED + (Math.random() > 0.5 ? XP_MATCH_WIN : 0);
    const rp = Math.random() > 0.5 ? RP_WIN : RP_LOSE;
    setRewards(xp, rp);
  }, [setRewards]);

  const handleVotingComplete = useCallback(() => {
    // Already transitions in VotingView
  }, []);

  const handlePlayAgain = useCallback(() => {
    reset();
    setPhase("matchmaking");
    void startSearch();
  }, [reset, setPhase, startSearch]);

  const handleStartPlay = useCallback(() => {
    void startSearch();
  }, [startSearch]);

  if (phase === "matchmaking" && !isSearching) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <div className="text-center">
          <p className="font-pixel text-2xl text-white mb-4">PIXELCLASH</p>
          <p className="text-ash font-sans text-sm max-w-xs">
            Draw fast. Vote hard. Pixel glory awaits.
          </p>
        </div>
        <button
          onClick={handleStartPlay}
          className="px-8 py-4 bg-cyan text-void font-pixel text-sm rounded-xl hover:bg-cyan-hover transition-colors active:scale-95"
        >
          FIND OPPONENT
        </button>
        <p className="text-fog text-xs font-sans">
          Guest players can play 3 free matches
        </p>
      </div>
    );
  }

  if (phase === "matchmaking" && isSearching) {
    return <MatchmakingOverlay onCancel={cancelSearch} />;
  }

  if (phase === "prompt-reveal") {
    return (
      <PromptReveal
        prompt={useGameStore.getState().prompt ?? "???"}
        onRevealComplete={() => setPhase("drawing")}
      />
    );
  }

  if (phase === "drawing") {
    return <DrawingPhase onTimeUp={handleTimeUp} />;
  }

  if (phase === "voting") {
    return <VotingView onVotingComplete={handleVotingComplete} />;
  }

  if (phase === "results") {
    return (
      <ResultsView onPlayAgain={handlePlayAgain} />
    );
  }

  return null;
}
