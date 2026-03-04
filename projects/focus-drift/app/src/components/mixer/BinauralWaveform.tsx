import { useRef, useEffect, useCallback } from "react";
import type { BinauralPreset } from "@/types";

interface BinauralWaveformProps {
  preset: BinauralPreset;
  className?: string;
}

const PRESET_CONFIG: Record<
  BinauralPreset,
  { speed: number; amplitude: number; wavelength: number; layers: number }
> = {
  beta: { speed: 1.8, amplitude: 0.7, wavelength: 0.6, layers: 3 },
  alpha: { speed: 1.0, amplitude: 0.8, wavelength: 0.8, layers: 3 },
  theta: { speed: 0.5, amplitude: 0.9, wavelength: 1.0, layers: 2 },
  delta: { speed: 0.25, amplitude: 1.0, wavelength: 1.4, layers: 2 },
};

const LIGHT_COLOR = "#8B7EC8";
const DARK_COLOR = "#A89FD4";

function getWaveformColor(): string {
  return document.documentElement.classList.contains("dark")
    ? DARK_COLOR
    : LIGHT_COLOR;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function BinauralWaveform({ preset, className }: BinauralWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  const draw = useCallback(
    (timestamp: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reducedMotion = prefersReducedMotion();

      if (startTimeRef.current === 0) {
        startTimeRef.current = timestamp;
      }
      const elapsed = reducedMotion ? 0 : (timestamp - startTimeRef.current) / 1000;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
      }

      ctx.clearRect(0, 0, width, height);

      const config = PRESET_CONFIG[preset];
      const centerY = height / 2;
      const maxAmplitude = (height / 2) * 0.8 * config.amplitude;
      const color = getWaveformColor();

      for (let layer = 0; layer < config.layers; layer++) {
        const layerOpacity = 0.6 - layer * 0.18;
        const layerOffset = layer * 0.7;
        const layerAmplitude = maxAmplitude * (1 - layer * 0.25);

        ctx.beginPath();

        for (let x = 0; x <= width; x++) {
          const normalizedX = x / width;
          const frequency = (2 * Math.PI) / config.wavelength;

          const wave1 =
            Math.sin(
              normalizedX * frequency * 3 +
                elapsed * config.speed * 2 +
                layerOffset
            ) * 0.6;
          const wave2 =
            Math.sin(
              normalizedX * frequency * 5 +
                elapsed * config.speed * 1.3 +
                layerOffset * 1.5
            ) * 0.25;
          const wave3 =
            Math.sin(
              normalizedX * frequency * 8 +
                elapsed * config.speed * 3.1 +
                layerOffset * 0.8
            ) * 0.15;

          const edgeFade = Math.sin(normalizedX * Math.PI) ** 0.5;

          const y =
            centerY + (wave1 + wave2 + wave3) * layerAmplitude * edgeFade;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = color;
        ctx.globalAlpha = layerOpacity;
        ctx.lineWidth = 1.5 - layer * 0.3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafRef.current = requestAnimationFrame(draw);
      }
    },
    [preset]
  );

  useEffect(() => {
    startTimeRef.current = 0;
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}

export default BinauralWaveform;
