import clsx from "clsx";
import { Mic, Square } from "lucide-react";

interface RecordButtonProps {
  isRecording: boolean;
  onStart: () => void;
  onStop: () => void;
}

function RecordButton({ isRecording, onStart, onStop }: RecordButtonProps) {
  return (
    <button
      onClick={isRecording ? onStop : onStart}
      className={clsx(
        "relative flex size-24 items-center justify-center rounded-full transition-all",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-4",
        isRecording
          ? "bg-red-500 hover:bg-red-600 focus-visible:ring-red-300"
          : "bg-indigo-600 hover:bg-indigo-700 focus-visible:ring-indigo-300"
      )}
      aria-label={isRecording ? "Stop recording" : "Start recording"}
    >
      {isRecording && (
        <span className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-20" />
      )}
      {isRecording ? (
        <Square className="size-8 text-white" fill="white" />
      ) : (
        <Mic className="size-8 text-white" />
      )}
    </button>
  );
}

export default RecordButton;
