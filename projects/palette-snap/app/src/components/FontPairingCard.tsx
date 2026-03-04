import { Check } from "lucide-react";
import clsx from "clsx";
import type { FontPairing } from "@/features/font-pairing/types";

interface FontPairingCardProps {
  pairing: FontPairing;
  isSelected: boolean;
  onSelect: () => void;
}

export function FontPairingCard({
  pairing,
  isSelected,
  onSelect,
}: FontPairingCardProps) {
  return (
    <button
      onClick={onSelect}
      className={clsx(
        "w-full text-left rounded-2xl border-2 p-4 transition-all duration-200",
        isSelected
          ? "border-plum-800 bg-plum-50"
          : "border-fog bg-white hover:border-plum-200 hover:bg-plum-50/30"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {/* Heading preview */}
          <p
            className="text-xl leading-tight text-obsidian truncate"
            style={{
              fontFamily: `"${pairing.heading}", serif`,
              fontWeight: pairing.headingWeight,
            }}
          >
            {pairing.heading}
          </p>
          {/* Body preview */}
          <p
            className="text-sm text-ash mt-1 truncate"
            style={{
              fontFamily: `"${pairing.body}", sans-serif`,
              fontWeight: pairing.bodyWeight,
            }}
          >
            {pairing.body} · {pairing.personality}
          </p>
        </div>

        {isSelected && (
          <div className="shrink-0 size-5 rounded-full bg-plum-800 flex items-center justify-center">
            <Check size={12} className="text-white" strokeWidth={3} />
          </div>
        )}
      </div>
    </button>
  );
}
