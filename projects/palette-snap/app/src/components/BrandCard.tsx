import clsx from "clsx";
import type { BrandKit } from "@/features/brand-kit/types";

interface BrandCardProps {
  kit: BrandKit;
  className?: string;
}

export function BrandCard({ kit, className }: BrandCardProps) {
  const { colors, selectedPairing, brandName, aestheticTag } = kit;

  const displayName = brandName || "Your Brand";
  const aestheticLabel = aestheticTag
    ? aestheticTag
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : null;

  return (
    <div
      className={clsx(
        "relative bg-[#FAF8F5] rounded-3xl overflow-hidden",
        "shadow-[0_8px_40px_rgba(45,27,105,0.12)]",
        className
      )}
    >
      {/* Top gradient bar */}
      <div
        className="h-1.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, #2D1B69 0%, #F06449 50%, #2D1B69 100%)",
        }}
      />

      <div className="p-8">
        {/* Brand name + tag */}
        <div className="mb-8">
          <h2
            className="text-4xl text-obsidian leading-tight"
            style={{
              fontFamily: selectedPairing
                ? `"${selectedPairing.heading}", serif`
                : "serif",
              fontWeight: selectedPairing?.headingWeight ?? 700,
            }}
          >
            {displayName}
          </h2>
          {aestheticLabel && (
            <p className="mt-1 text-sm font-medium text-ash tracking-wide">
              {aestheticLabel}
            </p>
          )}
        </div>

        {/* Color palette */}
        <div className="mb-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-ash">
            Brand Colors
          </p>
          <div className="flex gap-2">
            {colors.length > 0 ? (
              colors.slice(0, 5).map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                  <div
                    className="w-full aspect-square rounded-xl shadow-sm transition-transform hover:scale-105"
                    style={{ backgroundColor: color.hex }}
                    title={`${color.label}: ${color.hex}`}
                  />
                  <code className="text-[10px] font-mono font-bold text-obsidian">
                    {color.hex}
                  </code>
                  <p className="text-[9px] text-ash uppercase tracking-wider text-center leading-none">
                    {color.role === "neutralLight" ? "N. Light" : color.role === "neutralDark" ? "N. Dark" : color.label}
                  </p>
                </div>
              ))
            ) : (
              // Placeholder swatches
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex-1">
                  <div className="w-full aspect-square rounded-xl bg-fog animate-pulse" />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="mb-6 h-px bg-fog" />

        {/* Typography */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-ash">
            Typography
          </p>
          {selectedPairing ? (
            <div className="space-y-2">
              <div>
                <p
                  className="text-2xl leading-tight text-obsidian"
                  style={{
                    fontFamily: `"${selectedPairing.heading}", serif`,
                    fontWeight: selectedPairing.headingWeight,
                  }}
                >
                  Aa Bb Cc — {selectedPairing.heading}
                </p>
              </div>
              <div>
                <p
                  className="text-sm text-ash leading-relaxed"
                  style={{
                    fontFamily: `"${selectedPairing.body}", sans-serif`,
                    fontWeight: selectedPairing.bodyWeight,
                  }}
                >
                  The quick brown fox jumps — {selectedPairing.body}
                </p>
              </div>
              <code className="text-xs font-mono text-plum-400">
                {selectedPairing.heading} / {selectedPairing.body}
              </code>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="h-7 w-3/4 rounded-lg bg-fog animate-pulse" />
              <div className="h-4 w-full rounded-lg bg-fog animate-pulse" />
              <div className="h-3 w-1/2 rounded-lg bg-fog animate-pulse" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-[10px] text-fog font-medium">
            Created with PaletteSnap
          </p>
          <div className="flex gap-1">
            {["#2D1B69", "#F06449", "#F5C842", "#3A7D44"].map((c) => (
              <div
                key={c}
                className="size-2.5 rounded-full"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
