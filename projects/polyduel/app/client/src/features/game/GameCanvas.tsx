import { useRef } from "react";
import { useGameLoop } from "./useGameLoop";
import { useGameInput } from "./useGameInput";
import { getCanvasWidth, getCanvasHeight } from "./renderer";

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGameLoop(canvasRef);
  useGameInput();

  return (
    <canvas
      ref={canvasRef}
      width={getCanvasWidth()}
      height={getCanvasHeight()}
      className="border border-border rounded-lg"
      style={{
        maxWidth: "100%",
        maxHeight: "calc(100dvh - 180px)",
        objectFit: "contain",
      }}
    />
  );
}
