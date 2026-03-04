import { useRef, useEffect, useCallback } from "react";
import { useGameContext } from "./GameContext";

const EMBER_COUNT = 30;
const CANVAS_BG = "#12121E";

interface Ember {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  drift: number;
  phase: number;
}

function createEmber(width: number, height: number): Ember {
  return {
    x: width * 0.3 + Math.random() * width * 0.4,
    y: height * 0.5 + Math.random() * height * 0.5,
    size: 1 + Math.random() * 3,
    speed: 0.3 + Math.random() * 0.8,
    opacity: 0.3 + Math.random() * 0.7,
    drift: (Math.random() - 0.5) * 0.3,
    phase: Math.random() * Math.PI * 2,
  };
}

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const embersRef = useRef<Ember[]>([]);
  const animFrameRef = useRef<number>(0);
  const engine = useGameContext();

  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    ctx.fillStyle = CANVAS_BG;
    ctx.fillRect(0, 0, width, height);

    const state = engine.getState();

    // Draw forge structure
    drawForge(ctx, width, height, state.level);

    // Draw embers
    const embers = embersRef.current;
    for (const ember of embers) {
      ember.y -= ember.speed;
      ember.x += Math.sin(time * 0.001 + ember.phase) * ember.drift;
      ember.opacity -= 0.002;

      if (ember.y < 0 || ember.opacity <= 0) {
        Object.assign(ember, createEmber(width, height));
      }

      const gradient = ctx.createRadialGradient(
        ember.x, ember.y, 0,
        ember.x, ember.y, ember.size * 2
      );
      gradient.addColorStop(0, `rgba(232, 116, 42, ${ember.opacity})`);
      gradient.addColorStop(0.5, `rgba(245, 176, 65, ${ember.opacity * 0.5})`);
      gradient.addColorStop(1, "rgba(232, 116, 42, 0)");

      ctx.beginPath();
      ctx.arc(ember.x, ember.y, ember.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    // Draw crafting progress indicators
    const queue = state.craftingQueue;
    const indicatorY = height * 0.45;
    for (let i = 0; i < queue.length && i < 5; i++) {
      const job = queue[i]!;
      const barX = width * 0.25 + i * (width * 0.1 + 8);
      const barWidth = width * 0.1;
      const barHeight = 6;

      // Background
      ctx.fillStyle = "#2D2D42";
      ctx.beginPath();
      ctx.roundRect(barX, indicatorY, barWidth, barHeight, 3);
      ctx.fill();

      // Progress
      const progressColor = job.station === "furnace" ? "#C4301C" : "#E8742A";
      ctx.fillStyle = progressColor;
      ctx.beginPath();
      ctx.roundRect(barX, indicatorY, barWidth * job.progress, barHeight, 3);
      ctx.fill();
    }
  }, [engine]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    // Initialize embers
    const rect = canvas.getBoundingClientRect();
    embersRef.current = Array.from({ length: EMBER_COUNT }, () =>
      createEmber(rect.width, rect.height)
    );

    const loop = (time: number) => {
      const r = canvas.getBoundingClientRect();
      draw(ctx, r.width, r.height, time);
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ touchAction: "none" }}
    />
  );
}

// ─── Forge Drawing ────────────────────────────────────────────────────────────

function drawForge(ctx: CanvasRenderingContext2D, w: number, h: number, level: number) {
  const cx = w / 2;

  // Anvil (center piece)
  const anvilY = h * 0.65;
  ctx.fillStyle = "#3D3D56";
  ctx.beginPath();
  ctx.moveTo(cx - 40, anvilY);
  ctx.lineTo(cx + 40, anvilY);
  ctx.lineTo(cx + 50, anvilY + 15);
  ctx.lineTo(cx + 30, anvilY + 25);
  ctx.lineTo(cx - 30, anvilY + 25);
  ctx.lineTo(cx - 50, anvilY + 15);
  ctx.closePath();
  ctx.fill();

  // Anvil highlight
  ctx.fillStyle = "#4D4D6A";
  ctx.beginPath();
  ctx.moveTo(cx - 35, anvilY + 2);
  ctx.lineTo(cx + 35, anvilY + 2);
  ctx.lineTo(cx + 30, anvilY + 8);
  ctx.lineTo(cx - 30, anvilY + 8);
  ctx.closePath();
  ctx.fill();

  // Furnace (left)
  const furnaceX = cx - 120;
  const furnaceY = h * 0.55;
  ctx.fillStyle = "#2D2D42";
  ctx.beginPath();
  ctx.roundRect(furnaceX - 30, furnaceY, 60, 70, 4);
  ctx.fill();

  // Furnace fire glow
  const fireGlow = ctx.createRadialGradient(
    furnaceX, furnaceY + 45, 5,
    furnaceX, furnaceY + 45, 30
  );
  fireGlow.addColorStop(0, "rgba(196, 48, 28, 0.8)");
  fireGlow.addColorStop(0.5, "rgba(232, 116, 42, 0.4)");
  fireGlow.addColorStop(1, "rgba(232, 116, 42, 0)");
  ctx.fillStyle = fireGlow;
  ctx.beginPath();
  ctx.arc(furnaceX, furnaceY + 45, 30, 0, Math.PI * 2);
  ctx.fill();

  // Furnace opening
  ctx.fillStyle = "#C4301C";
  ctx.beginPath();
  ctx.roundRect(furnaceX - 12, furnaceY + 30, 24, 20, 2);
  ctx.fill();

  // Mine (right)
  const mineX = cx + 120;
  const mineY = h * 0.55;

  // Cave opening
  ctx.fillStyle = "#1E1E2E";
  ctx.beginPath();
  ctx.arc(mineX, mineY + 40, 35, Math.PI, 0);
  ctx.lineTo(mineX + 35, mineY + 70);
  ctx.lineTo(mineX - 35, mineY + 70);
  ctx.closePath();
  ctx.fill();

  // Rock texture
  ctx.strokeStyle = "#3D3D56";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mineX, mineY + 40, 36, Math.PI, 0);
  ctx.stroke();

  // Ore veins
  const veinColors = ["#8B8FA3", "#E8742A", "#F5B041"];
  for (let i = 0; i < Math.min(level, 3); i++) {
    ctx.fillStyle = veinColors[i] ?? "#8B8FA3";
    const vx = mineX - 15 + i * 15;
    const vy = mineY + 25 + (i % 2) * 10;
    ctx.beginPath();
    ctx.ellipse(vx, vy, 4, 2.5, (i * 0.5), 0, Math.PI * 2);
    ctx.fill();
  }

  // Level indicator
  ctx.fillStyle = "#F5B041";
  ctx.font = "bold 11px 'Inter', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Lv ${level}`, cx, h * 0.88);
}
