import { useCallback } from "react";
import { GameProvider } from "@/game/GameContext";
import { PlayContent } from "./PlayContent";

export function Play() {
  return (
    <GameProvider>
      <PlayContent />
    </GameProvider>
  );
}
