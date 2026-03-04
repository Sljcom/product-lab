import { useCallback } from "react";
import Button from "@/components/ui/Button";
import { APP_NAME } from "@/lib/constants";
import { formatScore } from "@/lib/utils";

interface ResultsShareProps {
  rank: number;
  totalPlayers: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  gameCode: string | null;
}

function ResultsShare({
  rank,
  totalPlayers,
  score,
  correctCount,
  totalQuestions,
  gameCode,
}: ResultsShareProps) {
  const shareText = [
    `I placed #${rank} out of ${totalPlayers} players on ${APP_NAME}!`,
    `Score: ${formatScore(score)} | ${correctCount}/${totalQuestions} correct`,
    gameCode ? `Challenge me: ${window.location.origin}/join/${gameCode}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Clipboard not available — fall through silently
    }
  }, [shareText]);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${APP_NAME} Results`, text: shareText });
      } catch {
        // Share cancelled
      }
    } else {
      await handleCopy();
    }
  }, [shareText, handleCopy]);

  return (
    <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-violet-50 to-indigo-50 p-5">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-violet-500">
        Share your results
      </p>
      <p className="mb-4 whitespace-pre-line text-sm text-gray-700">
        {shareText}
      </p>
      <div className="flex gap-2">
        {typeof navigator.share === "function" && (
          <Button size="sm" onClick={() => void handleShare()}>
            Share
          </Button>
        )}
        <Button size="sm" variant="secondary" onClick={() => void handleCopy()}>
          Copy to Clipboard
        </Button>
      </div>
    </div>
  );
}

export default ResultsShare;
