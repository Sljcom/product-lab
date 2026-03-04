import { useState, useCallback } from "react";
import { assignColorRoles } from "./colorRoleAssigner";
import { getColorTemperature } from "./colorUtils";
import type { ExtractionStatus, ExtractedPalette } from "./types";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

function extractColorsFromImage(
  img: HTMLImageElement
): [number, number, number][] {
  const canvas = document.createElement("canvas");
  const size = Math.min(img.naturalWidth, img.naturalHeight, 300);
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(img, 0, 0, size, size);
  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;

  // Sample pixels in a grid
  const colors: Map<string, { rgb: [number, number, number]; count: number }> =
    new Map();
  const step = 4 * 8; // sample every 8th pixel

  for (let i = 0; i < data.length; i += step) {
    const r = data[i] ?? 0;
    const g = data[i + 1] ?? 0;
    const b = data[i + 2] ?? 0;
    const a = data[i + 3] ?? 0;

    if (a < 128) continue; // skip transparent pixels

    // Quantize to reduce unique colors (round to nearest 10)
    const qr = Math.round(r / 10) * 10;
    const qg = Math.round(g / 10) * 10;
    const qb = Math.round(b / 10) * 10;
    const key = `${qr},${qg},${qb}`;

    const existing = colors.get(key);
    if (existing) {
      existing.count++;
    } else {
      colors.set(key, { rgb: [qr, qg, qb], count: 1 });
    }
  }

  // Sort by frequency
  const sorted = Array.from(colors.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 7)
    .map((c) => c.rgb);

  return sorted;
}

export function useColorExtraction() {
  const [state, setState] = useState<ExtractionStatus>({ status: "idle" });
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const extractFromFile = useCallback(async (file: File) => {
    // Validate file
    if (!ALLOWED_TYPES.includes(file.type)) {
      setState({
        status: "error",
        error: "Please upload a PNG, JPG, WebP, or GIF image.",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setState({
        status: "error",
        error: "Image must be under 10MB.",
      });
      return;
    }

    setState({ status: "loading" });

    const url = URL.createObjectURL(file);
    setImageUrl(url);

    try {
      const img = await loadImage(url);
      const rawColors = extractColorsFromImage(img);

      if (rawColors.length < 3) {
        throw new Error("Could not extract enough colors from this image.");
      }

      const palette: ExtractedPalette = {
        colors: assignColorRoles(rawColors),
        dominantHex: rawColors[0]
          ? `#${rawColors[0].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()}`
          : "#000000",
        colorTemperature: getColorTemperature(rawColors),
      };

      setState({ status: "success", palette });
    } catch (err) {
      setState({
        status: "error",
        error:
          err instanceof Error ? err.message : "Failed to extract colors.",
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: "idle" });
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
      setImageUrl(null);
    }
  }, [imageUrl]);

  return { state, imageUrl, extractFromFile, reset };
}
