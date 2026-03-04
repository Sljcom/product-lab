import { useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";
import { getAnalyserNode } from "@/hooks/useAudioEngine";

interface AudioVisualizerProps {
  className?: string;
}

// Colors matching the design system — drawn as gradients
const BAR_COLORS_LIGHT = [
  { start: "#4CAF8A", end: "#1A7A6D" }, // nature/primary teal
  { start: "#5A8EC2", end: "#8B7EC8" }, // focus/accent blend
  { start: "#D4A847", end: "#C27A5B" }, // urban/amber-warm
];

const BAR_COLORS_DARK = [
  { start: "#5DDBA8", end: "#2DD4A8" },
  { start: "#7DB4E0", end: "#A89FD4" },
  { start: "#F0C75E", end: "#E09070" },
];

function AudioVisualizerCanvas({ className }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const isRunningRef = useRef(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const analyser = getAnalyserNode();
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width * dpr;
    const height = rect.height * dpr;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.clearRect(0, 0, width, height);

    if (!analyser) {
      // No analyser yet — retry on next frame but don't spin forever
      animationRef.current = requestAnimationFrame(draw);
      return;
    }

    const bufferLength = analyser.frequencyBinCount;
    if (!dataArrayRef.current || dataArrayRef.current.length !== bufferLength) {
      dataArrayRef.current = new Uint8Array(bufferLength) as Uint8Array<ArrayBuffer>;
    }

    analyser.getByteFrequencyData(dataArrayRef.current);

    // Determine theme from document
    const isDark = document.documentElement.classList.contains("dark");
    const colors = isDark ? BAR_COLORS_DARK : BAR_COLORS_LIGHT;

    // Draw frequency bars — use only lower 60% of spectrum (more musical)
    const usableBins = Math.floor(bufferLength * 0.6);
    const barCount = 32;
    const binsPerBar = Math.floor(usableBins / barCount);
    const gap = 3 * dpr;
    const totalGaps = (barCount - 1) * gap;
    const barWidth = (width - totalGaps) / barCount;
    const maxBarHeight = height * 0.85;
    const cornerRadius = 2 * dpr;

    for (let i = 0; i < barCount; i++) {
      // Average the frequency bins for this bar
      let sum = 0;
      for (let j = 0; j < binsPerBar; j++) {
        const idx = i * binsPerBar + j;
        sum += dataArrayRef.current[idx] ?? 0;
      }
      const avg = sum / binsPerBar;

      // Apply an easing curve — boost lower values for visual interest
      const normalized = avg / 255;
      const eased = Math.pow(normalized, 0.7);
      const barHeight = Math.max(2 * dpr, eased * maxBarHeight);

      const x = i * (barWidth + gap);
      const y = height - barHeight;

      // Pick color based on bar position (gradient across the spectrum)
      const colorIndex = Math.floor((i / barCount) * colors.length);
      const color = colors[Math.min(colorIndex, colors.length - 1)] ?? colors[0];

      // Create vertical gradient for each bar
      const gradient = ctx.createLinearGradient(x, y, x, height);
      gradient.addColorStop(0, color?.start ?? "#2DD4A8");
      gradient.addColorStop(1, color?.end ?? "#1A7A6D");

      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.4 + eased * 0.6;

      // Draw rounded bar
      ctx.beginPath();
      ctx.moveTo(x + cornerRadius, y);
      ctx.lineTo(x + barWidth - cornerRadius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + cornerRadius);
      ctx.lineTo(x + barWidth, height);
      ctx.lineTo(x, height);
      ctx.lineTo(x, y + cornerRadius);
      ctx.quadraticCurveTo(x, y, x + cornerRadius, y);
      ctx.closePath();
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    animationRef.current = requestAnimationFrame(draw);
  }, []);

  const startLoop = useCallback(() => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    animationRef.current = requestAnimationFrame(draw);
  }, [draw]);

  const stopLoop = useCallback(() => {
    isRunningRef.current = false;
    cancelAnimationFrame(animationRef.current);
  }, []);

  useEffect(() => {
    startLoop();

    // Pause the animation loop when the tab is hidden to save CPU/battery
    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startLoop, stopLoop]);

  return (
    <canvas
      ref={canvasRef}
      className={clsx("pointer-events-none w-full", className)}
      aria-hidden="true"
    />
  );
}

function AudioVisualizer({ className }: AudioVisualizerProps) {
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const hasActiveSounds =
    Object.values(sounds).some((s) => s.active) || binaural.active;

  return (
    <AnimatePresence>
      {hasActiveSounds && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <AudioVisualizerCanvas className={className} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AudioVisualizer;
