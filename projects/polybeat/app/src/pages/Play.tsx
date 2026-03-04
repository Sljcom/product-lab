import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, CalendarDays, Hash, ArrowLeft, RotateCcw, Share2, Home } from "lucide-react";
import { GameCanvas } from "@/game/GameCanvas.tsx";
import { useGameStore } from "@/stores/gameStore.ts";
import { getDailySeed, getDailyNumber } from "@/lib/seedrandom.ts";
import { randomSeed, formatScore, formatAccuracy } from "@/lib/utils.ts";
import { ROUTES } from "@/lib/constants.ts";
import type { Difficulty, GameScore } from "@/types/game.ts";
import clsx from "clsx";

type PlayMode = "menu" | "playing" | "results";

export function Play() {
  const { seed: seedParam } = useParams();
  const navigate = useNavigate();
  const { difficulty, setDifficulty, lastScore, lastSeed, setLastResult, clearLastResult } = useGameStore();
  const [mode, setMode] = useState<PlayMode>(seedParam ? "playing" : "menu");
  const [currentSeed, setCurrentSeed] = useState<number>(
    seedParam ? parseInt(seedParam, 10) : 0,
  );
  const [seedInput, setSeedInput] = useState("");

  const dailySeed = getDailySeed();
  const dailyNumber = getDailyNumber();
  const isDaily = currentSeed === dailySeed;

  const handleGameEnd = useCallback(
    (score: GameScore) => {
      setLastResult(score, currentSeed);
      setMode("results");
    },
    [currentSeed, setLastResult],
  );

  const startQuickPlay = () => {
    const seed = randomSeed();
    setCurrentSeed(seed);
    clearLastResult();
    setMode("playing");
  };

  const startDaily = () => {
    setCurrentSeed(dailySeed);
    clearLastResult();
    setMode("playing");
  };

  const startWithSeed = () => {
    const seed = parseInt(seedInput, 10);
    if (!isNaN(seed) && seed > 0) {
      setCurrentSeed(seed);
      clearLastResult();
      setMode("playing");
    }
  };

  const replay = () => {
    clearLastResult();
    setMode("playing");
  };

  const newLevel = () => {
    const seed = randomSeed();
    setCurrentSeed(seed);
    clearLastResult();
    setMode("playing");
  };

  const shareScore = async () => {
    if (!lastScore || !lastSeed) return;
    const text = [
      `PolyBeat ${isDaily ? `Daily #${dailyNumber}` : `#${lastSeed}`}`,
      `${formatAccuracy(lastScore.accuracy)} | ${lastScore.grade} | ${lastScore.maxCombo}x combo`,
      `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} difficulty`,
      "",
      `Play: ${window.location.origin}/play/${lastSeed}`,
    ].join("\n");

    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // User cancelled or clipboard failed — ignore
    }
  };

  // Mode select screen
  if (mode === "menu") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <button
          onClick={() => navigate(ROUTES.home)}
          className="mb-8 flex items-center gap-1.5 text-sm text-text-muted hover:text-text-secondary transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <h1 className="font-heading text-3xl font-bold">Choose Your Mode</h1>

        {/* Difficulty selector */}
        <div className="mt-6 flex gap-2">
          {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors",
                d === difficulty
                  ? "bg-cyan-beat text-void"
                  : "bg-surface-light text-text-secondary hover:text-text-primary",
              )}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Mode cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            onClick={startQuickPlay}
            className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6 transition-all hover:border-cyan-beat/50 hover:bg-surface-light active:scale-[0.98]"
          >
            <Zap className="size-8 text-cyan-beat" />
            <span className="font-heading text-lg font-bold">Quick Play</span>
            <span className="text-sm text-text-muted">Random seed, play instantly</span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={startDaily}
            className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6 transition-all hover:border-magenta-pulse/50 hover:bg-surface-light active:scale-[0.98]"
          >
            <CalendarDays className="size-8 text-magenta-pulse" />
            <span className="font-heading text-lg font-bold">Daily #{dailyNumber}</span>
            <span className="text-sm text-text-muted">Today&apos;s shared challenge</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6"
          >
            <Hash className="size-8 text-violet-wave" />
            <span className="font-heading text-lg font-bold">Enter Seed</span>
            <div className="flex w-full gap-2">
              <input
                type="number"
                value={seedInput}
                onChange={(e) => setSeedInput(e.target.value)}
                placeholder="1234567"
                className="flex-1 rounded-lg bg-surface-light px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-cyan-beat"
              />
              <button
                onClick={startWithSeed}
                disabled={!seedInput || isNaN(parseInt(seedInput, 10))}
                className="rounded-lg bg-violet-wave px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-wave/80 disabled:opacity-50"
              >
                Go
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Results screen
  if (mode === "results" && lastScore) {
    const gradeColors: Record<string, string> = {
      S: "text-lime-drop",
      A: "text-cyan-beat",
      B: "text-magenta-pulse",
      C: "text-solar-flare",
      D: "text-miss-red",
    };

    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-border bg-surface p-8 text-center"
        >
          <p className="font-mono text-sm text-text-muted">
            {isDaily ? `Daily #${dailyNumber}` : `Seed #${lastSeed}`}
          </p>
          <p className="mt-1 text-sm capitalize text-text-secondary">{difficulty}</p>

          {/* Grade */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="mt-6"
          >
            <span className={`font-display text-7xl font-black ${gradeColors[lastScore.grade] ?? "text-text-primary"}`}>
              {lastScore.grade}
            </span>
          </motion.div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div>
              <p className="font-mono text-2xl font-bold text-text-primary">
                {formatAccuracy(lastScore.accuracy)}
              </p>
              <p className="text-xs text-text-muted">Accuracy</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-text-primary">
                {lastScore.maxCombo}x
              </p>
              <p className="text-xs text-text-muted">Max Combo</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-text-primary">
                {formatScore(lastScore.score)}
              </p>
              <p className="text-xs text-text-muted">Score</p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="mt-6 flex justify-center gap-4 text-sm">
            <span className="text-lime-drop">{lastScore.perfect} Perfect</span>
            <span className="text-cyan-beat">{lastScore.great} Great</span>
            <span className="text-solar-flare">{lastScore.good} Good</span>
            <span className="text-miss-red">{lastScore.miss} Miss</span>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={shareScore}
              className="flex items-center gap-2 rounded-lg bg-cyan-beat px-5 py-2.5 font-heading text-sm font-bold text-void transition-transform hover:scale-105 active:scale-95"
            >
              <Share2 className="size-4" />
              Share Score
            </button>
            <button
              onClick={replay}
              className="flex items-center gap-2 rounded-lg border border-border bg-surface-light px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border"
            >
              <RotateCcw className="size-4" />
              Replay
            </button>
            <button
              onClick={newLevel}
              className="flex items-center gap-2 rounded-lg border border-border bg-surface-light px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border"
            >
              <Zap className="size-4" />
              New Level
            </button>
            <button
              onClick={() => navigate(ROUTES.home)}
              className="flex items-center gap-2 rounded-lg border border-border bg-surface-light px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border"
            >
              <Home className="size-4" />
              Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Gameplay
  return (
    <div className="fixed inset-0 bg-void">
      <GameCanvas
        key={`${currentSeed}-${difficulty}`}
        seed={currentSeed}
        difficulty={difficulty}
        onGameEnd={handleGameEnd}
      />
    </div>
  );
}
