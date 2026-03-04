import { useEffect, useCallback, useRef } from "react";
import * as engine from "@/lib/audio/engine";
import { useBeatStore } from "@/stores/beat-store";

export function useAudioEngine() {
  const {
    pattern,
    bpm,
    kitId,
    playbackState,
    trackMuted,
    trackSolo,
    masterVolume,
    setCurrentStep,
    setPlaybackState,
  } = useBeatStore();

  const patternRef = useRef(pattern);
  patternRef.current = pattern;

  // Load kit when it changes
  useEffect(() => {
    engine.loadKit(kitId).catch(() => {
      // Kit loading failed — will use fallback
    });
  }, [kitId]);

  // Sync BPM
  useEffect(() => {
    engine.setBpm(bpm);
  }, [bpm]);

  // Sync master volume
  useEffect(() => {
    engine.setMasterVolume(masterVolume);
  }, [masterVolume]);

  // Sync track mute/solo
  useEffect(() => {
    for (let i = 0; i < trackMuted.length; i++) {
      const isMuted =
        trackMuted[i] || (trackSolo !== null && trackSolo !== i);
      engine.setTrackVolume(i, isMuted ? -Infinity : 0);
    }
  }, [trackMuted, trackSolo]);

  // Schedule pattern and manage playback
  useEffect(() => {
    if (playbackState === "playing") {
      engine.schedulePattern(patternRef.current, (step) => {
        setCurrentStep(step);
      });
      engine.play();
    } else if (playbackState === "paused") {
      engine.pause();
    } else {
      engine.stop();
      setCurrentStep(-1);
    }
  }, [playbackState, setCurrentStep]);

  // Re-schedule when pattern changes during playback
  useEffect(() => {
    if (playbackState === "playing") {
      engine.schedulePattern(patternRef.current, (step) => {
        setCurrentStep(step);
      });
    }
  }, [pattern, playbackState, setCurrentStep]);

  const handlePlay = useCallback(async () => {
    await engine.initAudio();
    await engine.loadKit(kitId);
    setPlaybackState("playing");
  }, [kitId, setPlaybackState]);

  const handlePause = useCallback(() => {
    setPlaybackState("paused");
  }, [setPlaybackState]);

  const handleStop = useCallback(() => {
    setPlaybackState("stopped");
  }, [setPlaybackState]);

  // Cleanup
  useEffect(() => {
    return () => {
      engine.disposeAll();
    };
  }, []);

  return { handlePlay, handlePause, handleStop };
}
