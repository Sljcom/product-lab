import { Link } from "react-router-dom";
import { Coins } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useGameStore } from "@/lib/gameStore";

export function Header() {
  const { coins, xp, level } = useGameStore();

  // XP needed to reach the next level: (level^2 * 50) total XP — calculate the range
  const prevLevelXp = Math.pow(level - 1, 2) * 50;
  const nextLevelXp = Math.pow(level, 2) * 50;
  const levelProgress = nextLevelXp > prevLevelXp
    ? (xp - prevLevelXp) / (nextLevelXp - prevLevelXp)
    : 1;

  return (
    <header className="sticky top-0 z-40 bg-parchment border-b border-soil-200 shadow-sm">
      <div className="mx-auto max-w-5xl px-4 py-2.5 flex items-center gap-3">
        <Link to="/" className="shrink-0">
          <Logo className="h-8" />
        </Link>

        <div className="flex-1 hidden sm:block">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-meadow-600 shrink-0" style={{ fontFamily: "Nunito, sans-serif" }}>
              Lv.{level}
            </span>
            <ProgressBar value={levelProgress} color="green" className="max-w-28" />
            <span className="text-xs text-soil-400 font-mono">{xp} XP</span>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-1.5 bg-harvest-50 border border-harvest-200 rounded-xl px-3 py-1.5">
          <Coins className="size-4 text-harvest-500" />
          <span className="text-sm font-bold text-harvest-600 font-mono">
            {coins.toLocaleString()}
          </span>
        </div>
      </div>
    </header>
  );
}
