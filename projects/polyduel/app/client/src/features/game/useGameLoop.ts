import { useEffect, useRef } from "react";
import { useGameState } from "./useGameState";
import { renderBoard, getCanvasWidth, getCanvasHeight } from "./renderer";

export function useGameLoop(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const frameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const loop = (time: number) => {
      const state = useGameState.getState();
      const canvas = canvasRef.current;
      if (!canvas) {
        frameRef.current = requestAnimationFrame(loop);
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        frameRef.current = requestAnimationFrame(loop);
        return;
      }

      // Calculate delta time
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const deltaMs = time - lastTimeRef.current;
      lastTimeRef.current = time;

      // Cap delta to prevent huge jumps (e.g., tab was inactive)
      const cappedDelta = Math.min(deltaMs, 100);

      // Update game state
      if (state.phase === "playing") {
        state.tick(cappedDelta);
      }

      // Render
      const currentState = useGameState.getState();
      canvas.width = getCanvasWidth();
      canvas.height = getCanvasHeight();
      renderBoard(ctx, currentState.board, currentState.activePiece);

      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameRef.current);
      lastTimeRef.current = 0;
    };
  }, [canvasRef]);
}
