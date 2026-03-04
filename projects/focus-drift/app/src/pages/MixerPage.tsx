import { useEffect, useCallback, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, X, Keyboard } from "lucide-react";
import SoundGrid from "@/components/mixer/SoundGrid";
import BinauralBar from "@/components/mixer/BinauralBar";
import ActiveMixBar from "@/components/mixer/ActiveMixBar";
import SoundSuggestions from "@/components/mixer/SoundSuggestions";
import MasterVolume from "@/components/mixer/MasterVolume";
import ScenePresets, { SCENE_PRESETS } from "@/components/mixer/ScenePresets";
import AudioVisualizer from "@/components/mixer/AudioVisualizer";
import PomodoroTimer from "@/components/timer/PomodoroTimer";
import SleepTimer from "@/components/timer/SleepTimer";
import BreathingExercise from "@/components/timer/BreathingExercise";
import KeyboardShortcutsModal from "@/components/mixer/KeyboardShortcutsModal";
import OnboardingOverlay from "@/components/mixer/OnboardingOverlay";
import MobileToolsPanel from "@/components/mixer/MobileToolsPanel";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { useAmbientColor } from "@/hooks/useAmbientColor";
import { useMixerStore } from "@/stores/mixerStore";
import { decodeMixFromUrl } from "@/lib/shareUrl";

