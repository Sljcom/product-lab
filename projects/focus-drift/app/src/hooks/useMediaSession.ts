import { useEffect, useRef } from "react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";

/**
 * Integrates with the browser MediaSession API to provide OS-level
 * playback controls (lock screen, notification bar, media hub, Bluetooth).
 *
 * Shows the active sound mix as metadata and wires play/pause/stop
 * to the mixer store.
 */
export function useMediaSession() {
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const pausedSnapshot = useMixerStore((s) => s.pausedSnapshot);
  const togglePlayPause = useMixerStore((s) => s.togglePlayPause);
  const stopAll = useMixerStore((s) => s.stopAll);

  const handlersSet = useRef(false);

  // Determine playback state
  const activeSounds = SOUND_CATALOG.filter((s) => sounds[s.id]?.active);
  const hasAnythingPlaying = activeSounds.length > 0 || binaural.active;
  const isPaused = !hasAnythingPlaying && pausedSnapshot !== null;

  // Build a description of the current mix
  const soundNames = activeSounds.map((s) => s.name);
  if (binaural.active) {
    const presetLabel =
      binaural.preset.charAt(0).toUpperCase() + binaural.preset.slice(1);
    soundNames.push(`${presetLabel} Binaural`);
  }

  const mixDescription =
    soundNames.length > 0
      ? soundNames.slice(0, 4).join(", ") +
        (soundNames.length > 4 ? ` +${soundNames.length - 4} more` : "")
      : "";

  // Set up action handlers once
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;

    if (handlersSet.current) return;
    handlersSet.current = true;

    const session = navigator.mediaSession;

    session.setActionHandler("play", () => {
      togglePlayPause();
    });

    session.setActionHandler("pause", () => {
      togglePlayPause();
    });

    session.setActionHandler("stop", () => {
      stopAll();
    });
  }, [togglePlayPause, stopAll]);

  // Update metadata when mix changes
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;

    const session = navigator.mediaSession;

    if (hasAnythingPlaying || isPaused) {
      session.metadata = new MediaMetadata({
        title: mixDescription || "FocusDrift",
        artist: "FocusDrift",
        album: isPaused
          ? "Paused"
          : `${activeSounds.length} sound${activeSounds.length !== 1 ? "s" : ""} mixing`,
      });
    } else {
      session.metadata = null;
    }
  }, [mixDescription, hasAnythingPlaying, isPaused, activeSounds.length]);

  // Update playback state
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;

    const session = navigator.mediaSession;

    if (hasAnythingPlaying) {
      session.playbackState = "playing";
    } else if (isPaused) {
      session.playbackState = "paused";
    } else {
      session.playbackState = "none";
    }
  }, [hasAnythingPlaying, isPaused]);
}
