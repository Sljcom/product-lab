import { useMemo } from "react";
import { motion } from "framer-motion";
import { Trophy, Flame, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface Challenge {
  title: string;
  description: string;
  constraint: string;
}

const CHALLENGE_POOL: Challenge[] = [
  {
    title: "Two Track Groove",
    description: "Create a beat using only the Kick and Hi-Hat tracks. No snare, no melody allowed!",
    constraint: "2 tracks max",
  },
  {
    title: "Slow & Steady",
    description: "Create a chill beat with a BPM of 80 or lower. Make it groovy, not boring.",
    constraint: "BPM 80 or lower",
  },
  {
    title: "Speed Demon",
    description: "Push the tempo! Create a beat at 160+ BPM that still feels musical.",
    constraint: "BPM 160+",
  },
  {
    title: "Minimal Beats",
    description: "Less is more. Use a maximum of 8 active steps across all tracks.",
    constraint: "8 steps max",
  },
  {
    title: "Full Throttle",
    description: "Fill it up! Every track must have at least 12 active steps.",
    constraint: "12+ steps per track",
  },
  {
    title: "Lo-Fi Only",
    description: "Switch to the Lo-Fi Chill kit and create the chillest beat possible.",
    constraint: "Lo-Fi Chill kit only",
  },
  {
    title: "Arcade Mode",
    description: "Use the Retro Arcade kit to create a beat that sounds like it belongs in a video game.",
    constraint: "Retro Arcade kit only",
  },
  {
    title: "Kick & Bass Only",
    description: "No hi-hats, no snare. Create a groove using just kick and bass/melody.",
    constraint: "Kick + Bass only",
  },
  {
    title: "Snare Roll King",
    description: "The snare is the star. Your snare track must have at least 10 active steps.",
    constraint: "10+ snare hits",
  },
  {
    title: "Silence is Golden",
    description: "Create a beat where at least half the steps in every track are empty. Make space count.",
    constraint: "50%+ silence per track",
  },
  {
    title: "Mirror Beat",
    description: "Create a pattern that's symmetrical — steps 1-8 should mirror steps 9-16.",
    constraint: "Symmetrical pattern",
  },
  {
    title: "Off the Grid",
    description: "Avoid the obvious beats. No notes on steps 1, 5, 9, or 13 (the downbeats).",
    constraint: "No downbeats",
  },
  {
    title: "Acoustic Vibes",
    description: "Use the Acoustic kit to create a warm, organic-feeling beat.",
    constraint: "Acoustic kit only",
  },
  {
    title: "One Kit Wonder",
    description: "Pick any kit, but only use 3 of the 4 tracks. Which one do you drop?",
    constraint: "3 tracks only",
  },
];

function getDailyChallenge(dayOffset = 0): Challenge {
  const today = new Date();
  today.setDate(today.getDate() - dayOffset);
  const dayIndex = Math.floor(today.getTime() / 86400000);
  return CHALLENGE_POOL[dayIndex % CHALLENGE_POOL.length]!;
}

function getTimeRemaining(): string {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${minutes}m`;
}

function ChallengePage() {
  const todayChallenge = useMemo(() => getDailyChallenge(0), []);
  const timeRemaining = useMemo(() => getTimeRemaining(), []);

  const pastChallenges = useMemo(
    () => [1, 2, 3].map((offset) => ({
      ...getDailyChallenge(offset),
      daysAgo: offset,
    })),
    [],
  );

  return (
    <motion.div
      className="mx-auto max-w-4xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold text-text-bright">
          Daily Challenges
        </h1>
        <div className="flex items-center gap-2">
          <Flame className="size-5 text-warning" />
          <span className="font-mono text-sm font-semibold text-warning">0 day streak</span>
        </div>
      </div>

      {/* Today's challenge */}
      <Card className="mb-8 border-violet/30 bg-gradient-to-br from-bg-surface to-violet/5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="size-5 text-violet" />
              <Badge variant="violet">Today&apos;s Challenge</Badge>
              <Badge variant="muted">{todayChallenge.constraint}</Badge>
            </div>
            <h2 className="font-heading text-xl font-bold text-text-bright">
              {todayChallenge.title}
            </h2>
            <p className="mt-2 text-sm text-text-muted max-w-md">
              {todayChallenge.description}
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-xs text-text-muted">
              <Clock className="size-3.5" />
              <span>{timeRemaining} remaining</span>
            </div>
          </div>
          <Link to="/make">
            <Button>
              Accept Challenge
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </Card>

      {/* Past challenges */}
      <h2 className="font-heading text-lg font-semibold text-text-bright mb-4">
        Past Challenges
      </h2>
      <div className="space-y-3">
        {pastChallenges.map((challenge) => (
          <Card key={challenge.title} className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-text-bright">{challenge.title}</h3>
                <Badge variant="muted">{challenge.constraint}</Badge>
              </div>
              <p className="text-xs text-text-muted mt-0.5">
                {challenge.daysAgo} {challenge.daysAgo === 1 ? "day" : "days"} ago
              </p>
            </div>
            <Link to="/make">
              <Button variant="ghost" size="sm">
                Try it
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

export default ChallengePage;
