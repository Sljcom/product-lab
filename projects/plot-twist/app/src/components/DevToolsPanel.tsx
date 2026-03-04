import { useState } from "react";
import { useGameStore } from "@/store/gameStore";

function DevToolsPanel() {
  const [open, setOpen] = useState(false);
  const roomCode = useGameStore((s) => s.roomCode);
  const phase = useGameStore((s) => s.phase);
  const players = useGameStore((s) => s.players);
  const playerId = useGameStore((s) => s.playerId);
  const currentRound = useGameStore((s) => s.currentRound);

  if (import.meta.env.PROD) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[999]">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full bg-violet-500 px-3 py-1.5 text-xs font-mono text-white shadow-lg hover:bg-violet-400 transition-colors"
      >
        {open ? "Close" : "Dev"}
      </button>

      {open && (
        <div className="absolute bottom-10 right-0 w-72 rounded-lg border border-slate-soft bg-charcoal p-3 shadow-xl text-xs">
          <h4 className="font-mono font-bold text-violet-400 mb-2">DevTools</h4>
          <div className="space-y-1 font-mono text-lavender">
            <p>Room: <span className="text-slate-50">{roomCode || "—"}</span></p>
            <p>Phase: <span className="text-slate-50">{phase}</span></p>
            <p>Round: <span className="text-slate-50">{currentRound}</span></p>
            <p>Players: <span className="text-slate-50">{players.length}</span></p>
            <p>My ID: <span className="text-slate-50 break-all">{playerId.slice(0, 8)}...</span></p>
            <hr className="border-slate-soft my-2" />
            <p className="text-lavender/60">
              Supabase URL: {import.meta.env.VITE_SUPABASE_URL || "not set"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default DevToolsPanel;