function MixerPage() {
  const { resumeContext } = useAudioEngine();
  const ambientGradient = useAmbientColor();
  const togglePlayPause = useMixerStore((s) => s.togglePlayPause);
  const muteAll = useMixerStore((s) => s.muteAll);
  const stopAll = useMixerStore((s) => s.stopAll);
  const setMasterVolume = useMixerStore((s) => s.setMasterVolume);
  const masterVolume = useMixerStore((s) => s.masterVolume);
  const loadSharedMix = useMixerStore((s) => s.loadSharedMix);
  const loadScenePreset = useMixerStore((s) => s.loadScenePreset);
  const randomizeMix = useMixerStore((s) => s.randomizeMix);
  const toggleBinaural = useMixerStore((s) => s.toggleBinaural);
  const undoMix = useMixerStore((s) => s.undoMix);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const sharedLoaded = useRef(false);

  // Parse shared mix or scene preset from URL on mount
  useEffect(() => {
    if (sharedLoaded.current) return undefined;

    // Check for scene preset param (e.g., ?scene=rainy-cafe)
    const params = new URLSearchParams(location.search);
    const sceneId = params.get("scene");
    if (sceneId) {
      const scene = SCENE_PRESETS.find((s) => s.id === sceneId);
      if (scene) {
        sharedLoaded.current = true;
        loadScenePreset(scene.sounds, scene.binaural);
        setBannerMessage(`${scene.name} loaded. Click any sound to start playing.`);
        navigate("/mix", { replace: true });
        const timer = setTimeout(() => setBannerMessage(null), 5000);
        return () => clearTimeout(timer);
      }
    }

    // Check for shared mix params (e.g., ?s=rain:60,cafe:20)
    const decoded = decodeMixFromUrl(location.search);
    if (!decoded) return undefined;

    sharedLoaded.current = true;
    loadSharedMix(decoded);
    setBannerMessage("Shared soundscape loaded. Click any sound to start playing.");
    navigate("/mix", { replace: true });
    const timer = setTimeout(() => setBannerMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [location.search, loadSharedMix, loadScenePreset, navigate]);

  useEffect(() => {
    const handler = () => resumeContext();
    document.addEventListener("click", handler, { once: true });
    return () => document.removeEventListener("click", handler);
  }, [resumeContext]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // Ctrl+Z / Cmd+Z: Undo last mix change
      if (e.key === "z" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
        e.preventDefault();
        undoMix();
        return;
      }

      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePlayPause();
          break;
        case "m":
        case "M":
          if (masterVolume > 0) {
            muteAll();
          } else {
            setMasterVolume(0.7);
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          setMasterVolume(Math.min(1, masterVolume + 0.05));
          break;
        case "ArrowDown":
          e.preventDefault();
          setMasterVolume(Math.max(0, masterVolume - 0.05));
          break;
        case "Escape":
          stopAll();
          break;
        case "b":
        case "B":
          toggleBinaural();
          break;
        case "r":
        case "R":
          randomizeMix();
          break;
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6": {
          const sceneIndex = parseInt(e.key, 10) - 1;
          const scene = SCENE_PRESETS[sceneIndex];
          if (scene) {
            loadScenePreset(scene.sounds, scene.binaural);
          }
          break;
        }
        case "?":
          setShowShortcuts((v) => !v);
          break;
        case "/": {
          e.preventDefault();
          const searchInput = document.querySelector<HTMLInputElement>('input[aria-label="Search sounds by name"]');
          searchInput?.focus();
          break;
        }
      }
    },
    [togglePlayPause, muteAll, stopAll, setMasterVolume, masterVolume, toggleBinaural, randomizeMix, loadScenePreset, undoMix]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      {/* Ambient color overlay — subtle background tint based on active sounds */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 transition-[background] duration-1000 ease-in-out"
        style={{ background: ambientGradient ?? "transparent" }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-4 py-6">
      <AnimatePresence>
        {bannerMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mb-4 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 dark:border-[#2DD4A8]/20 dark:bg-[#2DD4A8]/5"
          >
            <Link2 className="size-4 shrink-0 text-primary dark:text-[#2DD4A8]" />
            <p className="flex-1 text-sm text-text-primary dark:text-[#EDEDEF]">
              {bannerMessage}
            </p>
            <button
              onClick={() => setBannerMessage(null)}
              className="shrink-0 text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              aria-label="Dismiss notification"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left: Sound controls */}
        <div className="flex-1 space-y-4">
          <BinauralBar />
          <ActiveMixBar />
          <SoundSuggestions />
          <AudioVisualizer className="h-16 rounded-xl" />
          <SoundGrid />
          <MasterVolume />
        </div>

        {/* Right: Timer + Scenes sidebar */}
        <div className="w-full lg:w-72">
          <div className="sticky top-20 space-y-4">
            <div id="pomodoro-section">
              <PomodoroTimer />
            </div>
            <div id="sleep-section">
              <SleepTimer />
            </div>
            <div id="breathing-section">
              <BreathingExercise />
            </div>
            <ScenePresets />
          </div>
        </div>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-1 gap-y-1.5 text-xs text-text-muted dark:text-[#9CA3AF]">
        <span className="rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">Space</span>
        {" "}Pause{" "}
        <span className="ml-2 rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">M</span>
        {" "}Mute{" "}
        <span className="ml-2 rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">1-6</span>
        {" "}Scenes{" "}
        <span className="ml-2 rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">&uarr;&darr;</span>
        {" "}Volume{" "}
        <span className="ml-2 rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">/</span>
        {" "}Search{" "}
        <span className="ml-2 rounded border border-border px-1.5 py-0.5 font-mono dark:border-[#2E2E36]">Ctrl+Z</span>
        {" "}Undo
        <button
          onClick={() => setShowShortcuts(true)}
          className="ml-2 inline-flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-text-muted transition-colors hover:border-primary/40 hover:text-text-secondary dark:border-[#2E2E36] dark:hover:border-[#2DD4A8]/40 dark:hover:text-[#EDEDEF]"
          aria-label="View all keyboard shortcuts"
        >
          <Keyboard className="size-3" />
          <span className="font-mono">?</span>
        </button>
      </div>
    </div>

    <KeyboardShortcutsModal
      open={showShortcuts}
      onClose={() => setShowShortcuts(false)}
    />
    <OnboardingOverlay />
    <MobileToolsPanel />
    </>
  );
}

export default MixerPage;
