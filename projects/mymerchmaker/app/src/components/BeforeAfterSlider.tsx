"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import clsx from "clsx";
import { GripVertical } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Keyboard support for the slider handle
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={clsx(
        "group relative aspect-square w-full select-none overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800",
        isDragging ? "cursor-grabbing" : "cursor-col-resize",
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="group"
      aria-label="Before and after image comparison"
    >
      {/* After image (full, sits behind) */}
      <Image
        src={afterSrc}
        alt={afterLabel}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 400px"
        draggable={false}
      />

      {/* Before image (clipped from the left) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeLabel}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 400px"
          draggable={false}
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-[0_0_6px_rgba(0,0,0,0.3)]"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        aria-hidden="true"
      />

      {/* Drag handle */}
      <div
        className={clsx(
          "absolute top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-white/90 text-gray-600 shadow-lg backdrop-blur-sm transition-transform dark:border-gray-300 dark:bg-gray-200/90 dark:text-gray-700",
          isDragging ? "scale-110" : "group-hover:scale-105"
        )}
        style={{ left: `${position}%` }}
        role="slider"
        aria-label="Comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% showing before image`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <GripVertical className="h-5 w-5" />
      </div>

      {/* Labels */}
      <div
        className={clsx(
          "absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm transition-opacity",
          "bg-black/50 text-white",
          position < 15 ? "opacity-0" : "opacity-100"
        )}
      >
        {beforeLabel}
      </div>
      <div
        className={clsx(
          "absolute right-3 top-3 z-10 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm transition-opacity",
          "bg-black/50 text-white",
          position > 85 ? "opacity-0" : "opacity-100"
        )}
      >
        {afterLabel}
      </div>

      {/* Instructional hint — fades after interaction */}
      {!isDragging && position === 50 && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
          Drag to compare
        </div>
      )}
    </div>
  );
}
