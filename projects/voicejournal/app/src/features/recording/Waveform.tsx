import clsx from "clsx";

interface WaveformProps {
  isActive: boolean;
}

function Waveform({ isActive }: WaveformProps) {
  return (
    <div className="flex items-center justify-center gap-1" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className={clsx(
            "w-1 rounded-full bg-indigo-400 transition-all",
            isActive ? "animate-pulse" : "h-1"
          )}
          style={
            isActive
              ? {
                  height: `${Math.random() * 32 + 8}px`,
                  animationDelay: `${i * 50}ms`,
                  animationDuration: `${400 + Math.random() * 400}ms`,
                }
              : { height: "4px" }
          }
        />
      ))}
    </div>
  );
}

export default Waveform;
