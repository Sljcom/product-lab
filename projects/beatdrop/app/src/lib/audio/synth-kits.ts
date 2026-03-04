import type { TrackColor } from "@/types/beat";

interface SynthTrackDef {
  name: string;
  type: "membrane" | "metal" | "noise" | "mono" | "am" | "fm";
  options: Record<string, unknown>;
  note: string;
  duration: string;
  color: TrackColor;
}

interface SynthKitDef {
  id: string;
  name: string;
  category: string;
  isPremium: boolean;
  tracks: SynthTrackDef[];
}

export const SYNTH_KITS: SynthKitDef[] = [
  {
    id: "808-trap",
    name: "808 Trap",
    category: "Hip-Hop",
    isPremium: false,
    tracks: [
      {
        name: "Kick",
        type: "membrane",
        options: { pitchDecay: 0.05, octaves: 6, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4 } },
        note: "C1",
        duration: "8n",
        color: "violet",
      },
      {
        name: "Snare",
        type: "noise",
        options: { noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.2 } },
        note: "C4",
        duration: "16n",
        color: "pink",
      },
      {
        name: "Hi-Hat",
        type: "metal",
        options: { frequency: 400, envelope: { attack: 0.001, decay: 0.1, release: 0.01 }, harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5 },
        note: "C4",
        duration: "32n",
        color: "cyan",
      },
      {
        name: "Bass",
        type: "mono",
        options: { oscillator: { type: "sawtooth" }, filter: { Q: 3, type: "lowpass", rolloff: -24 }, envelope: { attack: 0.01, decay: 0.3, sustain: 0.4, release: 0.8 }, filterEnvelope: { attack: 0.06, decay: 0.2, sustain: 0.5, release: 2, baseFrequency: 200, octaves: 2.6 } },
        note: "C2",
        duration: "8n",
        color: "lime",
      },
    ],
  },
  {
    id: "lofi-chill",
    name: "Lo-Fi Chill",
    category: "Lo-Fi",
    isPremium: false,
    tracks: [
      {
        name: "Kick",
        type: "membrane",
        options: { pitchDecay: 0.08, octaves: 4, oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.5, sustain: 0, release: 0.4 } },
        note: "C1",
        duration: "8n",
        color: "violet",
      },
      {
        name: "Snare",
        type: "noise",
        options: { noise: { type: "pink" }, envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.15 } },
        note: "C4",
        duration: "16n",
        color: "pink",
      },
      {
        name: "Hi-Hat",
        type: "metal",
        options: { frequency: 300, envelope: { attack: 0.001, decay: 0.08, release: 0.01 }, harmonicity: 5.1, modulationIndex: 20, resonance: 3000, octaves: 1 },
        note: "C4",
        duration: "32n",
        color: "cyan",
      },
      {
        name: "Keys",
        type: "fm",
        options: { harmonicity: 3, modulationIndex: 10, oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.3, sustain: 0.1, release: 0.5 }, modulation: { type: "triangle" }, modulationEnvelope: { attack: 0.2, decay: 0.3, sustain: 0.5, release: 0.8 } },
        note: "E4",
        duration: "8n",
        color: "lime",
      },
    ],
  },
  {
    id: "retro-arcade",
    name: "Retro Arcade",
    category: "Electronic",
    isPremium: false,
    tracks: [
      {
        name: "Kick",
        type: "membrane",
        options: { pitchDecay: 0.02, octaves: 8, oscillator: { type: "square" }, envelope: { attack: 0.001, decay: 0.15, sustain: 0, release: 0.1 } },
        note: "C2",
        duration: "16n",
        color: "violet",
      },
      {
        name: "Snare",
        type: "noise",
        options: { noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.1 } },
        note: "C4",
        duration: "32n",
        color: "pink",
      },
      {
        name: "Hi-Hat",
        type: "metal",
        options: { frequency: 600, envelope: { attack: 0.001, decay: 0.05, release: 0.01 }, harmonicity: 6, modulationIndex: 40, resonance: 5000, octaves: 2 },
        note: "C4",
        duration: "64n",
        color: "cyan",
      },
      {
        name: "Synth",
        type: "mono",
        options: { oscillator: { type: "square" }, filter: { Q: 2, type: "lowpass", rolloff: -12 }, envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 0.1 }, filterEnvelope: { attack: 0.06, decay: 0.12, sustain: 0.3, release: 0.5, baseFrequency: 300, octaves: 3 } },
        note: "C5",
        duration: "16n",
        color: "lime",
      },
    ],
  },
  {
    id: "acoustic",
    name: "Acoustic",
    category: "Acoustic",
    isPremium: false,
    tracks: [
      {
        name: "Kick",
        type: "membrane",
        options: { pitchDecay: 0.05, octaves: 5, oscillator: { type: "sine" }, envelope: { attack: 0.002, decay: 0.3, sustain: 0, release: 0.3 } },
        note: "D1",
        duration: "8n",
        color: "violet",
      },
      {
        name: "Snare",
        type: "noise",
        options: { noise: { type: "brown" }, envelope: { attack: 0.001, decay: 0.18, sustain: 0, release: 0.15 } },
        note: "C4",
        duration: "16n",
        color: "pink",
      },
      {
        name: "Hi-Hat",
        type: "metal",
        options: { frequency: 350, envelope: { attack: 0.001, decay: 0.06, release: 0.01 }, harmonicity: 4, modulationIndex: 15, resonance: 2500, octaves: 0.8 },
        note: "C4",
        duration: "32n",
        color: "cyan",
      },
      {
        name: "Guitar",
        type: "am",
        options: { harmonicity: 2, oscillator: { type: "triangle" }, envelope: { attack: 0.01, decay: 0.3, sustain: 0.1, release: 0.5 }, modulation: { type: "sine" }, modulationEnvelope: { attack: 0.5, decay: 0.2, sustain: 0.3, release: 0.5 } },
        note: "G3",
        duration: "8n",
        color: "lime",
      },
    ],
  },
  {
    id: "electronic",
    name: "Electronic",
    category: "Electronic",
    isPremium: false,
    tracks: [
      {
        name: "Kick",
        type: "membrane",
        options: { pitchDecay: 0.03, octaves: 7, oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.5 } },
        note: "C1",
        duration: "8n",
        color: "violet",
      },
      {
        name: "Snare",
        type: "noise",
        options: { noise: { type: "white" }, envelope: { attack: 0.002, decay: 0.25, sustain: 0, release: 0.2 } },
        note: "C4",
        duration: "16n",
        color: "pink",
      },
      {
        name: "Hi-Hat",
        type: "metal",
        options: { frequency: 500, envelope: { attack: 0.001, decay: 0.07, release: 0.01 }, harmonicity: 5.5, modulationIndex: 35, resonance: 4500, octaves: 1.5 },
        note: "C4",
        duration: "32n",
        color: "cyan",
      },
      {
        name: "Lead",
        type: "fm",
        options: { harmonicity: 4, modulationIndex: 12, oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.3 }, modulation: { type: "square" }, modulationEnvelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.5 } },
        note: "C5",
        duration: "8n",
        color: "lime",
      },
    ],
  },
];
