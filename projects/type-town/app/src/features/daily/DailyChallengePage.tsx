import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Clock, Trophy, Zap } from "lucide-react";
import RaceTrack from "@/features/race/RaceTrack";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import DailyChallengeBadge from "@/components/illustrations/DailyChallengeBadge";
import { getDailyPassage } from "@/lib/texts";
import { generateGuestName } from "@/lib/utils";

function DailyChallengePage() {
  const [passage] = useState(() => getDailyPassage());
  const [isRacing, setIsRacing] = useState(false);
  const [playerName] = useState(() => {
    return localStorage.getItem("typetown-guest-name") ?? generateGuestName();
  });

  const handleNewRace = useCallback(() => {
    setIsRacing(false);
  }, []);

  if (isRacing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <RaceTrack
          passage={passage}
          playerName={playerName}
          onNewRace={handleNewRace}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl px-4 py-8"
    >
      <div className="text-center">
        <DailyChallengeBadge className="mx-auto mb-4 size-20" />
        <h1 className="font-heading text-3xl font-bold text-brand-text">
          Daily Challenge
        </h1>
        <p className="mt-2 text-brand-text-secondary">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <Card className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="size-5 text-brand-warning" />
          <h3 className="font-heading text-lg font-semibold text-brand-text">
            Today's Text
          </h3>
        </div>
        <p className="font-mono text-sm text-brand-text-secondary leading-relaxed line-clamp-3">
          {passage.content.slice(0, 150)}...
        </p>
        <div className="mt-4 flex items-center gap-4 text-sm text-brand-text-muted">
          <span>{passage.wordCount} words</span>
          <span>{passage.source}</span>
        </div>
      </Card>

      <div className="mt-8 text-center">
        <Button size="lg" onClick={() => setIsRacing(true)}>
          <Zap className="size-5" />
          Start Daily Challenge
        </Button>
      </div>

      {/* Leaderboard placeholder */}
      <Card className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="size-5 text-brand-accent" />
          <h3 className="font-heading text-lg font-semibold text-brand-text">
            Today's Leaderboard
          </h3>
        </div>
        <div className="space-y-2 text-sm text-brand-text-muted">
          <p className="py-8 text-center">
            Complete the challenge to see results.
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

export default DailyChallengePage;
