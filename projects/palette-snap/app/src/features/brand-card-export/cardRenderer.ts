import type { BrandKit } from "@/features/brand-kit/types";

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 900;

function hexToRgbString(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r},${g},${b})`;
}

export async function renderBrandCardToPng(kit: BrandKit): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  // Load fonts
  if (kit.selectedPairing) {
    try {
      await document.fonts.load(
        `${kit.selectedPairing.headingWeight}px "${kit.selectedPairing.heading}"`
      );
      await document.fonts.load(
        `${kit.selectedPairing.bodyWeight}px "${kit.selectedPairing.body}"`
      );
    } catch {
      // Continue even if font loading fails
    }
  }

  // Background
  ctx.fillStyle = "#FAF8F5";
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Subtle top gradient
  const grad = ctx.createLinearGradient(0, 0, CARD_WIDTH, 0);
  grad.addColorStop(0, "rgba(45,27,105,0.04)");
  grad.addColorStop(0.5, "rgba(240,100,73,0.04)");
  grad.addColorStop(1, "rgba(45,27,105,0.04)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CARD_WIDTH, 8);

  const padding = 80;
  let y = padding;

  // Brand name
  const brandName = kit.brandName || "Your Brand";
  const headingFont = kit.selectedPairing?.heading ?? "serif";
  const headingWeight = kit.selectedPairing?.headingWeight ?? 700;

  ctx.fillStyle = "#1A1A2E";
  ctx.font = `${headingWeight} 72px "${headingFont}", serif`;
  ctx.fillText(brandName, padding, y + 60);

  // Tagline / aesthetic
  if (kit.aestheticTag) {
    const tag = kit.aestheticTag.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    ctx.fillStyle = "#6B6B6B";
    ctx.font = `400 24px "DM Sans", sans-serif`;
    ctx.fillText(tag, padding, y + 100);
  }

  y += 160;

  // Color swatches section
  ctx.fillStyle = "#1A1A2E";
  ctx.font = `500 18px "DM Sans", sans-serif`;
  ctx.fillText("BRAND COLORS", padding, y);
  ctx.fillStyle = "#E8E4DF";
  ctx.fillRect(padding, y + 8, 140, 2);

  y += 40;

  const swatchWidth = 180;
  const swatchHeight = 120;
  const swatchGap = 20;
  const colors = kit.colors.slice(0, 5);

  for (let i = 0; i < colors.length; i++) {
    const color = colors[i];
    if (!color) continue;
    const x = padding + i * (swatchWidth + swatchGap);

    // Swatch
    ctx.fillStyle = hexToRgbString(color.hex);
    ctx.beginPath();
    ctx.roundRect(x, y, swatchWidth, swatchHeight, 12);
    ctx.fill();

    // Hex code
    ctx.fillStyle = "#1A1A2E";
    ctx.font = `700 16px "JetBrains Mono", monospace`;
    ctx.fillText(color.hex, x, y + swatchHeight + 28);

    // Role label
    ctx.fillStyle = "#6B6B6B";
    ctx.font = `400 13px "DM Sans", sans-serif`;
    ctx.fillText(color.label.toUpperCase(), x, y + swatchHeight + 48);
  }

  y += swatchHeight + 80;

  // Divider
  ctx.strokeStyle = "#E8E4DF";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, y);
  ctx.lineTo(CARD_WIDTH - padding, y);
  ctx.stroke();

  y += 40;

  // Typography section
  ctx.fillStyle = "#1A1A2E";
  ctx.font = `500 18px "DM Sans", sans-serif`;
  ctx.fillText("TYPOGRAPHY", padding, y);
  ctx.fillStyle = "#E8E4DF";
  ctx.fillRect(padding, y + 8, 140, 2);

  y += 40;

  if (kit.selectedPairing) {
    // Heading font sample
    ctx.fillStyle = "#1A1A2E";
    ctx.font = `${kit.selectedPairing.headingWeight} 52px "${kit.selectedPairing.heading}", serif`;
    ctx.fillText("Aa Bb Cc — Heading Font", padding, y + 48);

    // Body font sample
    ctx.fillStyle = "#6B6B6B";
    ctx.font = `400 22px "${kit.selectedPairing.body}", sans-serif`;
    ctx.fillText(
      "The quick brown fox jumps over the lazy dog — Body Font",
      padding,
      y + 88
    );

    // Font names
    ctx.fillStyle = "#6B6B6B";
    ctx.font = `400 16px "JetBrains Mono", monospace`;
    ctx.fillText(
      `${kit.selectedPairing.heading} / ${kit.selectedPairing.body}`,
      padding,
      y + 124
    );
  }

  // Footer
  ctx.fillStyle = "#6B6B6B";
  ctx.font = `300 14px "DM Sans", sans-serif`;
  ctx.fillText("Created with PaletteSnap — palettesnap.app", padding, CARD_HEIGHT - 40);

  // Small decorative dots in bottom right
  const dotColors = ["#2D1B69", "#F06449", "#F5C842", "#3A7D44"];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = dotColors[i] ?? "#000";
    ctx.beginPath();
    ctx.arc(CARD_WIDTH - padding - i * 24, CARD_HEIGHT - 44, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to create image blob"));
      },
      "image/png",
      1.0
    );
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
