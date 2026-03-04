"use client";

import { useState, useCallback } from "react";
import { Download, Loader2 } from "lucide-react";
import { useDesign } from "./useDesign";
import { loadGoogleFont } from "./fonts";
import { toast } from "@/lib/useToast";

interface DesignExportProps {
  productTitle: string;
  productImageUrl: string | null;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function DesignExport({ productTitle, productImageUrl }: DesignExportProps) {
  const designImageUrl = useDesign((s) => s.designImageUrl);
  const textOverlay = useDesign((s) => s.textOverlay);
  const position = useDesign((s) => s.position);
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    if (!designImageUrl && !textOverlay) return;

    setExporting(true);

    try {
      const CANVAS_SIZE = 1024;
      const canvas = document.createElement("canvas");
      canvas.width = CANVAS_SIZE;
      canvas.height = CANVAS_SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context not available");

      // 1. Draw product background (if available)
      if (productImageUrl) {
        try {
          const productImg = await loadImage(productImageUrl);
          // Fit product image within canvas (contain)
          const scale = Math.min(
            CANVAS_SIZE / productImg.width,
            CANVAS_SIZE / productImg.height
          );
          const w = productImg.width * scale;
          const h = productImg.height * scale;
          const ox = (CANVAS_SIZE - w) / 2;
          const oy = (CANVAS_SIZE - h) / 2;
          ctx.drawImage(productImg, ox, oy, w, h);
        } catch {
          // If product image fails to load (CORS), fill with light gray
          ctx.fillStyle = "#f3f4f6";
          ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
        }
      } else {
        ctx.fillStyle = "#f3f4f6";
        ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      }

      // 2. Draw design overlay
      if (designImageUrl) {
        try {
          const designImg = await loadImage(designImageUrl);

          const cx = (position.x / 100) * CANVAS_SIZE;
          const cy = (position.y / 100) * CANVAS_SIZE;
          const dw = (position.width / 100) * CANVAS_SIZE;
          const dh = (position.height / 100) * CANVAS_SIZE;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((position.rotation * Math.PI) / 180);

          // Draw design centered at origin (which is translated to cx, cy)
          // Maintain aspect ratio within the bounding box
          const imgAspect = designImg.width / designImg.height;
          const boxAspect = dw / dh;
          let drawW: number;
          let drawH: number;
          if (imgAspect > boxAspect) {
            drawW = dw;
            drawH = dw / imgAspect;
          } else {
            drawH = dh;
            drawW = dh * imgAspect;
          }

          ctx.drawImage(designImg, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();
        } catch {
          // Design image couldn't load — skip silently
        }
      }

      // 3. Draw text overlay
      if (textOverlay) {
        // Ensure the Google Font is loaded before rendering to canvas
        loadGoogleFont(textOverlay.fontFamily);

        const tx = (textOverlay.position.x / 100) * CANVAS_SIZE;
        const ty = (textOverlay.position.y / 100) * CANVAS_SIZE;
        // Scale font size relative to canvas
        const scaledFontSize = textOverlay.fontSize * (CANVAS_SIZE / 400);

        ctx.save();
        ctx.font = `${scaledFontSize}px "${textOverlay.fontFamily}"`;
        ctx.fillStyle = textOverlay.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0,0,0,0.1)";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetY = 1;
        ctx.fillText(textOverlay.text, tx, ty);
        ctx.restore();
      }

      // 4. Export as PNG and trigger download
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${slugify(productTitle)}-design.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Design downloaded");
    } catch {
      toast.error("Failed to export design. Please try again.");
    } finally {
      setExporting(false);
    }
  }, [designImageUrl, textOverlay, position, productImageUrl, productTitle]);

  if (!designImageUrl && !textOverlay) return null;

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
      title="Download design as PNG"
    >
      {exporting ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Download className="h-3.5 w-3.5" />
      )}
      Download
    </button>
  );
}
