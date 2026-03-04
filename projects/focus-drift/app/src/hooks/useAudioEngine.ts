import { useEffect, useRef, useCallback } from "react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { BINAURAL_PRESETS } from "@/types";
import { getGeneratedBuffer } from "@/lib/audio";

interface AudioNode {
  source: AudioBufferSourceNode;
  gain: GainNode;
  buffer: AudioBuffer;
  fadeOutTimer?: ReturnType<typeof setTimeout>;
}

// Fade duration in seconds for smooth transitions
const FADE_DURATION = 0.15;

// Shared analyser node reference — accessible outside React for the visualizer
let sharedAnalyser: AnalyserNode | null = null;

export function getAnalyserNode(): AnalyserNode | null {
  return sharedAnalyser;
}

export function useAudioEngine() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const nodesRef = useRef<Map<string, AudioNode>>(new Map());
  const buffersRef = useRef<Map<string, AudioBuffer>>(new Map());
  const binauralRef = useRef<{
    leftOsc: OscillatorNode;
    rightOsc: OscillatorNode;
    leftPan: StereoPannerNode;
    rightPan: StereoPannerNode;
    gain: GainNode;
  } | null>(null);

  const sounds = useMixerStore((s) => s.sounds);
  const masterVolume = useMixerStore((s) => s.masterVolume);
  const binaural = useMixerStore((s) => s.binaural);

  const getContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
      masterGainRef.current = ctxRef.current.createGain();

      // Create analyser node for audio visualization
      const analyser = ctxRef.current.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;
      sharedAnalyser = analyser;

      // Route: masterGain -> analyser -> destination
      masterGainRef.current.connect(analyser);
      analyser.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const loadBuffer = useCallback(
    async (soundId: string, filePath: string): Promise<AudioBuffer | null> => {
      if (buffersRef.current.has(soundId)) {
        return buffersRef.current.get(soundId) ?? null;
      }

      const ctx = getContext();

      // Try loading the MP3 file first
      try {
        const response = await fetch(filePath);
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
          buffersRef.current.set(soundId, audioBuffer);
          return audioBuffer;
        }
      } catch {
        // File not available, fall through to generated audio
      }

      // Fall back to programmatic sound generation
      const generated = getGeneratedBuffer(ctx, soundId);
      if (generated) {
        buffersRef.current.set(soundId, generated);
        return generated;
      }

      return null;
    },
    [getContext]
  );

  const startSound = useCallback(
    async (soundId: string) => {
      const sound = SOUND_CATALOG.find((s) => s.id === soundId);
      if (!sound) return;

      const ctx = getContext();
      const master = masterGainRef.current;
      if (!master) return;

      // If a fade-out is in progress for this sound, cancel it and reuse the node
      const existing = nodesRef.current.get(soundId);
      if (existing) {
        if (existing.fadeOutTimer) {
          clearTimeout(existing.fadeOutTimer);
          existing.fadeOutTimer = undefined;
          // Cancel the fade-out ramp and fade back in
          const soundState = useMixerStore.getState().sounds[soundId];
          const targetVolume = (soundState?.volume ?? 0.5) * useMixerStore.getState().masterVolume;
          existing.gain.gain.cancelScheduledValues(ctx.currentTime);
          existing.gain.gain.setTargetAtTime(targetVolume, ctx.currentTime, FADE_DURATION / 3);
        }
        return;
      }

      const buffer = await loadBuffer(soundId, sound.filePath);
      if (!buffer) return;

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const gain = ctx.createGain();
      const soundState = useMixerStore.getState().sounds[soundId];
      const targetVolume = (soundState?.volume ?? 0.5) * useMixerStore.getState().masterVolume;

      // Start at silence and fade in
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(targetVolume, ctx.currentTime + FADE_DURATION);

      source.connect(gain);
      gain.connect(master);
      source.start(0);

      nodesRef.current.set(soundId, { source, gain, buffer });
    },
    [getContext, loadBuffer]
  );

  const stopSound = useCallback((soundId: string) => {
    const node = nodesRef.current.get(soundId);
    if (!node) return;

    // If already fading out, don't start another fade
    if (node.fadeOutTimer) return;

    const ctx = ctxRef.current;
    if (!ctx) {
      // No context — just stop immediately
      node.source.stop();
      node.source.disconnect();
      node.gain.disconnect();
      nodesRef.current.delete(soundId);
      return;
    }

    // Fade out smoothly, then stop and disconnect
    node.gain.gain.cancelScheduledValues(ctx.currentTime);
    node.gain.gain.setTargetAtTime(0, ctx.currentTime, FADE_DURATION / 3);

    node.fadeOutTimer = setTimeout(() => {
      node.source.stop();
      node.source.disconnect();
      node.gain.disconnect();
      nodesRef.current.delete(soundId);
    }, FADE_DURATION * 1000 + 50);
  }, []);

  // Sync active sounds
  useEffect(() => {
    for (const [id, state] of Object.entries(sounds)) {
      const isPlaying = nodesRef.current.has(id);
      if (state.active && !isPlaying) {
        startSound(id);
      } else if (!state.active && isPlaying) {
        stopSound(id);
      }
    }
  }, [sounds, startSound, stopSound]);

  // Sync volumes (individual + master)
  useEffect(() => {
    for (const [id, state] of Object.entries(sounds)) {
      const node = nodesRef.current.get(id);
      if (node && state.active) {
        node.gain.gain.setTargetAtTime(state.volume * masterVolume, node.gain.context.currentTime, 0.05);
      }
    }
  }, [sounds, masterVolume]);

  // Sync binaural volume (user-adjustable volume + master volume)
  useEffect(() => {
    if (binauralRef.current && binaural.active) {
      const binauralVol = (binaural.volume ?? 0.3) * masterVolume;
      binauralRef.current.gain.gain.setTargetAtTime(binauralVol, binauralRef.current.gain.context.currentTime, 0.05);
    }
  }, [binaural.volume, binaural.active, masterVolume]);

  // Binaural beats
  useEffect(() => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;

    if (binaural.active && ctx && master) {
      // Stop existing immediately (it's a preset switch, not a user-facing toggle)
      if (binauralRef.current) {
        binauralRef.current.leftOsc.stop();
        binauralRef.current.rightOsc.stop();
        binauralRef.current.gain.disconnect();
        binauralRef.current = null;
      }

      const preset = BINAURAL_PRESETS[binaural.preset];
      const gain = ctx.createGain();

      // Fade in from silence — use user-adjustable binaural volume scaled by master
      const binauralVol = (binaural.volume ?? 0.3) * masterVolume;
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(binauralVol, ctx.currentTime + FADE_DURATION);

      const leftOsc = ctx.createOscillator();
      leftOsc.type = "sine";
      leftOsc.frequency.value = preset.baseFrequency;

      const rightOsc = ctx.createOscillator();
      rightOsc.type = "sine";
      rightOsc.frequency.value = preset.baseFrequency + preset.beatFrequency;

      const leftPan = ctx.createStereoPanner();
      leftPan.pan.value = -1;

      const rightPan = ctx.createStereoPanner();
      rightPan.pan.value = 1;

      leftOsc.connect(leftPan);
      leftPan.connect(gain);
      rightOsc.connect(rightPan);
      rightPan.connect(gain);
      gain.connect(master);

      leftOsc.start();
      rightOsc.start();

      binauralRef.current = { leftOsc, rightOsc, leftPan, rightPan, gain };
    } else if (!binaural.active && binauralRef.current) {
      // Fade out before stopping
      const binRef = binauralRef.current;
      binauralRef.current = null;

      if (ctx) {
        binRef.gain.gain.cancelScheduledValues(ctx.currentTime);
        binRef.gain.gain.setTargetAtTime(0, ctx.currentTime, FADE_DURATION / 3);

        setTimeout(() => {
          binRef.leftOsc.stop();
          binRef.rightOsc.stop();
          binRef.gain.disconnect();
        }, FADE_DURATION * 1000 + 50);
      } else {
        binRef.leftOsc.stop();
        binRef.rightOsc.stop();
        binRef.gain.disconnect();
      }
    }
  }, [binaural.active, binaural.preset]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      for (const [, node] of nodesRef.current) {
        if (node.fadeOutTimer) clearTimeout(node.fadeOutTimer);
        node.source.stop();
        node.source.disconnect();
        node.gain.disconnect();
      }
      nodesRef.current.clear();

      if (binauralRef.current) {
        binauralRef.current.leftOsc.stop();
        binauralRef.current.rightOsc.stop();
        binauralRef.current.gain.disconnect();
      }

      analyserRef.current = null;
      sharedAnalyser = null;
      ctxRef.current?.close();
    };
  }, []);

  // Resume audio context on user interaction
  const resumeContext = useCallback(() => {
    if (ctxRef.current?.state === "suspended") {
      ctxRef.current.resume();
    }
  }, []);

  return { resumeContext };
}
