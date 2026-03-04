import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Clock, Users, BookOpen, Code, Quote } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { generateGuestName } from "@/lib/utils";
import type { TextCategory, TextDifficulty } from "@/types/text";

interface RaceLobbyProps {
  onStartRace: (config: RaceConfig) => void;
}

export interface RaceConfig {
  playerName: string;
  category: TextCategory | "any";
  difficulty: TextDifficulty | "any";
}

const categories = [
  { value: "any" as const, label: "Any", icon: Zap },
  { value: "book" as const, label: "Books", icon: BookOpen },
  { value: "code" as const, label: "Code", icon: Code },
  { value: "quote" as const, label: "Quotes", icon: Quote },
];

const difficulties = [
  { value: "any" as const, label: "Any" },
  { value: "easy" as const, label: "Easy" },
  { value: "medium" as const, label: "Medium" },
  { value: "hard" as const, label: "Hard" },
];

function RaceLobby({ onStartRace }: RaceLobbyProps) {
  const [playerName, setPlayerName] = useState(() => {
    const stored = localStorage.getItem("typetown-guest-name");
    return stored ?? generateGuestName();
  });
  const [category, setCategory] = useState<TextCategory | "any">("any");
  const [difficulty, setDifficulty] = useState<TextDifficulty | "any">("any");
  const navigate = useNavigate();

  function handleStart() {
    localStorage.setItem("typetown-guest-name", playerName);
    onStartRace({ playerName, category, difficulty });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-xl space-y-6"
    >
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold text-brand-text">
          Choose Your Race
        </h1>
        <p className="mt-2 text-brand-text-secondary">
          Set up your race and start typing
        </p>
      </div>

      {/* Username */}
      <Card>
        <Input
          label="Your Name"
          value={playerName}
          onChange={setPlayerName}
          placeholder="Enter your name..."
          maxLength={20}
        />
      </Card>

      {/* Category */}
      <Card>
        <label className="mb-3 block text-sm font-medium text-brand-text-secondary">
          Text Category
        </label>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-sm transition-all cursor-pointer ${
                category === cat.value
                  ? "border-brand-accent bg-brand-accent-muted text-brand-accent"
                  : "border-brand-border bg-brand-elevated/50 text-brand-text-secondary hover:border-brand-text-muted"
              }`}
            >
              <cat.icon className="size-5" />
              {cat.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Difficulty */}
      <Card>
        <label className="mb-3 block text-sm font-medium text-brand-text-secondary">
          Difficulty
        </label>
        <div className="flex gap-2">
          {difficulties.map((diff) => (
            <button
              key={diff.value}
              onClick={() => setDifficulty(diff.value)}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                difficulty === diff.value
                  ? "border-brand-accent bg-brand-accent-muted text-brand-accent"
                  : "border-brand-border bg-brand-elevated/50 text-brand-text-secondary hover:border-brand-text-muted"
              }`}
            >
              {diff.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Race modes */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Card hover onClick={handleStart} className="text-center">
          <Zap className="mx-auto mb-2 size-8 text-brand-accent" />
          <h3 className="font-heading text-lg font-semibold text-brand-text">
            Quick Race
          </h3>
          <p className="mt-1 text-sm text-brand-text-secondary">
            Race against bots instantly
          </p>
          <Badge className="mt-3">
            <Users className="size-3" />
            2-5 players
          </Badge>
        </Card>

        <Card hover onClick={() => navigate("/daily")} className="text-center">
          <Clock className="mx-auto mb-2 size-8 text-brand-warning" />
          <h3 className="font-heading text-lg font-semibold text-brand-text">
            Daily Challenge
          </h3>
          <p className="mt-1 text-sm text-brand-text-secondary">
            Today's text, global leaderboard
          </p>
          <Badge variant="rank" className="mt-3">
            Compete globally
          </Badge>
        </Card>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleStart}
      >
        <Zap className="size-5" />
        Start Quick Race
      </Button>
    </motion.div>
  );
}

export default RaceLobby;
