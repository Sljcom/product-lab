import { Heart, Bookmark, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { PaletteWithCreator } from "@/types/palette";

interface PaletteCardProps {
  palette: PaletteWithCreator;
  index?: number;
}

function PaletteCard({ palette, index = 0 }: PaletteCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = async (hex: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(hex.toUpperCase());
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to={`/explore/${palette.id}`}
        className="group block overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="flex h-28">
          {palette.colors.map((color, i) => (
            <button
              key={i}
              onClick={(e) => void copyHex(color.hex, e)}
              className="relative flex-1 transition-all hover:flex-[1.3]"
              style={{ backgroundColor: color.hex }}
              title={color.hex.toUpperCase()}
            >
              {copiedHex === color.hex && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <Check className="h-4 w-4 text-white" strokeWidth={2} />
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              {palette.name}
            </p>
            {palette.creator && (
              <p className="truncate text-xs text-text-muted">
                by {palette.creator.display_name}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setLiked(!liked);
              }}
              className="flex items-center gap-1 text-xs text-text-muted transition-colors hover:text-danger"
            >
              <Heart
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                fill={liked ? "currentColor" : "none"}
              />
              {palette.likes_count + (liked ? 1 : 0)}
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSaved(!saved);
              }}
              className="text-text-muted transition-colors hover:text-accent"
            >
              <Bookmark
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                fill={saved ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default PaletteCard;
