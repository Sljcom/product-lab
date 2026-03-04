import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Card from "@/components/Card";
import { useGameStore } from "@/store/gameStore";
import type { GameSettings } from "@/types/game";

const ROUND_OPTIONS = [3, 5, 7];
const TIMER_OPTIONS = [
  { value: 30, label: "30s" },
  { value: 60, label: "60s" },
  { value: 90, label: "90s" },
];

function CreateRoom() {
  const navigate = useNavigate();
  const createRoom = useGameStore((s) => s.createRoom);

  const [name, setName] = useState("");
  const [rounds, setRounds] = useState(5);
  const [timer, setTimer] = useState(60);
  const [familyFriendly, setFamilyFriendly] = useState(false);

  const handleCreate = () => {
    if (!name.trim()) return;
    const settings: GameSettings = {
      rounds,
      submissionTimer: timer,
      familyFriendly,
    };
    createRoom(name.trim(), settings);
    const code = useGameStore.getState().roomCode;
    navigate(`/room/${code}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 space-y-5">
        <h2 className="font-heading text-xl font-bold flex items-center gap-2">
          <Plus className="size-5 text-violet-400" />
          Create a Room
        </h2>

        <Input
          label="Your Name"
          placeholder="Enter your display name"
          maxLength={20}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-lavender">Rounds</label>
          <div className="flex gap-2">
            {ROUND_OPTIONS.map((n) => (
              <button
                key={n}
                onClick={() => setRounds(n)}
                className={`flex-1 rounded-[var(--radius-btn)] py-2 text-sm font-medium transition-all
                  ${rounds === n
                    ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                    : "bg-charcoal border border-slate-soft text-lavender hover:border-violet-400/40"
                  }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-lavender">Submission Timer</label>
          <div className="flex gap-2">
            {TIMER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setTimer(opt.value)}
                className={`flex-1 rounded-[var(--radius-btn)] py-2 text-sm font-medium transition-all
                  ${timer === opt.value
                    ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                    : "bg-charcoal border border-slate-soft text-lavender hover:border-violet-400/40"
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={familyFriendly}
            onChange={(e) => setFamilyFriendly(e.target.checked)}
            className="h-4 w-4 rounded border-slate-soft bg-charcoal text-violet-500 focus:ring-violet-400"
          />
          <span className="text-sm text-lavender">Family-friendly mode</span>
        </label>

        <Button
          size="lg"
          className="w-full"
          onClick={handleCreate}
          disabled={!name.trim()}
        >
          Create Room
        </Button>
      </Card>
    </motion.div>
  );
}

export default CreateRoom;
