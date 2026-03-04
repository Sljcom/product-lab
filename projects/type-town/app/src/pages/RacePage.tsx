import { useState, useCallback } from "react";
import RaceLobby, { type RaceConfig } from "@/features/race/RaceLobby";
import RaceTrack from "@/features/race/RaceTrack";
import { getRandomPassage } from "@/lib/texts";
import type { TextPassage } from "@/types/text";

function RacePage() {
  const [passage, setPassage] = useState<TextPassage | null>(null);
  const [playerName, setPlayerName] = useState("");

  const handleStartRace = useCallback((config: RaceConfig) => {
    setPlayerName(config.playerName);
    const p = getRandomPassage(
      config.category === "any" ? undefined : config.category,
      config.difficulty === "any" ? undefined : config.difficulty,
    );
    setPassage(p);
  }, []);

  const handleNewRace = useCallback(() => {
    setPassage(null);
  }, []);

  if (passage) {
    return (
      <div className="px-4 py-8">
        <RaceTrack
          passage={passage}
          playerName={playerName}
          onNewRace={handleNewRace}
        />
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <RaceLobby onStartRace={handleStartRace} />
    </div>
  );
}

export default RacePage;
