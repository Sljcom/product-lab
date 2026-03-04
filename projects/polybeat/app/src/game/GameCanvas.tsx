import { useRef, useEffect, useCallback, useState } from "react";
import { GameEngine } from "./engine/GameEngine.ts";
import type { Difficulty, GameScore, HitGrade } from "@/types/game.ts";

interface GameCanvasProps {
  seed: number;
  difficulty: Difficulty;
  onGameEnd: (score: GameScore) => void;
}

export function GameCanvas({ seed, difficulty, onGameEnd }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const [lastHit, setLastHit] = useState<{ grade: HitGrade; key: number } | null>(null);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || engineRef.current) return;

    const engine = new GameEngine(canvas, {
      onCountdownTick: (count) => setCountdown(count),
      onGameStart: () => {
        setCountdown(null);
        setStarted(true);
      },
      onGameEnd,
      onHit: (grade, _combo) => {
        setLastHit({ grade, key: Date.now() });
      },
    });

    engineRef.current = engine;
    void engine.startGame(seed, difficulty);
  }, [seed, difficulty, onGameEnd]);

  useEffect(() => {
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      {!started && !countdown && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-void/90">
          <div className="text-center">
            <p className="font-mono text-sm text-text-secondary">Seed #{seed}</p>
            <p className="mt-1 capitalize font-heading text-lg text-text-primary">{difficulty}</p>
          </div>
          <p className="text-sm text-text-muted">
            {difficulty === "easy" ? "Keys: D, F" : "Keys: D, F, J, K"}
          </p>
          <button
            onClick={startGame}
            className="rounded-xl bg-cyan-beat px-8 py-3 font-heading text-lg font-bold text-void transition-transform hover:scale-105 active:scale-95"
          >
            Start
          </button>
          <p className="text-xs text-text-muted">
            Tap on mobile, or use keyboard
          </p>
        </div>
      )}

      {countdown !== null && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-void/80">
          <span className="font-display text-7xl font-black text-cyan-beat animate-pulse">
            {countdown}
          </span>
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="h-full w-full touch-none"
        style={{ display: "block" }}
      />

      {lastHit && (
        <div key={lastHit.key} className="pointer-events-none absolute bottom-4 left-4">
          <span className={`font-heading text-sm font-bold ${
            lastHit.grade === "perfect" ? "text-lime-drop" :
            lastHit.grade === "great" ? "text-cyan-beat" :
            lastHit.grade === "good" ? "text-solar-flare" :
            "text-miss-red"
          }`}>
            {lastHit.grade.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}
