// Web Audio API singleton manager
// Handles AudioContext creation, GainNode per layer, crossfade, and buffer caching

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const STORAGE_BUCKET = "sounds";

let audioCtx: AudioContext | null = null;
const masterGain: Map<string, GainNode> = new Map();
const sourceNodes: Map<string, AudioBufferSourceNode> = new Map();
const audioBuffers: Map<string, AudioBuffer> = new Map();

function getAudioContext(): AudioContext {
  if (!audioCtx || audioCtx.state === "closed") {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export async function resumeContext(): Promise<void> {
  const ctx = getAudioContext();
  if (ctx.state === "suspended") {
    await ctx.resume();
  }
}

function getAudioUrl(storageKey: string): string {
  if (import.meta.env.VITE_DEMO_MODE === "true") {
    // Return a silent audio blob in demo mode for non-configured Supabase
    return `/demo-sounds/${storageKey}`;
  }
  return `${SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${storageKey}`;
}

async function loadBuffer(storageKey: string): Promise<AudioBuffer> {
  const cached = audioBuffers.get(storageKey);
  if (cached) return cached;

  const url = getAudioUrl(storageKey);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load audio: ${storageKey} (${response.status})`);
  }
  const arrayBuffer = await response.arrayBuffer();
  const ctx = getAudioContext();
  const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
  audioBuffers.set(storageKey, audioBuffer);
  return audioBuffer;
}

export async function playSound(
  soundId: string,
  storageKey: string,
  volume: number
): Promise<void> {
  await resumeContext();
  const ctx = getAudioContext();

  // Stop existing source if any
  stopSound(soundId);

  try {
    const buffer = await loadBuffer(storageKey);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 2); // 2s fade in
    gainNode.connect(ctx.destination);
    masterGain.set(soundId, gainNode);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gainNode);
    source.start(0);
    sourceNodes.set(soundId, source);
  } catch (err) {
    console.error(`SoundShelf: Could not play ${soundId}`, err);
  }
}

export function stopSound(soundId: string): void {
  const source = sourceNodes.get(soundId);
  if (source) {
    try {
      source.stop();
      source.disconnect();
    } catch {
      // already stopped
    }
    sourceNodes.delete(soundId);
  }
  const gain = masterGain.get(soundId);
  if (gain) {
    gain.disconnect();
    masterGain.delete(soundId);
  }
}

export function setVolume(soundId: string, volume: number): void {
  const gain = masterGain.get(soundId);
  if (gain && audioCtx) {
    gain.gain.setTargetAtTime(volume, audioCtx.currentTime, 0.05);
  }
}

export function stopAll(): void {
  const ids = Array.from(sourceNodes.keys());
  for (const id of ids) {
    stopSound(id);
  }
}

export function isPlaying(soundId: string): boolean {
  return sourceNodes.has(soundId);
}

export function preloadBuffer(storageKey: string): void {
  // Fire and forget — pre-warms the buffer cache
  loadBuffer(storageKey).catch(() => {
    // silent fail on preload
  });
}
