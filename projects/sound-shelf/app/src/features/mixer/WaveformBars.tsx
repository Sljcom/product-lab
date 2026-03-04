interface WaveformBarsProps {
  color?: string;
  className?: string;
  size?: "sm" | "md";
}

function WaveformBars({ color = "#F59E0B", className = "", size = "md" }: WaveformBarsProps) {
  const isSm = size === "sm";
  return (
    <div
      className={`flex items-end gap-0.5 ${className}`}
      aria-hidden="true"
    >
      <span
        className="waveform-bar-1 inline-block w-1 rounded-full"
        style={{
          backgroundColor: color,
          height: "60%",
          minHeight: isSm ? "3px" : "4px",
          maxHeight: isSm ? "12px" : "16px",
        }}
      />
      <span
        className="waveform-bar-2 inline-block w-1 rounded-full"
        style={{
          backgroundColor: color,
          height: "100%",
          minHeight: isSm ? "5px" : "8px",
          maxHeight: isSm ? "16px" : "20px",
        }}
      />
      <span
        className="waveform-bar-3 inline-block w-1 rounded-full"
        style={{
          backgroundColor: color,
          height: "80%",
          minHeight: isSm ? "4px" : "6px",
          maxHeight: isSm ? "14px" : "18px",
        }}
      />
    </div>
  );
}

export default WaveformBars;
