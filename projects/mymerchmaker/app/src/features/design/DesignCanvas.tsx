"use client";

import { useRef, useCallback, useState } from "react";
import Image from "next/image";
import { Box, Move, Maximize2, Navigation, ChevronLeft, ChevronRight, Expand, Blend } from "lucide-react";
import clsx from "clsx";
import { useDesign } from "./useDesign";
import type { BlendMode } from "./useDesign";
import { DesignPreview } from "./DesignPreview";

const BLEND_MODE_OPTIONS: { value: BlendMode; label: string; description: string }[] = [
  { value: "normal", label: "Normal", description: "Standard overlay" },
  { value: "multiply", label: "Multiply", description: "Simulates ink on fabric" },
  { value: "screen", label: "Screen", description: "Lightens — good for dark products" },
  { value: "overlay", label: "Overlay", description: "Combines multiply & screen" },
  { value: "darken", label: "Darken", description: "Keeps darker pixels" },
  { value: "color-burn", label: "Burn", description: "Intense — printed look" },
];

const NUDGE_SMALL = 1; // 1% per arrow key press
const NUDGE_LARGE = 5; // 5% with Shift held
const RESIZE_STEP = 2; // 2% per +/- press
const ROTATE_STEP = 5; // 5° per [/] press

interface ProductImage {
  src: string;
  position: string;
}

interface DesignCanvasProps {
  productImages?: ProductImage[];
  productTitle?: string;
}

type DragMode = "move" | "resize-nw" | "resize-ne" | "resize-sw" | "resize-se" | null;

