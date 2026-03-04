"use client";

import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Crop,
  X,
  Check,
  RotateCcw,
  Square,
  RectangleHorizontal,
  Maximize,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useFocusTrap } from "@/lib/useFocusTrap";

interface CropRegion {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface AspectOption {
  label: string;
  value: number | null; // null = free
  Icon: LucideIcon;
}

const ASPECT_OPTIONS: AspectOption[] = [
  { label: "Free", value: null, Icon: Maximize },
  { label: "1:1", value: 1, Icon: Square },
  { label: "4:3", value: 4 / 3, Icon: RectangleHorizontal },
  { label: "3:4", value: 3 / 4, Icon: RectangleHorizontal },
];

const MIN_CROP_SIZE = 20; // Minimum crop region in pixels (on canvas)

type DragHandle =
  | "move"
  | "nw"
  | "ne"
  | "sw"
  | "se"
  | "n"
  | "s"
  | "e"
  | "w"
  | null;

interface ImageCropperProps {
  imageUrl: string;
  open: boolean;
  onClose: () => void;
  onCrop: (croppedDataUrl: string) => void;
}

export function ImageCropper({
  imageUrl,
  open,
  onClose,
  onCrop,
}: ImageCropperProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(open);

  const [loadedImageUrl, setLoadedImageUrl] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropRegion>({ x: 0, y: 0, width: 0, height: 0 });
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [dragHandle, setDragHandle] = useState<DragHandle>(null);
  const [displaySize, setDisplaySize] = useState({ width: 0, height: 0 });
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });

  // Derive imageLoaded from whether the loaded URL matches the requested URL
  const imageLoaded = loadedImageUrl === imageUrl && open;

  const dragStart = useRef<{
    clientX: number;
    clientY: number;
    crop: CropRegion;
  } | null>(null);

  // Load image and compute display size
  useEffect(() => {
    if (!open || !imageUrl) return;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageRef.current = img;

      // Compute display size to fit in the modal (max 600x600)
      const maxW = 600;
      const maxH = 500;
      const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
      const dw = Math.round(img.naturalWidth * scale);
      const dh = Math.round(img.naturalHeight * scale);
      setDisplaySize({ width: dw, height: dh });
      setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });

      // Initialize crop to full image
      setCrop({ x: 0, y: 0, width: dw, height: dh });
      setAspectRatio(null);
      setLoadedImageUrl(imageUrl);
    };
    img.onerror = () => {
      setLoadedImageUrl(null);
    };
    img.src = imageUrl;
  }, [open, imageUrl]);

  // Draw canvas
  useEffect(() => {
    if (!imageLoaded || !canvasRef.current || !imageRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imageRef.current;
    canvas.width = displaySize.width;
    canvas.height = displaySize.height;

    // Draw image
    ctx.drawImage(img, 0, 0, displaySize.width, displaySize.height);

    // Darken outside crop area
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";

    // Top
    ctx.fillRect(0, 0, displaySize.width, crop.y);
    // Bottom
    ctx.fillRect(0, crop.y + crop.height, displaySize.width, displaySize.height - crop.y - crop.height);
    // Left
    ctx.fillRect(0, crop.y, crop.x, crop.height);
    // Right
    ctx.fillRect(crop.x + crop.width, crop.y, displaySize.width - crop.x - crop.width, crop.height);

    // Draw crop border
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(crop.x, crop.y, crop.width, crop.height);

    // Draw rule-of-thirds grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 2; i++) {
      const gx = crop.x + (crop.width * i) / 3;
      const gy = crop.y + (crop.height * i) / 3;
      ctx.beginPath();
      ctx.moveTo(gx, crop.y);
      ctx.lineTo(gx, crop.y + crop.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(crop.x, gy);
      ctx.lineTo(crop.x + crop.width, gy);
      ctx.stroke();
    }

    // Draw corner handles
    const handleSize = 10;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "rgba(37, 99, 235, 0.8)"; // brand-600
    ctx.lineWidth = 2;

    const corners = [
      { x: crop.x, y: crop.y },
      { x: crop.x + crop.width, y: crop.y },
      { x: crop.x, y: crop.y + crop.height },
      { x: crop.x + crop.width, y: crop.y + crop.height },
    ];

    for (const corner of corners) {
      ctx.beginPath();
      ctx.arc(corner.x, corner.y, handleSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Draw edge midpoint handles
    const midpoints = [
      { x: crop.x + crop.width / 2, y: crop.y }, // N
      { x: crop.x + crop.width / 2, y: crop.y + crop.height }, // S
      { x: crop.x, y: crop.y + crop.height / 2 }, // W
      { x: crop.x + crop.width, y: crop.y + crop.height / 2 }, // E
    ];

    for (const mid of midpoints) {
      ctx.beginPath();
      ctx.arc(mid.x, mid.y, handleSize / 2 - 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }, [imageLoaded, crop, displaySize]);

  // Determine which handle is under the cursor
  const getHandleAt = useCallback(
    (clientX: number, clientY: number): DragHandle => {
      const canvas = canvasRef.current;
      if (!canvas) return null;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const threshold = 12;

      // Check corners first
      const corners: { handle: DragHandle; cx: number; cy: number }[] = [
        { handle: "nw", cx: crop.x, cy: crop.y },
        { handle: "ne", cx: crop.x + crop.width, cy: crop.y },
        { handle: "sw", cx: crop.x, cy: crop.y + crop.height },
        { handle: "se", cx: crop.x + crop.width, cy: crop.y + crop.height },
      ];

      for (const c of corners) {
        if (Math.abs(x - c.cx) < threshold && Math.abs(y - c.cy) < threshold) {
          return c.handle;
        }
      }

      // Check edge midpoints
      const edges: { handle: DragHandle; ex: number; ey: number }[] = [
        { handle: "n", ex: crop.x + crop.width / 2, ey: crop.y },
        { handle: "s", ex: crop.x + crop.width / 2, ey: crop.y + crop.height },
        { handle: "w", ex: crop.x, ey: crop.y + crop.height / 2 },
        { handle: "e", ex: crop.x + crop.width, ey: crop.y + crop.height / 2 },
      ];

      for (const e of edges) {
        if (Math.abs(x - e.ex) < threshold && Math.abs(y - e.ey) < threshold) {
          return e.handle;
        }
      }

      // Check inside crop area
      if (
        x >= crop.x &&
        x <= crop.x + crop.width &&
        y >= crop.y &&
        y <= crop.y + crop.height
      ) {
        return "move";
      }

      return null;
    },
    [crop]
  );

  // Cursor style based on hover position
  const getCursorForHandle = (handle: DragHandle): string => {
    switch (handle) {
      case "nw":
      case "se":
        return "cursor-nwse-resize";
      case "ne":
      case "sw":
        return "cursor-nesw-resize";
      case "n":
      case "s":
        return "cursor-ns-resize";
      case "e":
      case "w":
        return "cursor-ew-resize";
      case "move":
        return "cursor-move";
      default:
        return "cursor-crosshair";
    }
  };

  const [hoverHandle, setHoverHandle] = useState<DragHandle>(null);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      const handle = getHandleAt(e.clientX, e.clientY);
      if (!handle) return;

      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);

      setDragHandle(handle);
      dragStart.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        crop: { ...crop },
      };
    },
    [crop, getHandleAt]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      // Update hover cursor
      if (!dragHandle) {
        setHoverHandle(getHandleAt(e.clientX, e.clientY));
      }

      if (!dragHandle || !dragStart.current) return;

      const dx = e.clientX - dragStart.current.clientX;
      const dy = e.clientY - dragStart.current.clientY;
      const s = dragStart.current.crop;
      const maxW = displaySize.width;
      const maxH = displaySize.height;

      let newCrop: CropRegion;

      if (dragHandle === "move") {
        newCrop = {
          x: clamp(s.x + dx, 0, maxW - s.width),
          y: clamp(s.y + dy, 0, maxH - s.height),
          width: s.width,
          height: s.height,
        };
      } else {
        // Resize
        let nx = s.x;
        let ny = s.y;
        let nw = s.width;
        let nh = s.height;

        // Horizontal adjustment
        if (dragHandle.includes("w")) {
          const newX = clamp(s.x + dx, 0, s.x + s.width - MIN_CROP_SIZE);
          nw = s.width - (newX - s.x);
          nx = newX;
        } else if (dragHandle.includes("e")) {
          nw = clamp(s.width + dx, MIN_CROP_SIZE, maxW - s.x);
        }

        // Vertical adjustment
        if (dragHandle.includes("n")) {
          const newY = clamp(s.y + dy, 0, s.y + s.height - MIN_CROP_SIZE);
          nh = s.height - (newY - s.y);
          ny = newY;
        } else if (dragHandle.includes("s")) {
          nh = clamp(s.height + dy, MIN_CROP_SIZE, maxH - s.y);
        }

        // Apply aspect ratio constraint
        if (aspectRatio !== null) {
          if (dragHandle === "n" || dragHandle === "s") {
            // Vertical-only edge: adjust width to match
            nw = nh * aspectRatio;
            if (nx + nw > maxW) {
              nw = maxW - nx;
              nh = nw / aspectRatio;
            }
          } else if (dragHandle === "e" || dragHandle === "w") {
            // Horizontal-only edge: adjust height to match
            nh = nw / aspectRatio;
            if (ny + nh > maxH) {
              nh = maxH - ny;
              nw = nh * aspectRatio;
            }
          } else {
            // Corner: use the dominant axis
            const desiredW = nh * aspectRatio;
            const desiredH = nw / aspectRatio;

            if (desiredW <= maxW - nx) {
              nw = desiredW;
            } else {
              nh = desiredH;
            }
          }
        }

        newCrop = {
          x: Math.max(0, nx),
          y: Math.max(0, ny),
          width: Math.max(MIN_CROP_SIZE, nw),
          height: Math.max(MIN_CROP_SIZE, nh),
        };
      }

      setCrop(newCrop);
    },
    [dragHandle, aspectRatio, displaySize, getHandleAt]
  );

  const handlePointerUp = useCallback(() => {
    setDragHandle(null);
    dragStart.current = null;
  }, []);

  // Reset crop to full image
  const handleReset = useCallback(() => {
    setCrop({ x: 0, y: 0, width: displaySize.width, height: displaySize.height });
    setAspectRatio(null);
  }, [displaySize]);

  // Apply aspect ratio when changed
  const handleAspectChange = useCallback(
    (ratio: number | null) => {
      setAspectRatio(ratio);

      if (ratio === null) return;

      // Adjust current crop to match aspect ratio
      const centerX = crop.x + crop.width / 2;
      const centerY = crop.y + crop.height / 2;

      let newW: number;
      let newH: number;

      if (crop.width / crop.height > ratio) {
        // Current crop is wider than target: shrink width
        newH = crop.height;
        newW = newH * ratio;
      } else {
        // Current crop is taller than target: shrink height
        newW = crop.width;
        newH = newW / ratio;
      }

      // Ensure it fits within display bounds
      newW = Math.min(newW, displaySize.width);
      newH = Math.min(newH, displaySize.height);

      const newX = clamp(centerX - newW / 2, 0, displaySize.width - newW);
      const newY = clamp(centerY - newH / 2, 0, displaySize.height - newH);

      setCrop({ x: newX, y: newY, width: newW, height: newH });
    },
    [crop, displaySize]
  );

  // Execute the crop
  const handleApplyCrop = useCallback(() => {
    if (!imageRef.current || !displaySize.width) return;

    const img = imageRef.current;
    const scaleX = img.naturalWidth / displaySize.width;
    const scaleY = img.naturalHeight / displaySize.height;

    // Source region in natural image coordinates
    const sx = Math.round(crop.x * scaleX);
    const sy = Math.round(crop.y * scaleY);
    const sw = Math.round(crop.width * scaleX);
    const sh = Math.round(crop.height * scaleY);

    // Create an off-screen canvas for the cropped output
    const outCanvas = document.createElement("canvas");
    outCanvas.width = sw;
    outCanvas.height = sh;
    const ctx = outCanvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

    const dataUrl = outCanvas.toDataURL("image/png");
    onCrop(dataUrl);
  }, [crop, displaySize, onCrop]);

  // Keyboard: Escape to close
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter") handleApplyCrop();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose, handleApplyCrop]);

  // Crop dimensions info
  const cropInfo = useMemo(() => {
    if (!naturalSize.width || !displaySize.width) return null;
    const scaleX = naturalSize.width / displaySize.width;
    const scaleY = naturalSize.height / displaySize.height;
    return {
      width: Math.round(crop.width * scaleX),
      height: Math.round(crop.height * scaleY),
    };
  }, [crop, displaySize, naturalSize]);

  // Check if crop is the full image (no point applying)
  const isFullImage =
    Math.abs(crop.x) < 2 &&
    Math.abs(crop.y) < 2 &&
    Math.abs(crop.width - displaySize.width) < 2 &&
    Math.abs(crop.height - displaySize.height) < 2;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Crop image"
        >
          <motion.div
            ref={focusTrapRef}
            className="relative mx-4 flex max-h-[90vh] w-full max-w-[680px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5 dark:border-gray-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900 dark:text-brand-400">
                  <Crop className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Crop Image
                  </h3>
                  {cropInfo && (
                    <p className="text-[11px] tabular-nums text-gray-400">
                      {cropInfo.width} &times; {cropInfo.height}px
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                aria-label="Cancel crop"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Aspect ratio options */}
            <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-2.5 dark:border-gray-800">
              <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                Ratio
              </span>
              <div className="flex gap-1.5">
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleAspectChange(opt.value)}
                    className={clsx(
                      "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                      aspectRatio === opt.value
                        ? "bg-brand-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                    )}
                  >
                    <opt.Icon
                      className={clsx(
                        "h-3 w-3",
                        opt.label === "3:4" && "rotate-90"
                      )}
                    />
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex-1" />
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            {/* Canvas area */}
            <div
              ref={containerRef}
              className="flex flex-1 items-center justify-center overflow-auto bg-gray-100 p-4 dark:bg-gray-800"
            >
              {imageLoaded ? (
                <canvas
                  ref={canvasRef}
                  width={displaySize.width}
                  height={displaySize.height}
                  className={clsx(
                    "rounded-lg shadow-lg",
                    getCursorForHandle(dragHandle ?? hoverHandle)
                  )}
                  style={{
                    width: displaySize.width,
                    height: displaySize.height,
                  }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                />
              ) : (
                <div className="flex h-48 items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3.5 dark:border-gray-700">
              <p className="text-[11px] text-gray-400 dark:text-gray-500">
                Drag corners or edges to adjust. Press Enter to apply.
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplyCrop}
                  disabled={isFullImage}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-brand-600"
                >
                  <Check className="h-3.5 w-3.5" />
                  Apply Crop
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
