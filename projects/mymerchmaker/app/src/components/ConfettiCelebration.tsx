"use client";

import { useEffect, useRef } from "react";

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  gravity: number;
  drag: number;
  wobble: number;
  wobbleSpeed: number;
  wobblePhase: number;
}

const COLORS = [
  "#3b82f6", // brand-500
  "#2563eb", // brand-600
  "#d946ef", // accent-500
  "#c026d3", // accent-600
  "#10b981", // emerald-500
  "#f59e0b", // amber-500
  "#f472b6", // pink-400
  "#60a5fa", // blue-400
  "#a78bfa", // violet-400
  "#34d399", // emerald-400
  "#fbbf24", // amber-400
];

const PARTICLE_COUNT = 80;
const DURATION_MS = 3500;

function createParticle(canvasWidth: number, canvasHeight: number): ConfettiParticle {
  const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.8;
  const speed = 4 + Math.random() * 8;

  return {
    x: canvasWidth / 2 + (Math.random() - 0.5) * canvasWidth * 0.3,
    y: canvasHeight * 0.5,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    width: 4 + Math.random() * 6,
    height: 2 + Math.random() * 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#3b82f6",
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.3,
    opacity: 1,
    gravity: 0.08 + Math.random() * 0.04,
    drag: 0.97 + Math.random() * 0.02,
    wobble: Math.random() * 2,
    wobbleSpeed: 0.02 + Math.random() * 0.03,
    wobblePhase: Math.random() * Math.PI * 2,
  };
}

function renderFrame(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  particles: ConfettiParticle[],
  startTime: number,
  animationRef: React.MutableRefObject<number>,
) {
  const elapsed = Date.now() - startTime;
  const progress = Math.min(elapsed / DURATION_MS, 1);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let aliveCount = 0;

  for (const p of particles) {
    // Physics
    p.vy += p.gravity;
    p.vx *= p.drag;
    p.vy *= p.drag;
    p.x += p.vx + Math.sin(p.wobblePhase) * p.wobble;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;
    p.wobblePhase += p.wobbleSpeed;

    // Fade out in the last 30% of duration
    if (progress > 0.7) {
      p.opacity = Math.max(0, 1 - (progress - 0.7) / 0.3);
    }

    if (p.opacity <= 0 || p.y > canvas.height + 20) continue;

    aliveCount++;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;

    // Alternate between rectangles and circles for variety
    if (p.width > p.height * 1.3) {
      ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.width / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  if (aliveCount > 0 && progress < 1) {
    animationRef.current = requestAnimationFrame(() =>
      renderFrame(canvas, ctx, particles, startTime, animationRef)
    );
  }
}

interface ConfettiCelebrationProps {
  /** Whether the confetti should fire */
  active?: boolean;
}

export function ConfettiCelebration({ active = true }: ConfettiCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;

    // Respect prefers-reduced-motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size to match viewport
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Create particles
    const particles = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(window.innerWidth, window.innerHeight)
    );
    const startTime = Date.now();

    animationRef.current = requestAnimationFrame(() =>
      renderFrame(canvas, ctx, particles, startTime, animationRef)
    );

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden="true"
    />
  );
}
