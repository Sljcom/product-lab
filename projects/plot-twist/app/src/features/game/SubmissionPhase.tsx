import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import CountdownRing from "@/components/CountdownRing";
import { useCountdown } from "@/hooks/useCountdown";
import { useGameStore } from "@/store/gameStore";

interface SubmissionPhaseProps {
  onSubmit: (text: string) => void;
  onTimerEnd: () => void;
}

const MAX_CHARS = 280;

function SubmissionPhase({ onSubmit, onTimerEnd }: SubmissionPhaseProps) {
  const settings = useGameStore((s) => s.settings);
  const currentRoundData = useGameStore((s) => s.currentRoundData);
  const getMySubmission = useGameStore((s) => s.getMySubmission);
  const players = useGameStore((s) => s.players);
  const round = currentRoundData();
  const mySubmission = getMySubmission();

  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { seconds, start } = useCountdown({
    initialSeconds: settings.submissionTimer,
    onComplete: onTimerEnd,
  });

  useEffect(() => {
    start();
  }, [start]);

  const handleSubmit = () => {
    if (!text.trim() || submitted) return;
    setSubmitted(true);
    onSubmit(text.trim());
  };

  const submissionCount = round?.submissions.length ?? 0;
  const totalPlayers = players.length;

  if (submitted || mySubmission) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-4 py-16 text-center px-4"
      >
        <div className="rounded-full bg-emerald-500/10 p-4">
          <Check className="size-8 text-emerald-500" />
        </div>
        <h2 className="font-heading text-2xl font-bold">Twist Submitted!</h2>
        <p className="text-lavender">
          Waiting for others... ({submissionCount}/{totalPlayers})
        </p>
        <CountdownRing seconds={seconds} total={settings.submissionTimer} size={56} />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-lg space-y-4 px-4 py-6"
    >
      {/* Prompt reference */}
      <Card className="p-4">
        <p className="text-xs text-violet-400 font-medium mb-1 uppercase tracking-wider">
          Story Setup
        </p>
        <p className="text-sm text-lavender leading-relaxed">{round?.prompt.text}</p>
      </Card>

      {/* Timer */}
      <div className="flex justify-center">
        <CountdownRing seconds={seconds} total={settings.submissionTimer} size={72} />
      </div>

      {/* Input area */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-lavender">
          What happens next?
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Write your plot twist..."
          rows={4}
          className="w-full rounded-[var(--radius-card)] border border-slate-soft bg-charcoal px-4 py-3 text-slate-50
            placeholder:text-lavender/40 transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
            resize-none"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-lavender">
            {text.length}/{MAX_CHARS}
          </span>
          <span className="text-xs text-lavender">
            {submissionCount}/{totalPlayers} submitted
          </span>
        </div>
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={handleSubmit}
        disabled={!text.trim()}
      >
        <Send className="size-4" />
        Submit Twist
      </Button>
    </motion.div>
  );
}

export default SubmissionPhase;