export function DesignCanvas({ productImages, productTitle }: DesignCanvasProps) {
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const textOverlay = useDesign((s) => s.textOverlay);
  const position = useDesign((s) => s.position);
  const setPosition = useDesign((s) => s.setPosition);
  const blendMode = useDesign((s) => s.blendMode);
  const designOpacity = useDesign((s) => s.designOpacity);
  const setBlendMode = useDesign((s) => s.setBlendMode);
  const setDesignOpacity = useDesign((s) => s.setDesignOpacity);

  const containerRef = useRef<HTMLDivElement>(null);
  const [dragMode, setDragMode] = useState<DragMode>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const dragStart = useRef<{ clientX: number; clientY: number; startPos: typeof position } | null>(null);

  const images = productImages ?? [];
  const productImage = images[activeImageIndex]?.src;

  const getContainerRect = useCallback(() => {
    return containerRef.current?.getBoundingClientRect() ?? null;
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent, mode: DragMode) => {
      e.preventDefault();
      e.stopPropagation();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setDragMode(mode);
      dragStart.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        startPos: { ...position },
      };
    },
    [position]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragMode || !dragStart.current) return;

      const rect = getContainerRect();
      if (!rect) return;

      const dx = ((e.clientX - dragStart.current.clientX) / rect.width) * 100;
      const dy = ((e.clientY - dragStart.current.clientY) / rect.height) * 100;
      const start = dragStart.current.startPos;

      if (dragMode === "move") {
        setPosition({
          x: clamp(start.x + dx, 5, 95),
          y: clamp(start.y + dy, 5, 95),
        });
      } else {
        // Resize from corners — compute size delta based on which corner
        let dw = 0;
        let dh = 0;
        let ox = 0;
        let oy = 0;

        switch (dragMode) {
          case "resize-se":
            dw = dx * 2;
            dh = dy * 2;
            break;
          case "resize-sw":
            dw = -dx * 2;
            dh = dy * 2;
            break;
          case "resize-ne":
            dw = dx * 2;
            dh = -dy * 2;
            break;
          case "resize-nw":
            dw = -dx * 2;
            dh = -dy * 2;
            break;
        }

        // Keep aspect ratio by using the larger delta
        const delta = Math.abs(dw) > Math.abs(dh) ? dw : dh;
        const newWidth = clamp(start.width + delta, 10, 100);
        const newHeight = clamp(start.height + delta, 10, 100);

        // Shift center based on corner being dragged
        switch (dragMode) {
          case "resize-se":
            ox = (newWidth - start.width) / 2;
            oy = (newHeight - start.height) / 2;
            break;
          case "resize-sw":
            ox = -(newWidth - start.width) / 2;
            oy = (newHeight - start.height) / 2;
            break;
          case "resize-ne":
            ox = (newWidth - start.width) / 2;
            oy = -(newHeight - start.height) / 2;
            break;
          case "resize-nw":
            ox = -(newWidth - start.width) / 2;
            oy = -(newHeight - start.height) / 2;
            break;
        }

        setPosition({
          width: newWidth,
          height: newHeight,
          x: clamp(start.x + ox, 5, 95),
          y: clamp(start.y + oy, 5, 95),
        });
      }
    },
    [dragMode, getContainerRect, setPosition]
  );

  const handlePointerUp = useCallback(() => {
    setDragMode(null);
    dragStart.current = null;
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!designImageUrl) return;

      const step = e.shiftKey ? NUDGE_LARGE : NUDGE_SMALL;

      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          setPosition({ x: clamp(position.x - step, 5, 95) });
          break;
        case "ArrowRight":
          e.preventDefault();
          setPosition({ x: clamp(position.x + step, 5, 95) });
          break;
        case "ArrowUp":
          e.preventDefault();
          setPosition({ y: clamp(position.y - step, 5, 95) });
          break;
        case "ArrowDown":
          e.preventDefault();
          setPosition({ y: clamp(position.y + step, 5, 95) });
          break;
        case "+":
        case "=":
          e.preventDefault();
          setPosition({
            width: clamp(position.width + RESIZE_STEP, 10, 100),
            height: clamp(position.height + RESIZE_STEP, 10, 100),
          });
          break;
        case "-":
        case "_":
          e.preventDefault();
          setPosition({
            width: clamp(position.width - RESIZE_STEP, 10, 100),
            height: clamp(position.height - RESIZE_STEP, 10, 100),
          });
          break;
        case "]":
          e.preventDefault();
          setPosition({ rotation: clamp(position.rotation + ROTATE_STEP, -180, 180) });
          break;
        case "[":
          e.preventDefault();
          setPosition({ rotation: clamp(position.rotation - ROTATE_STEP, -180, 180) });
          break;
        default:
          break;
      }
    },
    [designImageUrl, position, setPosition]
  );

  const showHandles = (isHovering || dragMode !== null || isFocused) && designImageUrl;

  return (
    <div className="flex flex-col gap-3">
      {/* Canvas */}
      <div
        ref={containerRef}
        tabIndex={0}
        role="application"
        aria-label="Design canvas — use arrow keys to nudge, +/- to resize, [ ] to rotate"
        className={clsx(
          "group relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border bg-gray-100 shadow-inner select-none outline-none transition-shadow dark:bg-gray-800",
          isFocused
            ? "border-brand-400 ring-2 ring-brand-500/30"
            : "border-gray-200 dark:border-gray-700"
        )}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        {/* Product background */}
        {productImage ? (
          <Image
            src={productImage}
            alt={productTitle ?? "Product preview"}
            fill
            className="pointer-events-none object-contain"
            sizes="(max-width: 768px) 100vw, 400px"
            draggable={false}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center text-gray-400 dark:text-gray-500">
              <Box className="mx-auto h-16 w-16" strokeWidth={1} />
              <p className="mt-2 text-sm">Product Preview</p>
            </div>
          </div>
        )}

        {/* Design overlay — interactive */}
        {designImageUrl && (
          <div
            className={clsx(
              "absolute transition-shadow",
              dragMode === "move" ? "cursor-grabbing" : "cursor-grab",
              showHandles && "ring-2 ring-brand-500/60 ring-offset-1"
            )}
            style={{
              left: `${position.x - position.width / 2}%`,
              top: `${position.y - position.height / 2}%`,
              width: `${position.width}%`,
              height: `${position.height}%`,
              transform: `rotate(${position.rotation}deg)`,
              mixBlendMode: blendMode === "normal" ? undefined : blendMode,
              opacity: designOpacity / 100,
            }}
            onPointerDown={(e) => handlePointerDown(e, "move")}
            onPointerEnter={() => setIsHovering(true)}
            onPointerLeave={() => { if (!dragMode) setIsHovering(false); }}
          >
            <Image
              src={designImageUrl}
              alt="Your design"
              fill
              className="pointer-events-none object-contain"
              sizes="300px"
              draggable={false}
            />

            {/* Resize handles */}
            {showHandles && (
              <>
                <ResizeHandle
                  corner="nw"
                  onPointerDown={(e) => handlePointerDown(e, "resize-nw")}
                />
                <ResizeHandle
                  corner="ne"
                  onPointerDown={(e) => handlePointerDown(e, "resize-ne")}
                />
                <ResizeHandle
                  corner="sw"
                  onPointerDown={(e) => handlePointerDown(e, "resize-sw")}
                />
                <ResizeHandle
                  corner="se"
                  onPointerDown={(e) => handlePointerDown(e, "resize-se")}
                />
              </>
            )}
          </div>
        )}

        {/* Text overlay */}
        {textOverlay && (
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: `${textOverlay.position.x - textOverlay.position.width / 2}%`,
              top: `${textOverlay.position.y - textOverlay.position.height / 2}%`,
              width: `${textOverlay.position.width}%`,
              height: `${textOverlay.position.height}%`,
            }}
          >
            <span
              style={{
                fontFamily: textOverlay.fontFamily,
                fontSize: `${textOverlay.fontSize}px`,
                color: textOverlay.color,
                textShadow: "0 1px 2px rgba(0,0,0,0.1)",
                lineHeight: 1.2,
                textAlign: "center",
                wordBreak: "break-word",
              }}
            >
              {textOverlay.text}
            </span>
          </div>
        )}

        {/* Full-screen preview button */}
        {(designImageUrl || textOverlay) && (
          <button
            onClick={() => setPreviewOpen(true)}
            className="absolute right-2 top-2 z-10 flex items-center gap-1.5 rounded-lg bg-black/50 px-2.5 py-1.5 text-[11px] font-medium text-white/90 opacity-0 backdrop-blur-sm transition-all hover:bg-black/70 group-focus-within:opacity-100 group-hover:opacity-100"
            title="Full-screen preview"
            aria-label="Open full-screen design preview"
          >
            <Expand className="h-3.5 w-3.5" />
            Preview
          </button>
        )}

        {/* Empty state */}
        {!designImageUrl && !textOverlay && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="rounded-lg bg-white/80 px-4 py-2 text-sm text-gray-500 backdrop-blur-sm dark:bg-gray-800/80 dark:text-gray-400">
              Upload an image, generate with AI, or add text
            </p>
          </div>
        )}

        {/* Interaction hint — shown when design exists and not actively dragging */}
        {designImageUrl && !dragMode && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
            {isFocused ? (
              <>
                <Navigation className="h-3 w-3" />
                Arrows to nudge
                <span className="mx-0.5 text-white/40">|</span>
                +/- size
                <span className="mx-0.5 text-white/40">|</span>
                [ ] rotate
              </>
            ) : (
              <>
                <Move className="h-3 w-3" />
                Drag to move
                <span className="mx-0.5 text-white/40">|</span>
                <Maximize2 className="h-3 w-3" />
                Corners to resize
              </>
            )}
          </div>
        )}
      </div>

      {/* Product image gallery strip */}
      {images.length > 1 && (
        <ImageGalleryStrip
          images={images}
          activeIndex={activeImageIndex}
          onSelect={setActiveImageIndex}
        />
      )}

      {/* Position controls */}
      {designImageUrl && (
        <PositionControls
          position={position}
          onPositionChange={setPosition}
          blendMode={blendMode}
          designOpacity={designOpacity}
          onBlendModeChange={setBlendMode}
          onDesignOpacityChange={setDesignOpacity}
        />
      )}

      {/* Full-screen preview modal */}
      <DesignPreview
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        productImages={images}
        productTitle={productTitle ?? "Product"}
      />
    </div>
  );
}

