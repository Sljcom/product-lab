"use client";

import clsx from "clsx";
import Progress from "@/components/ui/Progress";

interface MatchScoreProps {
  originalScore: number | null;
  tailoredScore: number | null;
}

function MatchScore({ originalScore, tailoredScore }: MatchScoreProps) {
  if (originalScore === null) return null;

  const improvement =
    tailoredScore !== null ? tailoredScore - originalScore : null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
        ATS Match Score
      </h3>
      <div className="flex items-center gap-8">
        <ScoreDisplay label="Before" score={originalScore} />
        {tailoredScore !== null && (
          <>
            <div className="text-2xl text-gray-300">&rarr;</div>
            <ScoreDisplay label="After" score={tailoredScore} />
            {improvement !== null && improvement > 0 && (
              <div className="rounded-lg bg-green-50 px-3 py-2 text-center">
                <p className="text-2xl font-bold text-match-high">+{improvement}</p>
                <p className="text-xs text-gray-500">points</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ScoreDisplay({ label, score }: { label: string; score: number }) {
  const color =
    score < 50
      ? "text-match-low"
      : score < 75
        ? "text-match-mid"
        : "text-match-high";

  return (
    <div className="flex-1">
      <p className="mb-1 text-xs font-medium text-gray-500">{label}</p>
      <p className={clsx("text-4xl font-extrabold", color)}>{score}%</p>
      <Progress value={score} size="sm" colorByValue className="mt-2" />
    </div>
  );
}

export default MatchScore;
