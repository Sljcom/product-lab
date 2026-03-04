import { Save, Download, Share2, Users, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBeatStore } from "@/stores/beat-store";
import { useUiStore } from "@/stores/ui-store";

function Toolbar() {
  const { isDirty, currentBeatName, clearPattern, newBeat } = useBeatStore();
  const { openModal } = useUiStore();
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
      {currentBeatName && (
        <span className="text-sm text-text-muted mr-1 hidden sm:inline truncate max-w-[150px]">
          {currentBeatName}
          {isDirty && <span className="text-warning ml-1">*</span>}
        </span>
      )}

      <button
        onClick={newBeat}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
        title="New beat"
      >
        <Plus className="size-4" />
      </button>

      <button
        onClick={() => openModal("save")}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
        title="Save"
      >
        <Save className="size-4" />
      </button>

      <button
        onClick={() => openModal("export")}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
        title="Export"
      >
        <Download className="size-4" />
      </button>

      <button
        onClick={() => {
          // Copy shareable link
          void navigator.clipboard.writeText(window.location.href);
        }}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
        title="Share"
      >
        <Share2 className="size-4" />
      </button>

      <button
        onClick={() => navigate("/jam")}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-text-body hover:bg-bg-elevated transition-colors"
        title="Jam rooms"
      >
        <Users className="size-4" />
      </button>

      <button
        onClick={clearPattern}
        className="p-2 rounded-[var(--radius-sm)] text-text-muted hover:text-error/80 hover:bg-bg-elevated transition-colors"
        title="Clear pattern"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}

export default Toolbar;
