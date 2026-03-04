import { useState } from "react";
import { Download, Film, Loader } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { useUiStore } from "@/stores/ui-store";
import { useBeatStore } from "@/stores/beat-store";
import { renderBeatToWav, downloadBlob } from "@/lib/audio/export";

type ExportDuration = 15 | 30 | 60;

function ExportModal() {
  const { activeModal, closeModal, addToast } = useUiStore();
  const { pattern, kitId, bpm, currentBeatName } = useBeatStore();
  const [isExporting, setIsExporting] = useState(false);
  const [duration, setDuration] = useState<ExportDuration>(15);
  const isOpen = activeModal === "export";

  async function handleExportWav() {
    // Check if pattern has any active steps
    const hasNotes = pattern.some((row) => row.some((cell) => cell));
    if (!hasNotes) {
      addToast("Your beat is empty! Add some notes first.", "info");
      return;
    }

    setIsExporting(true);
    try {
      const secondsPerBeat = 60 / bpm;
      const loopDuration = (16 / 4) * secondsPerBeat; // 16 steps, 4 steps per beat
      const loops = Math.max(1, Math.ceil(duration / loopDuration));

      const wavBlob = await renderBeatToWav(pattern, kitId, bpm, loops);
      const filename = (currentBeatName || "beatdrop-beat").replace(/[^a-zA-Z0-9-_]/g, "_");
      downloadBlob(wavBlob, `${filename}.wav`);
      addToast("Beat exported as WAV!", "success");
      closeModal();
    } catch {
      addToast("Export failed. Try again.", "error");
    } finally {
      setIsExporting(false);
    }
  }

  function handleExportVideo() {
    addToast("Video export coming soon!", "info");
  }

  const durationOptions: ExportDuration[] = [15, 30, 60];

  return (
    <Modal open={isOpen} onClose={closeModal} title="Export Beat" size="sm">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-text-muted">
          Choose your export format. Free tier includes a subtle BeatDrop tag.
        </p>

        {/* Duration selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">Duration:</span>
          <div className="flex gap-1">
            {durationOptions.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] transition-colors ${
                  duration === d
                    ? "bg-violet/15 text-violet"
                    : "text-text-muted hover:text-text-body bg-bg-elevated"
                }`}
              >
                {d}s
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleExportWav}
          disabled={isExporting}
          className="flex items-center gap-3 p-4 rounded-[var(--radius-md)] border border-border bg-bg-elevated hover:border-violet transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExporting ? (
            <Loader className="size-5 text-violet shrink-0 animate-spin" />
          ) : (
            <Download className="size-5 text-violet shrink-0" />
          )}
          <div>
            <p className="text-sm font-medium text-text-bright">
              {isExporting ? "Rendering..." : "WAV Audio"}
            </p>
            <p className="text-xs text-text-muted">
              {duration}-second loop, high quality
            </p>
          </div>
        </button>

        <button
          onClick={handleExportVideo}
          disabled={isExporting}
          className="flex items-center gap-3 p-4 rounded-[var(--radius-md)] border border-border bg-bg-elevated hover:border-pink transition-colors text-left disabled:opacity-50"
        >
          <Film className="size-5 text-pink shrink-0" />
          <div>
            <p className="text-sm font-medium text-text-bright">
              Video Clip (TikTok/Reels)
            </p>
            <p className="text-xs text-text-muted">
              Animated grid visualization with audio (coming soon)
            </p>
          </div>
        </button>

        <div className="mt-1 flex justify-end">
          <Button variant="ghost" size="sm" onClick={closeModal} disabled={isExporting}>
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ExportModal;
