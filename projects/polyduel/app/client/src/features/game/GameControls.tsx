import clsx from "clsx";
import { useGameState } from "./useGameState";

export function GameControls() {
  const phase = useGameState((s) => s.phase);

  if (phase !== "playing") return null;

  const handleAction = (action: string) => {
    const state = useGameState.getState();
    switch (action) {
      case "left":
        state.moveLeft();
        break;
      case "right":
        state.moveRight();
        break;
      case "rotateCW":
        state.rotateCW();
        break;
      case "softDrop":
        state.softDrop();
        break;
      case "hardDrop":
        state.hardDrop();
        break;
      case "hold":
        state.holdPiece();
        break;
    }
  };

  return (
    <div className="flex md:hidden flex-col items-center gap-2 mt-3">
      <div className="flex gap-2 items-center">
        <ControlButton label="Hold" onPress={() => handleAction("hold")} small />
        <ControlButton label="Rotate" onPress={() => handleAction("rotateCW")} />
        <ControlButton label="Drop" onPress={() => handleAction("hardDrop")} small />
      </div>
      <div className="flex gap-2 items-center">
        <ControlButton label="Left" onPress={() => handleAction("left")} />
        <ControlButton label="Down" onPress={() => handleAction("softDrop")} />
        <ControlButton label="Right" onPress={() => handleAction("right")} />
      </div>
    </div>
  );
}

interface ControlButtonProps {
  label: string;
  onPress: () => void;
  small?: boolean;
}

function ControlButton({ label, onPress, small = false }: ControlButtonProps) {
  return (
    <button
      onPointerDown={(e) => {
        e.preventDefault();
        onPress();
      }}
      className={clsx(
        "bg-bg-card border border-border rounded-lg font-bold select-none",
        "active:bg-border active:scale-95 transition-transform",
        small ? "px-3 py-2 text-xs" : "px-5 py-3 text-sm"
      )}
    >
      {label}
    </button>
  );
}
