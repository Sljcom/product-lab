import { motion } from "framer-motion";
import StepGrid from "./StepGrid";
import PlaybackControls from "./PlaybackControls";
import KitSelector from "./KitSelector";
import Toolbar from "./Toolbar";
import SaveModal from "./SaveModal";
import ExportModal from "./ExportModal";

function EditorPage() {
  return (
    <motion.div
      className="mx-auto max-w-4xl px-4 py-6 sm:py-8"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Top bar: kit selector + toolbar */}
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <KitSelector />
        <Toolbar />
      </div>

      {/* Step sequencer grid */}
      <div className="mb-4">
        <StepGrid />
      </div>

      {/* Playback controls */}
      <PlaybackControls />

      {/* Modals */}
      <SaveModal />
      <ExportModal />
    </motion.div>
  );
}

export default EditorPage;
