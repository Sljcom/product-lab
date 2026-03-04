import { Link } from "react-router-dom";
import { Settings, Star, LogOut } from "lucide-react";
import { formatGold } from "@/lib/format";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { GameState } from "@/engine/types";

interface TopBarProps {
  state: GameState;
  xpForNextLevel: number;
}

export function TopBar({ state, xpForNextLevel }: TopBarProps) {
  return (
    <div className="pointer-events-auto flex items-center justify-between rounded-b-xl border-b border-ash/40 bg-shadow/85 px-4 py-2 backdrop-blur-md">
      {/* Left: Gold + Level */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <GoldIcon />
          <span className="font-mono text-lg font-medium text-molten">
            {formatGold(state.gold)}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-smoke">Lv {state.level}</span>
            <span className="font-mono text-[10px] text-iron">
              {state.experience}/{xpForNextLevel} XP
            </span>
          </div>
          <ProgressBar
            value={state.experience / xpForNextLevel}
            color="mithril"
            size="sm"
            className="w-24"
          />
        </div>
      </div>

      {/* Center: Prestige */}
      {state.prestige.level > 0 && (
        <div className="flex items-center gap-1.5">
          <Star className="size-4 text-molten" />
          <span className="font-mono text-sm text-molten">
            {state.prestige.level}
          </span>
        </div>
      )}

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <Link
          to="/settings"
          className="rounded-lg p-1.5 text-iron transition-colors hover:bg-steel hover:text-parchment"
        >
          <Settings className="size-4" />
        </Link>
        <Link
          to="/"
          className="rounded-lg p-1.5 text-iron transition-colors hover:bg-steel hover:text-parchment"
        >
          <LogOut className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function GoldIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-5">
      <circle cx="8" cy="8" r="7" fill="#F5B041" stroke="#C49022" strokeWidth="1" />
      <text x="8" y="11.5" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#8B6914" fontFamily="serif">
        G
      </text>
    </svg>
  );
}
