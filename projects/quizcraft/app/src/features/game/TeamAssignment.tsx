import { useState } from "react";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { getInitials } from "@/lib/utils";
import type { PlayerState } from "@/types/game";

interface TeamAssignmentProps {
  players: PlayerState[];
  onAssign: (assignments: Record<string, string>) => void;
}

const TEAM_COLORS = [
  "bg-red-100 text-red-700 border-red-300",
  "bg-blue-100 text-blue-700 border-blue-300",
  "bg-green-100 text-green-700 border-green-300",
  "bg-yellow-100 text-yellow-700 border-yellow-300",
  "bg-purple-100 text-purple-700 border-purple-300",
  "bg-orange-100 text-orange-700 border-orange-300",
  "bg-pink-100 text-pink-700 border-pink-300",
  "bg-teal-100 text-teal-700 border-teal-300",
] as const;

function TeamAssignment({ players, onAssign }: TeamAssignmentProps) {
  const [teamCount, setTeamCount] = useState(2);
  const [teamNames, setTeamNames] = useState<string[]>(() =>
    Array.from({ length: 10 }, (_, i) => `Team ${i + 1}`)
  );
  const [assignments, setAssignments] = useState<Record<string, string>>({});

  function handleTeamNameChange(index: number, name: string) {
    setTeamNames((prev) => {
      const next = [...prev];
      next[index] = name;
      return next;
    });
  }

  function assignPlayerToTeam(playerId: string, teamName: string) {
    setAssignments((prev) => ({ ...prev, [playerId]: teamName }));
  }

  function autoAssign() {
    const newAssignments: Record<string, string> = {};
    players.forEach((player, i) => {
      const teamIndex = i % teamCount;
      const name = teamNames[teamIndex] ?? `Team ${teamIndex + 1}`;
      newAssignments[player.id] = name;
    });
    setAssignments(newAssignments);
  }

  function handleConfirm() {
    onAssign(assignments);
  }

  const activeTeams = teamNames.slice(0, teamCount);
  const allAssigned = players.every((p) => assignments[p.id]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Number of teams
        </label>
        <div className="flex gap-2">
          {[2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              onClick={() => setTeamCount(n)}
              className={clsx(
                "flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                teamCount === n
                  ? "bg-violet-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {activeTeams.map((name, i) => (
          <div key={i}>
            <Input
              label={`Team ${i + 1} name`}
              value={name}
              onChange={(e) => handleTeamNameChange(i, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-700">Assign players</h3>
          <Button size="sm" variant="ghost" onClick={autoAssign}>
            Auto-assign
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                  {getInitials(player.displayName)}
                </div>
                <span className="text-sm font-medium text-gray-800">
                  {player.displayName}
                </span>
              </div>
              <div className="flex gap-1">
                {activeTeams.map((teamName, idx) => (
                  <button
                    key={idx}
                    onClick={() => assignPlayerToTeam(player.id, teamName)}
                    className={clsx(
                      "rounded-md border px-2 py-1 text-xs font-medium transition-colors",
                      assignments[player.id] === teamName
                        ? TEAM_COLORS[idx % TEAM_COLORS.length]
                        : "border-gray-200 bg-white text-gray-400 hover:bg-gray-50"
                    )}
                  >
                    {teamName}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button onClick={handleConfirm} disabled={!allAssigned}>
        {allAssigned ? "Confirm Teams" : "Assign all players first"}
      </Button>
    </div>
  );
}

export default TeamAssignment;
