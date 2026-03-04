import { motion } from "framer-motion";
import { Crown, RotateCcw, Share2 } from "lucide-react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Badge from "@/components/Badge";
import Confetti from "@/components/Confetti";
import WinnerTrophy from "@/components/illustrations/WinnerTrophy";
import { useGameStore } from "@/store/gameStore";
import { getOrdinal } from "@/lib/utils";

interface FinalResultsProps {
  onPlayAgain: () => void;
}

function FinalResults({ onPlayAgain }: FinalResultsProps) {
  const sortedPlayers = useGameStore((s) => s.sortedPlayers);
  const rounds = useGameStore((s) => s.rounds);
  const players = useGameStore((s) => s.players);

  const ranked = sortedPlayers();
  const winner = ranked[0];

  // Stats
  const totalTwists = rounds.reduce((sum, r) => sum + r.submissions.length, 0);
  const totalVotes = rounds.reduce(
    (sum, r) => sum + r.submissions.reduce((vs, s) => vs + s.votes, 0),
    0,
  );

  // Best single twist
  let bestTwistText = "";
  let bestTwistVotes = 0;
  let bestTwistAuthor = "";
  for (const round of rounds) {
    for (const sub of round.submissions) {
      if (sub.votes > bestTwistVotes) {
        bestTwistVotes = sub.votes;
        bestTwistText = sub.text;
        bestTwistAuthor = players.find((p) => p.id === sub.playerId)?.name ?? "";
      }
    }
  }

  const handleShare = async () => {
    const truncated = bestTwistText.length > 100 ? `${bestTwistText.slice(0, 100)}...` : bestTwistText;
    const text = `Just played PlotTwist! ${winner?.name} won with ${winner?.score} points across ${rounds.length} rounds. Best twist: "${truncated}"`;
    try {
      if (navigator.share) {
        await navigator.share({ text, title: "PlotTwist Results" });
      } else {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // User cancelled share sheet or clipboard denied — fail silently
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-8 space-y-6">
      <Confetti active count={60} />

      {/* Winner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="text-center space-y-3"
      >
        <WinnerTrophy className="w-24 h-24 mx-auto" />
        <h1 className="font-heading text-3xl font-bold">
          {winner?.name ?? "Nobody"} Wins!
        </h1>
        <p className="text-lavender">
          {winner?.score} total point{winner?.score !== 1 ? "s" : ""} across {rounds.length} rounds
        </p>
      </motion.div>

      {/* Final Leaderboard */}
      <Card glow="violet" className="p-5">
        <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
          <Crown className="size-4 text-orange-500" />
          Final Standings
        </h3>
        <div className="space-y-2">
          {ranked.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 text-sm"
            >
              <span className="font-heading font-bold text-lg w-8 text-right flex items-center justify-end">
                {i === 0 ? (
                  <Crown className="size-5 text-orange-500" />
                ) : (
                  <span className="text-lavender">{getOrdinal(i + 1)}</span>
                )}
              </span>
              <span className="flex-1 font-medium truncate">{player.name}</span>
              <Badge variant={i === 0 ? "orange" : "default"}>{player.score} pts</Badge>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <Card className="p-4">
        <h3 className="font-heading font-semibold text-sm text-lavender mb-3">Game Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-heading text-xl font-bold text-violet-400">{totalTwists}</p>
            <p className="text-xs text-lavender">Twists Written</p>
          </div>
          <div>
            <p className="font-heading text-xl font-bold text-pink-500">{totalVotes}</p>
            <p className="text-xs text-lavender">Votes Cast</p>
          </div>
          <div>
            <p className="font-heading text-xl font-bold text-orange-500">{rounds.length}</p>
            <p className="text-xs text-lavender">Rounds</p>
          </div>
        </div>
      </Card>

      {/* Best twist of the game */}
      {bestTwistText && (
        <Card className="p-4">
          <p className="text-xs text-pink-500 font-medium uppercase tracking-wider mb-2">
            Best Twist of the Game
          </p>
          <p className="text-sm leading-relaxed">&ldquo;{bestTwistText}&rdquo;</p>
          <p className="text-xs text-lavender mt-2">
            by {bestTwistAuthor} &middot; {bestTwistVotes} votes
          </p>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={handleShare}>
          <Share2 className="size-4" />
          Share
        </Button>
        <Button className="flex-1" onClick={onPlayAgain}>
          <RotateCcw className="size-4" />
          Play Again
        </Button>
      </div>
    </div>
  );
}

export default FinalResults;
