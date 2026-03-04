import { rgbToHex } from "./colors";
import type { RGB } from "@/types/palette";

interface Cluster {
  center: RGB;
  points: RGB[];
}

function euclideanDistance(a: RGB, b: RGB): number {
  return Math.sqrt(
    Math.pow(a.r - b.r, 2) + Math.pow(a.g - b.g, 2) + Math.pow(a.b - b.b, 2)
  );
}

function getAverageColor(points: RGB[]): RGB {
  if (points.length === 0) return { r: 0, g: 0, b: 0 };

  const sum = points.reduce(
    (acc, p) => ({ r: acc.r + p.r, g: acc.g + p.g, b: acc.b + p.b }),
    { r: 0, g: 0, b: 0 }
  );

  return {
    r: Math.round(sum.r / points.length),
    g: Math.round(sum.g / points.length),
    b: Math.round(sum.b / points.length),
  };
}

function kMeans(pixels: RGB[], k: number, maxIterations: number = 20): RGB[] {
  const clusters: Cluster[] = [];
  const used = new Set<number>();

  for (let i = 0; i < k; i++) {
    let idx: number;
    do {
      idx = Math.floor(Math.random() * pixels.length);
    } while (used.has(idx));
    used.add(idx);
    clusters.push({ center: pixels[idx]!, points: [] });
  }

  for (let iter = 0; iter < maxIterations; iter++) {
    for (const cluster of clusters) {
      cluster.points = [];
    }

    for (const pixel of pixels) {
      let nearest = 0;
      let minDist = Infinity;

      for (let c = 0; c < clusters.length; c++) {
        const dist = euclideanDistance(pixel, clusters[c]!.center);
        if (dist < minDist) {
          minDist = dist;
          nearest = c;
        }
      }

      clusters[nearest]!.points.push(pixel);
    }

    let converged = true;
    for (const cluster of clusters) {
      if (cluster.points.length === 0) continue;
      const newCenter = getAverageColor(cluster.points);
      if (euclideanDistance(cluster.center, newCenter) > 1) {
        converged = false;
      }
      cluster.center = newCenter;
    }

    if (converged) break;
  }

  return clusters
    .filter((c) => c.points.length > 0)
    .sort((a, b) => b.points.length - a.points.length)
    .map((c) => c.center);
}

export function extractColorsFromImage(
  imageElement: HTMLImageElement,
  count: number = 5
): string[] {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];

  const maxDim = 100;
  const ratio = Math.min(
    maxDim / imageElement.naturalWidth,
    maxDim / imageElement.naturalHeight
  );
  canvas.width = Math.floor(imageElement.naturalWidth * ratio);
  canvas.height = Math.floor(imageElement.naturalHeight * ratio);

  ctx.drawImage(imageElement, 0, 0, canvas.width, canvas.height);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels: RGB[] = [];

  for (let i = 0; i < imageData.data.length; i += 16) {
    const r = imageData.data[i]!;
    const g = imageData.data[i + 1]!;
    const b = imageData.data[i + 2]!;
    const a = imageData.data[i + 3]!;

    if (a < 128) continue;

    pixels.push({ r, g, b });
  }

  if (pixels.length < count) return [];

  const dominantColors = kMeans(pixels, count);
  return dominantColors.map(rgbToHex);
}

export function extractColorsFromFile(
  file: File,
  count: number = 5
): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const colors = extractColorsFromImage(img, count);
        resolve(colors);
      };
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = reader.result as string;
    };

    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}
