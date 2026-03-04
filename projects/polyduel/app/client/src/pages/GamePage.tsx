import { useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGameState } from "@/features/game/useGameState";
import { GameCanvas } from "@/features/game/GameCanvas";
import { GameHUD } from "@/features/game/GameHUD";
import { GameControls } from "@/features/game/GameControls";
import { Button } from "@/components/ui/Button";
import { hashSeed } from "@polyduel/shared";

export function GamePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const phase = useGameState((s) => s.phase);
  const score = useGameState((s) => s.board.score);
  const level = useGameState((s) => s.board.level);
  const linesCleared = useGameState((s) => s.board.linesCleared);
  const initGame = useGameState((s) => s.initGame);
  const reset = useGameState((s) => s.reset);

  const startGame = useCallback(() => {
    const mode = searchParams.get("mode") ?? "solo";
    // Generate a seed based on the current time (solo mode)
    // In multiplayer, the server would provide the seed
    const seed = mode === "daily"
      ? hashSeed(`polyduel-daily-${new Date().toISOString().split("T")[0]}`)
      : Date.now();
    initGame(seed);
  }, [searchParams, initGame]);

  useEffect(() => {
    startGame();
    // Add game-active class to prevent pull-to-refresh
    document.body.classList.add("game-active");
    return () => {
      reset();
      document.body.classList.remove("game-active");
    };
  }, [startGame, reset]);

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-2 py-2">
      {/* Game Over Overlay */}
      {phase === "ended" && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="bg-bg-card border border-border rounded-xl p-6 max-w-sm w-full mx-4 text-center space-y-4">
            <h2 className="text-2xl font-bold text-accent">Game Over</h2>
            <div className="space-y-2">
              <div className="text-3xl font-mono font-bold">{score.toLocaleString()}</div>
              <div className="text-sm text-text-secondary">
                Level {level} &middot; {linesCleared} lines
              </div>
            </div>
            <div className="flex gap-2 justify-center pt-2">
              <Button onClick={startGame}>Play Again</Button>
              <Button variant="secondary" onClick={() => navigate("/menu")}>
                Menu
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Game Layout */}
      <div className="flex gap-3 items-start">
        <GameCanvas />
        <GameHUD />
      </div>

      {/* Mobile Controls (hidden on desktop) */}
      <GameControls />
    </div>
  );
}
