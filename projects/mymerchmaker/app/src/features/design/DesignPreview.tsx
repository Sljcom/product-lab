"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Grid3X3,
} from "lucide-react";
import clsx from "clsx";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useDesign } from "./useDesign";

interface ProductImage {
  src: string;
  position: string;
}

interface DesignPreviewProps {
  open: boolean;
  onClose: () => void;
  productImages: ProductImage[];
  productTitle: string;
}

const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

export function DesignPreview({
  open,
  onClose,
  productImages,
  productTitle,
}: DesignPreviewProps) {
  return (
    <AnimatePresence>
      {open && (
        <DesignPreviewContent
          onClose={onClose}
          productImages={productImages}
          productTitle={productTitle}
        />
      )}
    </AnimatePresence>
  );
}

interface DesignPreviewContentProps {
  onClose: () => void;
  productImages: ProductImage[];
  productTitle: string;
}

function DesignPreviewContent({
  onClose,
  productImages,
  productTitle,
}: DesignPreviewContentProps) {
  const focusTrapRef = useFocusTrap<HTMLDivElement>(true);
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const textOverlay = useDesign((s) => s.textOverlay);
  const position = useDesign((s) => s.position);
  const blendMode = useDesign((s) => s.blendMode);
  const designOpacity = useDesign((s) => s.designOpacity);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(2); // Default 1x (index 2)
  const [showDesign, setShowDesign] = useState(true);
  const [showGrid, setShowGrid] = useState(false);

  const zoom = ZOOM_LEVELS[zoomIndex] ?? 1;
  const currentImage = productImages[activeImageIndex]?.src;

  // Keyboard shortcuts and scroll lock
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          e.preventDefault();
          setActiveImageIndex((prev) =>
            prev === 0 ? productImages.length - 1 : prev - 1
          );
          break;
        case "ArrowRight":
          e.preventDefault();
          setActiveImageIndex((prev) =>
            prev === productImages.length - 1 ? 0 : prev + 1
          );
          break;
        case "+":
        case "=":
          e.preventDefault();
          setZoomIndex((prev) => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
          break;
        case "-":
        case "_":
          e.preventDefault();
          setZoomIndex((prev) => Math.max(prev - 1, 0));
          break;
        case "d":
          setShowDesign((prev) => !prev);
          break;
        case "g":
          setShowGrid((prev) => !prev);
          break;
        default:
          break;
      }
    },
    [onClose, productImages.length]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const handleZoomIn = () =>
    setZoomIndex((prev) => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
  const handleZoomOut = () =>
    setZoomIndex((prev) => Math.max(prev - 1, 0));
  const handleResetZoom = () => setZoomIndex(2);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />

      {/* Content */}
      <motion.div
        ref={focusTrapRef}
        className="relative z-10 flex h-full w-full flex-col"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        role="dialog"
        aria-modal="true"
        aria-label={`Design preview for ${productTitle}`}
      >
        {/* Top bar */}
        <div className="flex shrink-0 items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <Maximize2 className="h-3.5 w-3.5 text-white/70" />
              <span className="text-sm font-medium text-white">
                Preview
              </span>
            </div>
            <h2 className="hidden text-sm font-medium text-white/60 sm:block">
              {productTitle}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>

        {/* Main preview area */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-2">
          {/* Product navigation arrows */}
          {productImages.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev === 0 ? productImages.length - 1 : prev - 1
                  )
                }
                className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/70 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white sm:left-8"
                aria-label="Previous product view"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev === productImages.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/70 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white sm:right-8"
                aria-label="Next product view"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Preview canvas */}
          <div
            className="relative transition-transform duration-200 ease-out"
            style={{
              transform: `scale(${zoom})`,
              width: "min(80vh, 80vw)",
              height: "min(80vh, 80vw)",
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* Product image */}
              {currentImage && (
                <Image
                  src={currentImage}
                  alt={productTitle}
                  fill
                  className="pointer-events-none object-contain"
                  sizes="80vw"
                  priority
                />
              )}

              {/* Design overlay */}
              {showDesign && designImageUrl && (
                <div
                  className="absolute"
                  style={{
                    left: `${position.x - position.width / 2}%`,
                    top: `${position.y - position.height / 2}%`,
                    width: `${position.width}%`,
                    height: `${position.height}%`,
                    transform: `rotate(${position.rotation}deg)`,
                    mixBlendMode: blendMode === "normal" ? undefined : blendMode,
                    opacity: designOpacity / 100,
                  }}
                >
                  <Image
                    src={designImageUrl}
                    alt="Your design"
                    fill
                    className="pointer-events-none object-contain"
                    sizes="600px"
                  />
                </div>
              )}

              {/* Text overlay */}
              {showDesign && textOverlay && (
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

              {/* Alignment grid overlay */}
              {showGrid && (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {/* Horizontal lines */}
                  <div className="absolute left-0 right-0 top-1/3 h-px bg-cyan-400/30" />
                  <div className="absolute left-0 right-0 top-2/3 h-px bg-cyan-400/30" />
                  {/* Vertical lines */}
                  <div className="absolute bottom-0 left-1/3 top-0 w-px bg-cyan-400/30" />
                  <div className="absolute bottom-0 left-2/3 top-0 w-px bg-cyan-400/30" />
                  {/* Center crosshair */}
                  <div className="absolute left-1/2 top-[calc(50%-8px)] h-4 w-px bg-cyan-400/50" />
                  <div className="absolute left-[calc(50%-8px)] top-1/2 h-px w-4 bg-cyan-400/50" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom toolbar */}
        <div className="flex shrink-0 items-center justify-between px-4 py-3 sm:px-6">
          {/* Left: view selector dots */}
          <div className="flex items-center gap-2">
            {productImages.length > 1 && (
              <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={clsx(
                      "h-2 rounded-full transition-all",
                      idx === activeImageIndex
                        ? "w-5 bg-white"
                        : "w-2 bg-white/30 hover:bg-white/50"
                    )}
                    aria-label={`View ${idx + 1}${img.position ? ` — ${img.position}` : ""}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Center: zoom controls */}
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 backdrop-blur-sm">
            <button
              onClick={handleZoomOut}
              disabled={zoomIndex === 0}
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Zoom out"
              title="Zoom out (-)"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={handleResetZoom}
              className="min-w-[48px] rounded-md px-2 py-1 text-center text-xs font-medium tabular-nums text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              onClick={handleZoomIn}
              disabled={zoomIndex === ZOOM_LEVELS.length - 1}
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Zoom in"
              title="Zoom in (+)"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          {/* Right: toggle buttons */}
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 backdrop-blur-sm">
            <button
              onClick={() => setShowDesign((prev) => !prev)}
              className={clsx(
                "flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-colors",
                showDesign
                  ? "bg-white/15 text-white"
                  : "text-white/50 hover:bg-white/10 hover:text-white/80"
              )}
              title={showDesign ? "Hide design (D)" : "Show design (D)"}
              aria-label={showDesign ? "Hide design overlay" : "Show design overlay"}
            >
              {showDesign ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Design</span>
            </button>
            <button
              onClick={() => setShowGrid((prev) => !prev)}
              className={clsx(
                "flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-colors",
                showGrid
                  ? "bg-white/15 text-white"
                  : "text-white/50 hover:bg-white/10 hover:text-white/80"
              )}
              title={showGrid ? "Hide grid (G)" : "Show grid (G)"}
              aria-label={showGrid ? "Hide alignment grid" : "Show alignment grid"}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>
        </div>

        {/* Keyboard shortcuts hint */}
        <div className="pointer-events-none absolute bottom-16 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full bg-black/40 px-4 py-1.5 text-[11px] text-white/50 backdrop-blur-sm sm:flex">
          <span>Esc close</span>
          <span className="text-white/20">|</span>
          <span>+/- zoom</span>
          <span className="text-white/20">|</span>
          <span>D toggle design</span>
          <span className="text-white/20">|</span>
          <span>G toggle grid</span>
          {productImages.length > 1 && (
            <>
              <span className="text-white/20">|</span>
              <span>Arrows switch view</span>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
