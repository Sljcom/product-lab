import { useEffect, useCallback } from "react";
import { Zap, Target, Clock } from "lucide-react";
import RaceText from "./RaceText";
import ProgressBars from "./ProgressBars";
import RaceCountdown from "./RaceCountdown";
import RaceResults from "./RaceResults";
import { useTyping } from "@/hooks/useTyping";
import { useLocalRace } from "@/hooks/useLocalRace";
import type { TextPassage } from "@/types/text";
import { formatWpm, formatAccuracy, formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface RaceTrackProps {
  passage: TextPassage;
  playerName: string;
  onNewRace: () => void;
}

function RaceTrack({ passage, playerName, onNewRace }: RaceTrackProps) {
  const {
    status,
    participants,
    results,
    countdown,
    localPlayerId,
    startRace,
    updateLocalProgress,
    finishLocal,
    reset: resetRace,
  } = useLocalRace(passage, playerName);

  const onProgress = useCallback(
    (index: number, wpm: number) => {
      updateLocalProgress(index, wpm);
    },
    [updateLocalProgress],
  );

  const onFinish = useCallback(
    (wpm: number, accuracy: number, timeSeconds: number) => {
      finishLocal(wpm, accuracy, timeSeconds);
    },
    [finishLocal],
  );

  const { state: typingState, handleKeyDown, reset: resetTyping } = useTyping(
    passage.content,
    status === "racing",
    onProgress,
    onFinish,
  );

  // Attach keyboard listener
  useEffect(() => {
    if (status === "racing") {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [status, handleKeyDown]);

  // Auto-start race after a short delay
  useEffect(() => {
    if (status === "waiting") {
      const timer = setTimeout(startRace, 1500);
      return () => clearTimeout(timer);
    }
  }, [status, startRace]);

  const handleRematch = () => {
    resetRace();
    resetTyping();
  };

  const localResult = results.find(
    (r) => r.guestName === null && (r.displayName === playerName || r.displayName === "You"),
  );

  if (status === "finished") {
    return (
      <RaceResults
        results={results}
        localResult={localResult ?? null}
        onRematch={handleRematch}
        onNewRace={onNewRace}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <RaceCountdown value={countdown} />

      {/* Live stats bar */}
      <div className="flex items-center justify-between rounded-lg border border-brand-border bg-brand-surface px-4 py-2">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-1.5">
            <Zap className="size-4 text-brand-accent" />
            <span className="font-mono tabular-nums text-brand-text">
              {formatWpm(typingState.wpm)}
            </span>
            <span className="text-brand-text-muted">wpm</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Target className="size-4 text-brand-success" />
            <span className="font-mono tabular-nums text-brand-text">
              {formatAccuracy(typingState.accuracy)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="size-4 text-brand-warning" />
            <span className="font-mono tabular-nums text-brand-text">
              {formatTime(typingState.elapsedSeconds)}
            </span>
          </div>
        </div>
        <div className={cn(
          "text-sm font-medium",
          status === "racing" ? "text-brand-success" : "text-brand-text-muted",
        )}>
          {status === "waiting" && "Starting soon..."}
          {status === "countdown" && "Get ready!"}
          {status === "racing" && "Race in progress"}
        </div>
      </div>

      {/* Progress bars */}
      <ProgressBars participants={participants} localPlayerId={localPlayerId} />

      {/* Typing area */}
      <div className={cn(
        "transition-opacity duration-300",
        status !== "racing" && "opacity-50 pointer-events-none",
      )}>
        <RaceText
          text={passage.content}
          currentIndex={typingState.currentIndex}
          errors={typingState.errors}
        />
      </div>

      {/* Source attribution */}
      <p className="text-center text-sm text-brand-text-muted">
        {passage.source}
      </p>

      {status === "racing" && (
        <p className="text-center text-xs text-brand-text-muted animate-pulse">
          Start typing to race!
        </p>
      )}
    </div>
  );
}

export default RaceTrack;
