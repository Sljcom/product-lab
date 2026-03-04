"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import clsx from "clsx";
import {
  Upload,
  Grid2x2,
  LayoutGrid,
  Columns2,
  Rows2,
  Trash2,
  Plus,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useDesign } from "./useDesign";
import { useDesignHistory, type DesignHistoryEntry } from "./useDesignHistory";
import { toast } from "@/lib/useToast";

type Layout = "grid-2x2" | "side-by-side" | "stacked" | "collage-3";

interface ComposerImage {
  id: string;
  url: string;
  label: string;
}

const LAYOUTS: Array<{ id: Layout; label: string; Icon: typeof Grid2x2; slots: number }> = [
  { id: "side-by-side", label: "Side by Side", Icon: Columns2, slots: 2 },
  { id: "stacked", label: "Stacked", Icon: Rows2, slots: 2 },
  { id: "grid-2x2", label: "2x2 Grid", Icon: Grid2x2, slots: 4 },
  { id: "collage-3", label: "1 + 2 Collage", Icon: LayoutGrid, slots: 3 },
];

export function ImageComposer() {
  const [images, setImages] = useState<ComposerImage[]>([]);
  const [layout, setLayout] = useState<Layout>("side-by-side");
  const [gap, setGap] = useState(8);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [compositing, setCompositing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const setDesignImage = useDesign((s) => s.setDesignImage);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const historyEntries = useDesignHistory((s) => s.entries);

  const [showHistoryPicker, setShowHistoryPicker] = useState(false);

  const currentLayout = LAYOUTS.find((l) => l.id === layout);
  const maxSlots = currentLayout?.slots ?? 4;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const remaining = maxSlots - images.length;
    const toAdd = files.slice(0, remaining);

    for (const file of toAdd) {
      const validTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) continue;
      if (file.size > 10 * 1024 * 1024) continue;

      const url = URL.createObjectURL(file);
      setImages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), url, label: file.name.replace(/\.[^.]+$/, "") },
      ]);
    }

    // Reset input
    e.target.value = "";
  };

  const addFromHistory = (entry: DesignHistoryEntry) => {
    if (images.length >= maxSlots) return;
    setImages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), url: entry.imageUrl, label: entry.label },
    ]);
    setShowHistoryPicker(false);
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img?.url.startsWith("blob:")) URL.revokeObjectURL(img.url);
      return prev.filter((i) => i.id !== id);
    });
  };

  // Trim images if layout changes to have fewer slots
  useEffect(() => {
    if (images.length > maxSlots) {
      setImages((prev) => prev.slice(0, maxSlots));
    }
  }, [maxSlots, images.length]);

  const loadImage = useCallback((src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = document.createElement("img");
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }, []);

  const composite = useCallback(async () => {
    if (images.length < 2) {
      toast.error("Add at least 2 images to compose");
      return;
    }

    setCompositing(true);

    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const SIZE = 1024;
      canvas.width = SIZE;
      canvas.height = SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, SIZE, SIZE);

      // Load all images
      const loadedImages = await Promise.all(images.map((img) => loadImage(img.url)));

      // Compute layout rects
      const rects = getLayoutRects(layout, SIZE, gap, loadedImages.length);

      // Draw each image into its rect, centered & covering
      for (let i = 0; i < Math.min(loadedImages.length, rects.length); i++) {
        const img = loadedImages[i];
        const rect = rects[i];
        if (!img || !rect) continue;

        const imgAspect = img.width / img.height;
        const rectAspect = rect.w / rect.h;

        let sx = 0, sy = 0, sw = img.width, sh = img.height;

        if (imgAspect > rectAspect) {
          // Image is wider — crop sides
          sw = img.height * rectAspect;
          sx = (img.width - sw) / 2;
        } else {
          // Image is taller — crop top/bottom
          sh = img.width / rectAspect;
          sy = (img.height - sh) / 2;
        }

        // Round corners clip
        const radius = 8;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.w, rect.h, radius);
        ctx.clip();
        ctx.drawImage(img, sx, sy, sw, sh, rect.x, rect.y, rect.w, rect.h);
        ctx.restore();
      }

      // Convert to data URL and set as design
      const dataUrl = canvas.toDataURL("image/png");
      setDesignImage(dataUrl, false);

      addHistoryEntry({
        imageUrl: dataUrl,
        thumbnailUrl: dataUrl,
        label: `Composite (${images.length} images)`,
        isAiGenerated: false,
        aiPrompt: null,
        aiStyle: null,
      });

      toast.success("Composite design applied to product");
    } catch (err) {
      console.error("Compositing error:", err);
      toast.error("Failed to create composite. Try different images.");
    } finally {
      setCompositing(false);
    }
  }, [images, layout, gap, bgColor, loadImage, setDesignImage, addHistoryEntry]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Combine multiple images into one design
      </p>

      {/* Layout selector */}
      <div>
        <p className="mb-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">Layout</p>
        <div className="grid grid-cols-4 gap-1.5">
          {LAYOUTS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLayout(l.id)}
              className={clsx(
                "flex flex-col items-center gap-1 rounded-lg px-2 py-2 transition-colors",
                layout === l.id
                  ? "bg-brand-100 text-brand-800 ring-1 ring-brand-500 dark:bg-brand-900/40 dark:text-brand-200 dark:ring-brand-400"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              )}
            >
              <l.Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium leading-tight">{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Image slots */}
      <div>
        <p className="mb-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
          Images ({images.length}/{maxSlots})
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {images.map((img) => (
            <div key={img.id} className="group relative">
              <Image
                src={img.url}
                alt={img.label}
                width={100}
                height={100}
                className="aspect-square w-full rounded-lg border border-gray-200 object-cover dark:border-gray-700"
              />
              <button
                onClick={() => removeImage(img.id)}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                aria-label={`Remove ${img.label}`}
              >
                <Trash2 className="h-3 w-3" />
              </button>
              <p className="mt-0.5 truncate text-[10px] text-gray-500 dark:text-gray-400">
                {img.label}
              </p>
            </div>
          ))}

          {/* Add buttons */}
          {images.length < maxSlots && (
            <>
              <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-brand-400 hover:bg-brand-50/50 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-brand-500">
                <Upload className="h-5 w-5 text-gray-400" />
                <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Upload</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>

              {historyEntries.length > 0 && (
                <button
                  onClick={() => setShowHistoryPicker(true)}
                  className="flex aspect-square flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-accent-400 hover:bg-accent-50/50 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-accent-500"
                >
                  <Plus className="h-5 w-5 text-gray-400" />
                  <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">History</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* History picker modal */}
      {showHistoryPicker && (
        <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Pick from design history
            </p>
            <button
              onClick={() => setShowHistoryPicker(false)}
              className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              Cancel
            </button>
          </div>
          <div className="grid max-h-40 grid-cols-4 gap-2 overflow-y-auto">
            {historyEntries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => addFromHistory(entry)}
                className="overflow-hidden rounded-md border border-gray-200 transition-all hover:border-brand-400 dark:border-gray-700 dark:hover:border-brand-500"
              >
                <Image
                  src={entry.thumbnailUrl}
                  alt={entry.label}
                  width={80}
                  height={80}
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Gap</label>
          <input
            type="range"
            min={0}
            max={32}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="range-slider mt-1 w-full"
            aria-label="Gap between images"
          />
          <span className="text-[10px] text-gray-400">{gap}px</span>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">Background</label>
          <div className="mt-1 flex items-center gap-2">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-7 w-10 cursor-pointer rounded border border-gray-300 dark:border-gray-600"
              aria-label="Background color"
            />
            <span className="text-[10px] text-gray-400 dark:text-gray-500">{bgColor}</span>
          </div>
        </div>
      </div>

      {/* Preview and compose */}
      {images.length >= 2 && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
            Preview
          </p>
          <div
            className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-lg"
            style={{ backgroundColor: bgColor }}
          >
            <CompositePreview images={images} layout={layout} gap={gap} />
          </div>
        </div>
      )}

      <Button
        onClick={composite}
        loading={compositing}
        disabled={images.length < 2 || compositing}
      >
        <Download className="h-4 w-4" />
        Create Composite Design
      </Button>

      {images.length < 2 && (
        <p className="text-center text-xs text-gray-400 dark:text-gray-500">
          Add at least 2 images to create a composite design
        </p>
      )}

      {/* Hidden canvas for compositing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

// Preview component showing the layout visually
interface CompositePreviewProps {
  images: ComposerImage[];
  layout: Layout;
  gap: number;
}

function CompositePreview({ images, layout, gap }: CompositePreviewProps) {
  const containerSize = 200;
  const rects = getLayoutRects(layout, containerSize, gap * (containerSize / 1024), images.length);

  return (
    <>
      {images.map((img, i) => {
        const rect = rects[i];
        if (!rect) return null;
        return (
          <div
            key={img.id}
            className="absolute overflow-hidden rounded-sm"
            style={{
              left: rect.x,
              top: rect.y,
              width: rect.w,
              height: rect.h,
            }}
          >
            <Image
              src={img.url}
              alt={img.label}
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        );
      })}
    </>
  );
}

// Layout rect calculator
interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function getLayoutRects(layout: Layout, size: number, gap: number, count: number): Rect[] {
  const g = gap;

  switch (layout) {
    case "side-by-side": {
      const w = (size - g) / 2;
      return [
        { x: 0, y: 0, w, h: size },
        { x: w + g, y: 0, w, h: size },
      ].slice(0, count);
    }

    case "stacked": {
      const h = (size - g) / 2;
      return [
        { x: 0, y: 0, w: size, h },
        { x: 0, y: h + g, w: size, h },
      ].slice(0, count);
    }

    case "grid-2x2": {
      const cell = (size - g) / 2;
      return [
        { x: 0, y: 0, w: cell, h: cell },
        { x: cell + g, y: 0, w: cell, h: cell },
        { x: 0, y: cell + g, w: cell, h: cell },
        { x: cell + g, y: cell + g, w: cell, h: cell },
      ].slice(0, count);
    }

    case "collage-3": {
      // Left half = one large image, right half = two stacked
      const leftW = (size - g) / 2;
      const rightW = size - leftW - g;
      const rightH = (size - g) / 2;
      return [
        { x: 0, y: 0, w: leftW, h: size },
        { x: leftW + g, y: 0, w: rightW, h: rightH },
        { x: leftW + g, y: rightH + g, w: rightW, h: rightH },
      ].slice(0, count);
    }

    default:
      return [];
  }
}
