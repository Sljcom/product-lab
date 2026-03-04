import { useRef, useCallback } from "react";
import { SOUND_CATALOG } from "@/lib/sounds";
import { getGeneratedBuffer } from "@/lib/audio";

const PREVIEW_VOLUME = 0.25;
const PREVIEW_DURATION = 2000; // ms
const PREVIEW_FADE_IN = 0.1; // seconds
const PREVIEW_FADE_OUT = 0.4; // seconds
const HOVER_DELAY = 500; // ms before preview starts

interface PreviewState {
  source: AudioBufferSourceNode;
  gain: GainNode;
  stopTimer: ReturnType<typeof setTimeout>;
}

/**
 * Provides a lightweight sound preview system.
 * On hover (500ms delay) or long-press, plays a brief 2-second preview
 * of a sound at low volume, then fades out. Does not interfere with
 * the main mixer audio engine — uses its own AudioContext.
 */
export function useSoundPreview() {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferCacheRef = useRef<Map<string, AudioBuffer>>(new Map());
  const previewRef = useRef<PreviewState | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getContext = useCallback(() => {
    if (!ctxRef.current || ctxRef.current.state === "closed") {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const getBuffer = useCallback(
    async (soundId: string): Promise<AudioBuffer | null> => {
      if (bufferCacheRef.current.has(soundId)) {
        return bufferCacheRef.current.get(soundId) ?? null;
      }

      const ctx = getContext();
      const sound = SOUND_CATALOG.find((s) => s.id === soundId);
      if (!sound) return null;

      // Try MP3 first
      try {
        const response = await fetch(sound.filePath);
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
          bufferCacheRef.current.set(soundId, audioBuffer);
          return audioBuffer;
        }
      } catch {
        // Fall through to generated
      }

      // Fall back to programmatic generation
      const generated = getGeneratedBuffer(ctx, soundId);
      if (generated) {
        bufferCacheRef.current.set(soundId, generated);
        return generated;
      }

      return null;
    },
    [getContext]
  );

  const stopPreview = useCallback(() => {
    // Clear any pending hover timer
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }

    const preview = previewRef.current;
    if (!preview) return;

    const ctx = ctxRef.current;
    if (ctx) {
      // Fade out quickly
      preview.gain.gain.cancelScheduledValues(ctx.currentTime);
      preview.gain.gain.setTargetAtTime(0, ctx.currentTime, PREVIEW_FADE_OUT / 4);

      clearTimeout(preview.stopTimer);
      setTimeout(() => {
        try {
          preview.source.stop();
          preview.source.disconnect();
          preview.gain.disconnect();
        } catch {
          // Already stopped
        }
      }, PREVIEW_FADE_OUT * 1000 + 50);
    } else {
      clearTimeout(preview.stopTimer);
      try {
        preview.source.stop();
        preview.source.disconnect();
        preview.gain.disconnect();
      } catch {
        // Already stopped
      }
    }

    previewRef.current = null;
  }, []);

  const startPreview = useCallback(
    async (soundId: string) => {
      // Stop any existing preview
      stopPreview();

      const ctx = getContext();
      const buffer = await getBuffer(soundId);
      if (!buffer) return;

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(PREVIEW_VOLUME, ctx.currentTime + PREVIEW_FADE_IN);

      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);

      // Schedule fade-out and stop after PREVIEW_DURATION
      const fadeOutTime = PREVIEW_DURATION / 1000 - PREVIEW_FADE_OUT;
      if (fadeOutTime > 0) {
        gain.gain.setValueAtTime(PREVIEW_VOLUME, ctx.currentTime + fadeOutTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + PREVIEW_DURATION / 1000);
      }

      const stopTimer = setTimeout(() => {
        try {
          source.stop();
          source.disconnect();
          gain.disconnect();
        } catch {
          // Already stopped
        }
        previewRef.current = null;
      }, PREVIEW_DURATION + 100);

      previewRef.current = { source, gain, stopTimer };
    },
    [getContext, getBuffer, stopPreview]
  );

  /** Call on mouseenter / touchstart — starts preview after HOVER_DELAY */
  const schedulePreview = useCallback(
    (soundId: string) => {
      // Clear any existing timer
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }

      hoverTimerRef.current = setTimeout(() => {
        hoverTimerRef.current = null;
        startPreview(soundId);
      }, HOVER_DELAY);
    },
    [startPreview]
  );

  /** Call on mouseleave / touchend — cancels pending or stops active preview */
  const cancelPreview = useCallback(() => {
    stopPreview();
  }, [stopPreview]);

  return { schedulePreview, cancelPreview };
}
