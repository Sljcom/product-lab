import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRecordingStore } from "@/stores/recordingStore";
import { useAuthStore } from "@/stores/authStore";
import { useRecorder } from "./useRecorder";
import { useTranscription } from "./useTranscription";
import RecordButton from "./RecordButton";
import Waveform from "./Waveform";
import ProcessingView from "./ProcessingView";
import { formatDuration } from "@/lib/format";
import { FREE_ENTRIES_PER_WEEK } from "@/lib/constants";

function RecordPage() {
  const navigate = useNavigate();
  const { status, duration, errorMessage, reset } = useRecordingStore();
  const profile = useAuthStore((s) => s.profile);
  const { startRecording, stopRecording } = useRecorder();
  const { processRecording } = useTranscription();

  const isPremium = profile?.subscription_tier === "premium";
  const entriesLeft =
    isPremium
      ? Infinity
      : FREE_ENTRIES_PER_WEEK - (profile?.entries_this_week ?? 0);
  const canRecord = entriesLeft > 0;

  useEffect(() => {
    return () => {
      reset();
    };
  }, [reset]);

  useEffect(() => {
    if (status === "processing") {
      processRecording().then((entry) => {
        if (entry) {
          navigate(`/journal/${entry.id}`);
        }
      });
    }
  }, [status, processRecording, navigate]);

  if (status === "processing") {
    return <ProcessingView />;
  }

  return (
    <div className="flex flex-col items-center">
      <h1 className="mb-2 text-xl font-bold text-gray-900">Record Entry</h1>

      {!canRecord && (
        <div className="mb-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-center">
          <p className="text-sm font-medium text-amber-800">
            You've used all {FREE_ENTRIES_PER_WEEK} free entries this week.
          </p>
          <button
            onClick={() => navigate("/upgrade")}
            className="mt-2 text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Upgrade to Premium for unlimited entries
          </button>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center gap-8">
        <Waveform isActive={status === "recording"} />

        <RecordButton
          isRecording={status === "recording"}
          onStart={() => void startRecording()}
          onStop={stopRecording}
        />

        <div className="text-center">
          {status === "recording" ? (
            <p className="text-2xl font-mono font-bold text-red-600">
              {formatDuration(duration)}
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              Tap to start recording
            </p>
          )}
        </div>

        {status === "recording" && (
          <p className="text-xs text-gray-400">
            Tap the square to stop recording
          </p>
        )}

        {!isPremium && canRecord && (
          <p className="text-xs text-gray-400">
            {entriesLeft} free {entriesLeft === 1 ? "entry" : "entries"} left this week
          </p>
        )}

        {errorMessage && (
          <p className="text-sm text-red-600">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}

export default RecordPage;
