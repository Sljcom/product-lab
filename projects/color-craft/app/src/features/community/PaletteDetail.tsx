import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Heart, Bookmark, GitFork, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { usePaletteById } from "./usePalettes";
import { useGenerator } from "../generator/useGenerator";
import AccessibilityPanel from "../generator/AccessibilityPanel";
import ExportPanel from "../generator/ExportPanel";
import { hexToRgb, hexToHsl, formatRgb, formatHsl } from "@/lib/colors";

function PaletteDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const palette = usePaletteById(id ?? "");
  const loadColors = useGenerator((s) => s.loadColors);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  if (!palette) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <svg viewBox="0 0 120 120" className="mx-auto mb-4 h-24 w-24 text-text-muted">
          <circle cx="60" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M40 50 L55 50 L55 35" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="75" y1="37" x2="85" y2="27" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="95" r="2" fill="currentColor" />
          <line x1="45" y1="105" x2="75" y2="105" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <h2 className="text-xl font-bold text-text-primary">
          Palette not found
        </h2>
        <p className="mt-2 text-sm text-text-muted">
          This palette may have been removed or doesn't exist.
        </p>
        <Link
          to="/explore"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to Explore
        </Link>
      </div>
    );
  }

  const handleRemix = () => {
    loadColors(palette.colors.map((c) => c.hex));
    navigate("/generate");
  };

  const copyHex = async (hex: string) => {
    await navigator.clipboard.writeText(hex.toUpperCase());
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <Link
        to="/explore"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Back to Explore
      </Link>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            {palette.name}
          </h1>
          {palette.creator && (
            <p className="mt-0.5 text-sm text-text-secondary">
              by {palette.creator.display_name}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.5}
              fill={liked ? "currentColor" : "none"}
            />
            {palette.likes_count + (liked ? 1 : 0)}
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
          >
            <Bookmark
              className="h-4 w-4"
              strokeWidth={1.5}
              fill={saved ? "currentColor" : "none"}
            />
            Save
          </button>
          <button
            onClick={handleRemix}
            className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <GitFork className="h-4 w-4" strokeWidth={1.5} />
            Remix
          </button>
        </div>
      </div>

      <div className="mb-6 flex overflow-hidden rounded-xl">
        {palette.colors.map((color, i) => (
          <button
            key={i}
            onClick={() => void copyHex(color.hex)}
            className="group relative flex h-40 flex-1 items-end justify-center pb-4 transition-all hover:flex-[1.5] sm:h-56"
            style={{ backgroundColor: color.hex }}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-xs font-medium text-white/90 drop-shadow">
                {color.hex.toUpperCase()}
              </span>
              <span className="text-[10px] capitalize text-white/70 drop-shadow">
                {color.name}
              </span>
            </div>
            {copiedHex === color.hex && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Check className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
            )}
            <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
              <Copy className="h-4 w-4 text-white/80" strokeWidth={1.5} />
            </div>
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {palette.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border px-3 py-1 text-xs font-medium capitalize text-text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-text-primary">
            Color Values
          </h2>
          {palette.colors.map((color, i) => {
            const rgb = hexToRgb(color.hex);
            const hsl = hexToHsl(color.hex);
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
              >
                <div
                  className="h-10 w-10 shrink-0 rounded-lg"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="flex-1 text-xs">
                  <p className="font-medium capitalize text-text-primary">
                    {color.name}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 font-mono text-text-secondary">
                    <span>{color.hex.toUpperCase()}</span>
                    <span>{formatRgb(rgb)}</span>
                    <span>{formatHsl(hsl)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-4">
            <AccessibilityPanel colors={palette.colors} />
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <ExportPanel colors={palette.colors} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default PaletteDetail;