interface ImageGalleryStripProps {
  images: ProductImage[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

function ImageGalleryStrip({ images, activeIndex, onSelect }: ImageGalleryStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -200 : 200, behavior: "smooth" });
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
        Product Views ({images.length})
      </p>
      <div className="relative">
        {/* Scroll arrows */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute -left-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:bg-gray-50 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-3.5 w-3.5 text-gray-600 dark:text-gray-300" />
          </button>
        )}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute -right-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:bg-gray-50 hover:shadow dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-3.5 w-3.5 text-gray-600 dark:text-gray-300" />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          onLoad={updateScrollState}
          className="scrollbar-hide flex gap-2 overflow-x-auto px-1 py-1"
        >
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => onSelect(i)}
              className={clsx(
                "group relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                activeIndex === i
                  ? "border-brand-500 ring-2 ring-brand-500/20"
                  : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-500"
              )}
              aria-label={`Product view ${i + 1}${img.position ? ` — ${img.position}` : ""}`}
              title={img.position || `View ${i + 1}`}
            >
              <Image
                src={img.src}
                alt={`Product view ${i + 1}`}
                fill
                className={clsx(
                  "object-cover transition-opacity",
                  activeIndex === i ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                )}
                sizes="64px"
              />
              {activeIndex === i && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-500" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ResizeHandleProps {
  corner: "nw" | "ne" | "sw" | "se";
  onPointerDown: (e: React.PointerEvent) => void;
}

