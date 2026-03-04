import { createContext, useContext, useRef, useEffect, type ReactNode } from "react";
import { GameEngine } from "@/engine/GameEngine";

const GameContext = createContext<GameEngine | null>(null);

interface GameProviderProps {
  children: ReactNode;
}

export function GameProvider({ children }: GameProviderProps) {
  const engineRef = useRef<GameEngine | null>(null);

  if (!engineRef.current) {
    engineRef.current = new GameEngine();
    engineRef.current.init();
  }

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.start();
    return () => {
      engine.stop();
    };
  }, []);

  return (
    <GameContext.Provider value={engineRef.current}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext(): GameEngine {
  const engine = useContext(GameContext);
  if (!engine) {
    throw new Error("useGameContext must be used within a GameProvider");
  }
  return engine;
}
