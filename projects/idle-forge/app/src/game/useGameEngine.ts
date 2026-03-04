import { useState, useEffect, useCallback } from "react";
import type { GameState, GameEvent } from "@/engine/types";
import { useGameContext } from "./GameContext";

const POLL_RATE_MS = 250; // Sync React state from engine 4x/sec

export function useGameEngine() {
  const engine = useGameContext();
  const [state, setState] = useState<GameState>(() => engine.getState());
  const [events, setEvents] = useState<GameEvent[]>([]);

  useEffect(() => {
    // Poll engine state at a lower rate than the engine tick
    const interval = setInterval(() => {
      setState({ ...engine.getState() });
    }, POLL_RATE_MS);

    // Listen for game events
    const removeListener = engine.addEventListener((event) => {
      setEvents((prev) => [...prev.slice(-19), event]); // Keep last 20 events
    });

    return () => {
      clearInterval(interval);
      removeListener();
    };
  }, [engine]);

  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  return {
    state,
    events,
    clearEvents,
    engine,
  };
}