function ResizeHandle({ corner, onPointerDown }: ResizeHandleProps) {
  const positionClasses: Record<string, string> = {
    nw: "-left-1.5 -top-1.5 cursor-nw-resize",
    ne: "-right-1.5 -top-1.5 cursor-ne-resize",
    sw: "-bottom-1.5 -left-1.5 cursor-sw-resize",
    se: "-bottom-1.5 -right-1.5 cursor-se-resize",
  };

  return (
    <div
      className={clsx(
        "absolute z-10 h-3 w-3 rounded-full border-2 border-brand-500 bg-white shadow-sm transition-transform hover:scale-125 dark:bg-gray-200",
        positionClasses[corner]
      )}
      onPointerDown={onPointerDown}
    />
  );
}

interface PositionControlsProps {
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
  };
  onPositionChange: (pos: Partial<{ x: number; y: number; width: number; height: number; rotation: number }>) => void;
  blendMode: BlendMode;
  designOpacity: number;
  onBlendModeChange: (mode: BlendMode) => void;
  onDesignOpacityChange: (opacity: number) => void;
}

function PositionControls({
  position,
  onPositionChange,
  blendMode,
  designOpacity,
  onBlendModeChange,
  onDesignOpacityChange,
}: PositionControlsProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 dark:border-gray-700 dark:bg-gray-800/80">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Position & Size
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          <SliderControl
            label="X"
            value={position.x}
            min={5}
            max={95}
            onChange={(v) => onPositionChange({ x: v })}
          />
          <SliderControl
            label="Y"
            value={position.y}
            min={5}
            max={95}
            onChange={(v) => onPositionChange({ y: v })}
          />
          <SliderControl
            label="Size"
            value={position.width}
            min={10}
            max={100}
            onChange={(v) => onPositionChange({ width: v, height: v })}
          />
          <SliderControl
            label="Rotate"
            value={position.rotation}
            min={-180}
            max={180}
            suffix="°"
            onChange={(v) => onPositionChange({ rotation: v })}
          />
        </div>
      </div>

      {/* Mockup Realism Controls */}
      <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 dark:border-gray-700 dark:bg-gray-800/80">
        <div className="mb-2.5 flex items-center gap-2">
          <Blend className="h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Mockup Realism
          </p>
        </div>

        {/* Blend mode selector */}
        <div className="mb-3">
          <div className="flex flex-wrap gap-1.5">
            {BLEND_MODE_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => onBlendModeChange(option.value)}
                className={clsx(
                  "rounded-md px-2.5 py-1 text-[11px] font-medium transition-all",
                  blendMode === option.value
                    ? "bg-brand-600 text-white shadow-sm"
                    : "bg-white text-gray-600 shadow-sm hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                )}
                title={option.description}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[10px] text-gray-400 dark:text-gray-500">
            {BLEND_MODE_OPTIONS.find((o) => o.value === blendMode)?.description}
          </p>
        </div>

        {/* Opacity slider */}
        <SliderControl
          label="Opacity"
          value={designOpacity}
          min={10}
          max={100}
          onChange={onDesignOpacityChange}
        />
      </div>
    </div>
  );
}

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (value: number) => void;
}

function SliderControl({ label, value, min, max, suffix = "%", onChange }: SliderControlProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-xs font-medium text-gray-500 dark:text-gray-400">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={Math.round(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-slider h-1 flex-1"
      />
      <span className="w-10 text-right text-[11px] tabular-nums text-gray-400 dark:text-gray-500">
        {Math.round(value)}{suffix}
      </span>
    </div>
  );
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
