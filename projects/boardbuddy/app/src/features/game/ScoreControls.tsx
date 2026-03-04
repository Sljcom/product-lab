import clsx from "clsx";

interface ScoreControlsProps {
  pointIncrement: number;
  onAddPoints: (value: number) => void;
}

const QUICK_VALUES = [1, 5, 10, 25];

function ScoreControls({ pointIncrement, onAddPoints }: ScoreControlsProps) {
  const values = QUICK_VALUES.includes(pointIncrement)
    ? QUICK_VALUES
    : [pointIncrement, ...QUICK_VALUES.filter((v) => v !== pointIncrement)];

  return (
    <div className="flex flex-wrap gap-2">
      {values.map((value) => (
        <button
          key={value}
          onClick={() => onAddPoints(value)}
          className={clsx(
            "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
            value === pointIncrement
              ? "bg-indigo-500 text-white hover:bg-indigo-600"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          )}
        >
          +{value}
        </button>
      ))}
    </div>
  );
}

export default ScoreControls;
