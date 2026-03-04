import type { Kit, SynthConfig, TrackColor } from "@/types/beat";

function track(
  name: string,
  synth: SynthConfig,
  color: TrackColor,
) {
  return { name, synth, color };
}

// 808 Trap — deep kick, sharp snare, crispy hats, sub bass
const trap808: Kit = {
  id: "808-trap",
  name: "808 Trap",
  category: "Hip-Hop",
  isPremium: false,
  tracks: [
    track("Kick", {
      type: "membrane",
      options: { pitchDecay: 0.08, octaves: 6, envelope: { attack: 0.001, decay: 0.5, sustain: 0, release: 0.4 } },
      note: "C1",
      duration: "8n",
    }, "violet"),
    track("Snare", {
      type: "noise",
      options: { noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.15 } },
      note: "C4",
      duration: "16n",
    }, "pink"),
    track("Hi-Hat", {
      type: "metal",
      options: { frequency: 400, envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.02 }, harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5 },
      note: "C4",
      duration: "32n",
    }, "cyan"),
    track("Bass", {
      type: "mono",
      options: { oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.3, sustain: 0.4, release: 0.2 }, filterEnvelope: { attack: 0.01, decay: 0.1, sustain: 0.5, release: 0.2, baseFrequency: 200, octaves: 2.5 } },
      note: "C2",
      duration: "8n",
    }, "lime"),
  ],
};

// Lo-Fi Chill — soft kick, brushed snare, closed hat, warm keys
const lofiChill: Kit = {
  id: "lofi-chill",
  name: "Lo-Fi Chill",
  category: "Lo-Fi",
  isPremium: false,
  tracks: [
    track("Kick", {
      type: "membrane",
      options: { pitchDecay: 0.05, octaves: 4, envelope: { attack: 0.005, decay: 0.4, sustain: 0, release: 0.3 } },
      note: "C1",
      duration: "8n",
    }, "violet"),
    track("Snare", {
      type: "noise",
      options: { noise: { type: "pink" }, envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.1 } },
      note: "C4",
      duration: "16n",
    }, "pink"),
    track("Hi-Hat", {
      type: "metal",
      options: { frequency: 600, envelope: { attack: 0.001, decay: 0.06, sustain: 0, release: 0.01 }, harmonicity: 3.5, modulationIndex: 20, resonance: 5000, octaves: 1.0 },
      note: "C4",
      duration: "32n",
    }, "cyan"),
    track("Keys", {
      type: "fm",
      options: { harmonicity: 3, modulationIndex: 2, envelope: { attack: 0.01, decay: 0.5, sustain: 0.3, release: 0.5 }, modulation: { type: "sine" }, oscillator: { type: "triangle" } },
      note: "E3",
      duration: "4n",
    }, "lime"),
  ],
};

// Retro Arcade — punchy 8-bit style sounds
const retroArcade: Kit = {
  id: "retro-arcade",
  name: "Retro Arcade",
  category: "Electronic",
  isPremium: false,
  tracks: [
    track("Kick", {
      type: "membrane",
      options: { pitchDecay: 0.03, octaves: 8, envelope: { attack: 0.001, decay: 0.25, sustain: 0, release: 0.15 } },
      note: "C2",
      duration: "16n",
    }, "violet"),
    track("Snare", {
      type: "noise",
      options: { noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.12, sustain: 0, release: 0.08 } },
      note: "C4",
      duration: "32n",
    }, "pink"),
    track("Hi-Hat", {
      type: "metal",
      options: { frequency: 800, envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.01 }, harmonicity: 6, modulationIndex: 40, resonance: 6000, octaves: 2 },
      note: "C4",
      duration: "32n",
    }, "cyan"),
    track("Synth", {
      type: "mono",
      options: { oscillator: { type: "square" }, envelope: { attack: 0.005, decay: 0.2, sustain: 0.2, release: 0.15 }, filterEnvelope: { attack: 0.001, decay: 0.15, sustain: 0.3, release: 0.1, baseFrequency: 300, octaves: 3 } },
      note: "C4",
      duration: "8n",
    }, "lime"),
  ],
};

// Acoustic — natural-sounding percussion
const acoustic: Kit = {
  id: "acoustic",
  name: "Acoustic",
  category: "Acoustic",
  isPremium: false,
  tracks: [
    track("Kick", {
      type: "membrane",
      options: { pitchDecay: 0.06, octaves: 5, envelope: { attack: 0.002, decay: 0.35, sustain: 0, release: 0.25 } },
      note: "D1",
      duration: "8n",
    }, "violet"),
    track("Snare", {
      type: "noise",
      options: { noise: { type: "brown" }, envelope: { attack: 0.003, decay: 0.18, sustain: 0, release: 0.12 } },
      note: "C4",
      duration: "16n",
    }, "pink"),
    track("Hi-Hat", {
      type: "metal",
      options: { frequency: 500, envelope: { attack: 0.002, decay: 0.07, sustain: 0, release: 0.03 }, harmonicity: 4, modulationIndex: 25, resonance: 4500, octaves: 1.2 },
      note: "C4",
      duration: "32n",
    }, "cyan"),
    track("Guitar", {
      type: "fm",
      options: { harmonicity: 1, modulationIndex: 4, envelope: { attack: 0.005, decay: 0.4, sustain: 0.2, release: 0.6 }, modulation: { type: "triangle" }, oscillator: { type: "sine" } },
      note: "A2",
      duration: "4n",
    }, "lime"),
  ],
};

// Electronic — punchy modern electronic
const electronic: Kit = {
  id: "electronic",
  name: "Electronic",
  category: "Electronic",
  isPremium: false,
  tracks: [
    track("Kick", {
      type: "membrane",
      options: { pitchDecay: 0.04, octaves: 7, envelope: { attack: 0.001, decay: 0.45, sustain: 0, release: 0.3 } },
      note: "C1",
      duration: "8n",
    }, "violet"),
    track("Snare", {
      type: "noise",
      options: { noise: { type: "white" }, envelope: { attack: 0.001, decay: 0.25, sustain: 0.02, release: 0.2 } },
      note: "C4",
      duration: "16n",
    }, "pink"),
    track("Hi-Hat", {
      type: "metal",
      options: { frequency: 700, envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.015 }, harmonicity: 5.5, modulationIndex: 35, resonance: 5500, octaves: 1.8 },
      note: "C4",
      duration: "32n",
    }, "cyan"),
    track("Lead", {
      type: "am",
      options: { harmonicity: 2, envelope: { attack: 0.01, decay: 0.3, sustain: 0.3, release: 0.3 }, modulation: { type: "square" }, oscillator: { type: "sawtooth" } },
      note: "C4",
      duration: "8n",
    }, "lime"),
  ],
};

export const KITS: Kit[] = [trap808, lofiChill, retroArcade, acoustic, electronic];

export function getKit(kitId: string): Kit {
  return KITS.find((k) => k.id === kitId) ?? KITS[0]!;
}
