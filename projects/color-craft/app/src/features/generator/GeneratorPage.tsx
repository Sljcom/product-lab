import { RefreshCw, Undo2, Redo2, Eye, Download } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useGenerator } from "./useGenerator";
import ModeToggle from "./ModeToggle";
import TheoryControls from "./TheoryControls";
import MoodInput from "./MoodInput";
import PhotoUpload from "./PhotoUpload";
import Swatch from "./Swatch";
import ColorDetails from "./ColorDetails";
import AccessibilityPanel from "./AccessibilityPanel";
import ExportPanel from "./ExportPanel";

type SidebarTab = "accessibility" | "export";

function GeneratorPage() {
  const {
    colors,
    locks,
    harmony,
    mode,
    colorCount,
    keyword,
    setMode,
    setHarmony,
    setColorCount,
    toggleLock,
    updateColor,
    generate,
    generateFromKeyword,
    loadColors,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useGenerator();

  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("accessibility");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <ModeToggle mode={mode} onChange={setMode} />

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-elevated disabled:opacity-30"
            aria-label="Undo"
          >
            <Undo2 className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo()}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-elevated disabled:opacity-30"
            aria-label="Redo"
          >
            <Redo2 className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            onClick={generate}
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover active:scale-[0.98]"
          >
            <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
            Generate
          </button>
        </div>
      </div>

      {mode === "theory" && (
        <div className="mb-6">
          <TheoryControls
            harmony={harmony}
            colorCount={colorCount}
            onHarmonyChange={setHarmony}
            onColorCountChange={setColorCount}
          />
        </div>
      )}

      {mode === "mood" && (
        <div className="mb-6">
          <MoodInput keyword={keyword} onGenerate={generateFromKeyword} />
        </div>
      )}

      {mode === "photo" && (
        <div className="mb-6">
          <PhotoUpload colorCount={colorCount} onExtract={loadColors} />
        </div>
      )}

      <div className="mb-6 flex gap-2 sm:gap-3">
        {colors.map((color, i) => (
          <Swatch
            key={i}
            hex={color.hex}
            name={color.name}
            locked={locks[i] ?? false}
            onToggleLock={() => toggleLock(i)}
            onColorChange={(hex) => updateColor(i, hex)}
          />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="mb-3 text-sm font-semibold text-text-primary">
            Color Details
          </h2>
          <ColorDetails colors={colors} />
        </div>

        <div className="space-y-4">
          <div className="flex gap-1 rounded-lg border border-border bg-surface-elevated p-0.5">
            <button
              onClick={() => setSidebarTab("accessibility")}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                sidebarTab === "accessibility"
                  ? "bg-surface text-text-primary shadow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
              Accessibility
            </button>
            <button
              onClick={() => setSidebarTab("export")}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                sidebarTab === "export"
                  ? "bg-surface text-text-primary shadow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              Export
            </button>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            {sidebarTab === "accessibility" ? (
              <AccessibilityPanel colors={colors} />
            ) : (
              <ExportPanel colors={colors} />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default GeneratorPage;
