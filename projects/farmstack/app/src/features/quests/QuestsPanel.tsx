import { Scroll, CheckCircle2, Circle } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useGameStore } from "@/lib/gameStore";

export function QuestsPanel() {
  const { quests } = useGameStore();

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Scroll className="size-5 text-soil-500" />
        <h3 className="font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Daily Quests</h3>
        <span className="ml-auto text-xs text-soil-400">
          {quests.filter((q) => q.completed).length}/{quests.length} done
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {quests.map((quest) => {
          const progress = Math.min(quest.currentCount / quest.targetCount, 1);
          return (
            <div
              key={quest.id}
              className={`rounded-xl border p-3 transition-colors ${
                quest.completed
                  ? "border-meadow-200 bg-meadow-50"
                  : "border-soil-100 bg-cream"
              }`}
            >
              <div className="flex items-start gap-2">
                {quest.completed ? (
                  <CheckCircle2 className="size-5 text-meadow-500 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="size-5 text-soil-300 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-semibold leading-tight ${
                      quest.completed ? "text-meadow-700 line-through opacity-70" : "text-soil-700"
                    }`}
                    style={{ fontFamily: "Nunito, sans-serif" }}
                  >
                    {quest.description}
                  </p>
                  {!quest.completed && (
                    <div className="mt-1.5">
                      <ProgressBar value={progress} color="green" />
                      <p className="text-xs text-soil-400 mt-0.5 font-mono">
                        {quest.currentCount}/{quest.targetCount}
                      </p>
                    </div>
                  )}
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-xs font-mono font-bold text-harvest-500">+{quest.reward.coins}c</p>
                  <p className="text-xs font-mono text-meadow-600">+{quest.reward.xp} XP</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-soil-400 text-center">
        Quests refresh at midnight
      </p>
    </div>
  );
}
