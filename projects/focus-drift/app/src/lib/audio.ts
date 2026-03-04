import type { SoundCategory } from "@/types";

// Programmatic sound generators for when audio files aren't available
// These create realistic-sounding ambient noise using Web Audio API

export function createNoiseBuffer(ctx: AudioContext, type: "white" | "pink" | "brown", duration = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;

      if (type === "white") {
        data[i] = white * 0.5;
      } else if (type === "pink") {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      } else {
        // Brown noise
        data[i] = (b0 = (b0 + 0.02 * white) / 1.02) * 3.5;
      }
    }
  }

  return buffer;
}

export function createRainBuffer(ctx: AudioContext, duration = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // Filtered noise that sounds like rain
      b0 = 0.97 * b0 + white * 0.03;
      data[i] = b0 * 3;

      // Add occasional "drop" sounds
      if (Math.random() < 0.0003) {
        const dropLen = Math.floor(sampleRate * 0.01);
        for (let j = 0; j < dropLen && i + j < length; j++) {
          data[i + j] = (data[i + j] ?? 0) + Math.sin(j * 0.3) * Math.exp(-j * 0.003) * 0.3;
        }
      }
    }
  }

  return buffer;
}

export function createAmbientBuffer(ctx: AudioContext, baseFreq: number, duration = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    const phaseOffset = channel * 0.1;

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      // Gentle ambient tone with harmonics
      let sample = 0;
      sample += Math.sin(2 * Math.PI * baseFreq * t + phaseOffset) * 0.3;
      sample += Math.sin(2 * Math.PI * baseFreq * 1.5 * t + phaseOffset) * 0.1;
      sample += Math.sin(2 * Math.PI * baseFreq * 2 * t + phaseOffset) * 0.05;
      // Slow amplitude modulation
      sample *= 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.1 * t);
      // Add subtle noise
      sample += (Math.random() * 2 - 1) * 0.02;
      data[i] = sample * 0.4;
    }
  }

  return buffer;
}

export function createCrackleBuffer(ctx: AudioContext, duration = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let b0 = 0;

    for (let i = 0; i < length; i++) {
      // Base warm hum
      const t = i / sampleRate;
      b0 = 0.995 * b0 + (Math.random() * 2 - 1) * 0.005;
      data[i] = b0 * 2;

      // Crackle sounds
      if (Math.random() < 0.001) {
        const crackleLen = Math.floor(sampleRate * 0.005);
        for (let j = 0; j < crackleLen && i + j < length; j++) {
          data[i + j] = (data[i + j] ?? 0) + (Math.random() * 2 - 1) * Math.exp(-j * 0.01) * 0.5;
        }
      }

      // Warm undertone
      data[i] = (data[i] ?? 0) + Math.sin(2 * Math.PI * 60 * t) * 0.02;
    }
  }

  return buffer;
}

// Map sound IDs to their programmatic generators
type BufferGenerator = (ctx: AudioContext) => AudioBuffer;

const SOUND_GENERATORS: Record<string, BufferGenerator> = {
  rain: (ctx) => createRainBuffer(ctx, 6),
  thunder: (ctx) => {
    const buf = createNoiseBuffer(ctx, "brown", 6);
    // Make it rumble
    const data0 = buf.getChannelData(0);
    const data1 = buf.getChannelData(1);
    for (let i = 0; i < data0.length; i++) {
      const env = Math.sin(Math.PI * i / data0.length) ** 0.5;
      data0[i] = (data0[i] ?? 0) * env;
      data1[i] = (data1[i] ?? 0) * env;
    }
    return buf;
  },
  wind: (ctx) => {
    const buf = createNoiseBuffer(ctx, "pink", 6);
    const data0 = buf.getChannelData(0);
    const data1 = buf.getChannelData(1);
    const sr = ctx.sampleRate;
    for (let i = 0; i < data0.length; i++) {
      const mod = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.15 * (i / sr));
      data0[i] = (data0[i] ?? 0) * mod * 0.7;
      data1[i] = (data1[i] ?? 0) * mod * 0.7;
    }
    return buf;
  },
  ocean: (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 8;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b = 0.98 * b + white * 0.02;
        const wave = 0.4 + 0.6 * Math.sin(2 * Math.PI * 0.08 * (i / sr) + ch * 0.5) ** 2;
        d[i] = b * 3 * wave;
      }
    }
    return buf;
  },
  forest: (ctx) => createAmbientBuffer(ctx, 120, 6),
  birds: (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 6;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      // Background ambient
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * 0.01;
      }
      // Bird chirps
      for (let n = 0; n < 20; n++) {
        const start = Math.floor(Math.random() * len);
        const freq = 2000 + Math.random() * 3000;
        const chirpLen = Math.floor(sr * (0.05 + Math.random() * 0.1));
        for (let j = 0; j < chirpLen && start + j < len; j++) {
          const t = j / sr;
          const env = Math.sin(Math.PI * j / chirpLen);
          d[start + j] = (d[start + j] ?? 0) + Math.sin(2 * Math.PI * (freq + Math.sin(t * 50) * 500) * t) * env * 0.15;
        }
      }
    }
    return buf;
  },
  creek: (ctx) => {
    const buf = createNoiseBuffer(ctx, "pink", 6);
    const data0 = buf.getChannelData(0);
    const data1 = buf.getChannelData(1);
    const sr = ctx.sampleRate;
    for (let i = 0; i < data0.length; i++) {
      const mod = 0.6 + 0.4 * Math.sin(2 * Math.PI * 0.3 * (i / sr)) * Math.sin(2 * Math.PI * 0.07 * (i / sr));
      data0[i] = (data0[i] ?? 0) * mod * 0.5;
      data1[i] = (data1[i] ?? 0) * mod * 0.5;
    }
    return buf;
  },
  cafe: (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 6;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b = 0.985 * b + white * 0.015;
        d[i] = b * 2;
        // Occasional clinking
        if (Math.random() < 0.0002) {
          const clinkLen = Math.floor(sr * 0.02);
          const freq = 3000 + Math.random() * 2000;
          for (let j = 0; j < clinkLen && i + j < len; j++) {
            d[i + j] = (d[i + j] ?? 0) + Math.sin(2 * Math.PI * freq * (j / sr)) * Math.exp(-j * 0.005) * 0.1;
          }
        }
      }
    }
    return buf;
  },
  "city-traffic": (ctx) => createNoiseBuffer(ctx, "brown", 6),
  keyboard: (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 6;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.005;
      // Key clicks
      for (let n = 0; n < 40; n++) {
        const start = Math.floor(Math.random() * len);
        const clickLen = Math.floor(sr * 0.015);
        for (let j = 0; j < clickLen && start + j < len; j++) {
          d[start + j] = (d[start + j] ?? 0) + (Math.random() * 2 - 1) * Math.exp(-j * 0.005) * 0.2;
        }
      }
    }
    return buf;
  },
  library: (ctx) => {
    const sr = ctx.sampleRate;
    const buf = ctx.createBuffer(2, sr * 6, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b = 0;
      for (let i = 0; i < d.length; i++) {
        b = 0.998 * b + (Math.random() * 2 - 1) * 0.002;
        d[i] = b * 1.5;
      }
    }
    return buf;
  },
  fireplace: (ctx) => createCrackleBuffer(ctx, 6),
  fan: (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 6;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99 * b0 + white * 0.01;
        b1 = 0.995 * b1 + b0 * 0.005;
        const t = i / sr;
        const blade = Math.sin(2 * Math.PI * 4 * t) * 0.1;
        d[i] = (b1 * 3 + blade) * 0.5;
      }
    }
    return buf;
  },
  "ac-hum": (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 4;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        d[i] = (Math.sin(2 * Math.PI * 60 * t) * 0.15 +
          Math.sin(2 * Math.PI * 120 * t) * 0.05 +
          (Math.random() * 2 - 1) * 0.03);
      }
    }
    return buf;
  },
  "wind-chimes": (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 8;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    const notes = [523, 659, 784, 880, 1047, 1175]; // C5-D6
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.003;
      for (let n = 0; n < 15; n++) {
        const start = Math.floor(Math.random() * len);
        const freq = notes[Math.floor(Math.random() * notes.length)] ?? 523;
        const noteLen = Math.floor(sr * (0.5 + Math.random() * 1.5));
        for (let j = 0; j < noteLen && start + j < len; j++) {
          d[start + j] = (d[start + j] ?? 0) + Math.sin(2 * Math.PI * freq * (j / sr)) * Math.exp(-j / (sr * 0.4)) * 0.08;
        }
      }
    }
    return buf;
  },
  "lofi-beats": (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 16;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);
    const bpm = 72;
    const beatLen = Math.floor((60 / bpm) * sr);
    const totalBeats = Math.floor(len / beatLen);

    // Chord progression: Dm7 -> G7 -> Cmaj7 -> Am7 (2 bars each at 4/4)
    const chordFreqs = [
      [146.83, 174.61, 220, 261.63],   // Dm7: D3 F3 A3 C4
      [196, 246.94, 293.66, 349.23],    // G7: G3 B3 D4 F4
      [130.81, 164.81, 196, 246.94],    // Cmaj7: C3 E3 G3 B3
      [220, 261.63, 329.63, 392],       // Am7: A3 C4 E4 G4
    ];

    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      const phaseOff = ch * 0.15;

      // Warm chord pad — evolving through progression
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const beatNum = Math.floor(i / beatLen);
        const chordIdx = Math.floor((beatNum % 16) / 4) % chordFreqs.length;
        const chord = chordFreqs[chordIdx];
        if (!chord) continue;

        let sample = 0;
        // Each note with detuned pair for warmth
        for (const freq of chord) {
          sample += Math.sin(2 * Math.PI * freq * t + phaseOff) * 0.02;
          sample += Math.sin(2 * Math.PI * (freq * 1.003) * t - phaseOff) * 0.015; // slight detune
        }
        // Slow LFO tremolo
        sample *= 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.12 * t);
        // Vinyl crackle texture
        sample += (Math.random() * 2 - 1) * 0.008;
        d[i] = sample;
      }

      // Kick drum — on beats 1 and 3 (with subtle variation)
      for (let beat = 0; beat < totalBeats; beat++) {
        const localBeat = beat % 4;
        if (localBeat === 0 || localBeat === 2) {
          const start = beat * beatLen;
          const kickPitch = localBeat === 0 ? 75 : 70; // slightly different pitch for variation
          const kickAmp = localBeat === 0 ? 0.22 : 0.18;
          const kickSamples = Math.min(Math.floor(sr * 0.12), len - start);
          for (let j = 0; j < kickSamples; j++) {
            const tK = j / sr;
            // Pitch sweep down for thump
            const freq = kickPitch * Math.exp(-j * 0.003);
            const env = Math.exp(-j / (sr * 0.06));
            d[start + j] = (d[start + j] ?? 0) + Math.sin(2 * Math.PI * freq * tK) * env * kickAmp;
          }
        }
      }

      // Hi-hat — off-beats with swing and ghost notes
      for (let beat = 0; beat < totalBeats; beat++) {
        const localBeat = beat % 4;
        // Main hi-hat on every beat
        const swingOffset = (localBeat % 2 === 1) ? Math.floor(beatLen * 0.06) : 0; // subtle swing
        const start = beat * beatLen + swingOffset;
        if (start >= len) continue;

        const hatAmp = localBeat % 2 === 0 ? 0.06 : 0.08; // off-beats louder
        const hatLen = Math.min(Math.floor(sr * 0.025), len - start);
        for (let j = 0; j < hatLen; j++) {
          const env = Math.exp(-j / (sr * 0.008));
          d[start + j] = (d[start + j] ?? 0) + (Math.random() * 2 - 1) * env * hatAmp;
        }

        // Ghost hat between beats (16th note feel, very quiet)
        const ghostStart = start + Math.floor(beatLen * 0.5);
        if (ghostStart < len && Math.random() < 0.5) {
          const ghostLen = Math.min(Math.floor(sr * 0.015), len - ghostStart);
          for (let j = 0; j < ghostLen; j++) {
            const env = Math.exp(-j / (sr * 0.005));
            d[ghostStart + j] = (d[ghostStart + j] ?? 0) + (Math.random() * 2 - 1) * env * 0.03;
          }
        }
      }

      // Snare — on beat 3 of each bar (sidestick style, lo-fi)
      for (let beat = 0; beat < totalBeats; beat++) {
        const localBeat = beat % 4;
        if (localBeat === 2) {
          const start = beat * beatLen;
          const snareLen = Math.min(Math.floor(sr * 0.06), len - start);
          for (let j = 0; j < snareLen; j++) {
            const tS = j / sr;
            const env = Math.exp(-j / (sr * 0.025));
            // Body (low tone) + noise (snare)
            const body = Math.sin(2 * Math.PI * 200 * tS) * 0.08;
            const noise = (Math.random() * 2 - 1) * 0.12;
            d[start + j] = (d[start + j] ?? 0) + (body + noise) * env;
          }
        }
      }
    }

    // Soft low-pass effect: simple moving average (simulates tape/vinyl warmth)
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        d[i] = prev = 0.35 * (d[i] ?? 0) + 0.65 * prev;
      }
    }

    return buf;
  },
  "soft-piano": (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 16;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);

    // Longer, more musical chord progression (dreamy, ambient piano)
    // C -> Am -> F -> G -> Em -> Am -> Dm -> G
    const chords: number[][] = [
      [261.63, 329.63, 392],       // C major
      [220, 261.63, 329.63],       // A minor
      [349.23, 440, 523.25],       // F major
      [196, 246.94, 293.66],       // G major (low voicing)
      [164.81, 196, 246.94],       // E minor (low)
      [220, 261.63, 329.63],       // A minor
      [146.83, 174.61, 220],       // D minor (low)
      [196, 246.94, 392],          // G (open voicing)
    ];

    const chordDur = Math.floor(len / chords.length);

    // Piano tone synthesis with harmonics and proper decay
    function pianoTone(freq: number, t: number, decay: number, ch: number): number {
      const phaseOff = ch * 0.08;
      // Fundamental + harmonics that decay at different rates (higher harmonics die faster)
      let s = Math.sin(2 * Math.PI * freq * t + phaseOff) * 1.0;
      s += Math.sin(2 * Math.PI * freq * 2 * t + phaseOff * 1.5) * 0.5 * Math.exp(-t * 1.5);
      s += Math.sin(2 * Math.PI * freq * 3 * t + phaseOff * 2) * 0.25 * Math.exp(-t * 3);
      s += Math.sin(2 * Math.PI * freq * 4 * t + phaseOff * 2.5) * 0.12 * Math.exp(-t * 5);
      s += Math.sin(2 * Math.PI * freq * 5 * t + phaseOff * 3) * 0.06 * Math.exp(-t * 7);
      // Attack transient (hammer noise)
      const attack = (1 - Math.exp(-t / 0.002)) * Math.exp(-t / 0.008);
      s += (Math.random() * 2 - 1) * attack * 0.15;
      // Main amplitude envelope: fast attack, slow decay
      const env = (1 - Math.exp(-t / 0.005)) * Math.exp(-t / decay);
      return s * env;
    }

    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      // Subtle room ambience / reverb-like noise floor
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * 0.001;
      }

      // Render each chord with staggered note onsets (arpeggiated feel)
      chords.forEach((chord, ci) => {
        const chordStart = ci * chordDur;
        const decay = 2.5 + Math.random() * 0.5; // slightly different decay per chord

        chord.forEach((freq, noteIdx) => {
          // Stagger note onsets by ~40-80ms for a gentle, human feel
          const noteDelay = Math.floor(sr * noteIdx * (0.04 + Math.random() * 0.04));
          const noteStart = chordStart + noteDelay;
          // Slight velocity variation per note
          const velocity = 0.04 + Math.random() * 0.015;

          for (let j = 0; j < chordDur - noteDelay && noteStart + j < len; j++) {
            const t = j / sr;
            d[noteStart + j] = (d[noteStart + j] ?? 0) + pianoTone(freq, t, decay, ch) * velocity;
          }
        });
      });
    }

    // Gentle low-pass to soften high harmonics (felt piano / soft pedal effect)
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        d[i] = prev = 0.45 * (d[i] ?? 0) + 0.55 * prev;
      }
    }

    return buf;
  },
  "ambient-pads": (ctx) => {
    const sr = ctx.sampleRate;
    const dur = 16;
    const len = sr * dur;
    const buf = ctx.createBuffer(2, len, sr);

    // Evolving pad with multiple detuned oscillators and stereo movement
    // Uses a Cm9 voicing that slowly drifts — ethereal and spacey
    const baseNotes = [65.41, 77.78, 98, 116.54, 146.83]; // C2, Eb2, G2, Bb2, D3

    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      const stereoPhase = ch === 0 ? 0 : Math.PI * 0.3; // stereo offset

      for (let i = 0; i < len; i++) {
        const t = i / sr;
        let sample = 0;

        for (let n = 0; n < baseNotes.length; n++) {
          const baseFreq = baseNotes[n] ?? 65.41;
          // Slow pitch drift (±1-2 cents) for organic movement
          const drift = Math.sin(2 * Math.PI * (0.03 + n * 0.007) * t + n * 1.5) * baseFreq * 0.003;
          const freq = baseFreq + drift;

          // Detuned pair for each note (wider stereo image)
          const detune1 = ch === 0 ? 1.002 : 0.998;
          const detune2 = ch === 0 ? 0.999 : 1.001;

          sample += Math.sin(2 * Math.PI * freq * detune1 * t + stereoPhase + n * 0.5) * 0.06;
          sample += Math.sin(2 * Math.PI * freq * detune2 * t - stereoPhase + n * 0.8) * 0.05;

          // Soft sub-octave for warmth (only first two notes)
          if (n < 2) {
            sample += Math.sin(2 * Math.PI * (freq * 0.5) * t + stereoPhase) * 0.03;
          }
        }

        // Slow amplitude LFO with different rates per channel (breathing feel)
        const lfo1 = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.06 * t + stereoPhase);
        const lfo2 = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.043 * t - stereoPhase);
        sample *= 0.4 + 0.6 * (lfo1 * 0.6 + lfo2 * 0.4);

        // Very subtle noise texture for air
        sample += (Math.random() * 2 - 1) * 0.004;

        d[i] = sample * 0.5;
      }
    }

    // Light smoothing for a softer texture
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        d[i] = prev = 0.5 * (d[i] ?? 0) + 0.5 * prev;
      }
    }

    return buf;
  },
  "white-noise": (ctx) => createNoiseBuffer(ctx, "white", 4),
  "pink-noise": (ctx) => createNoiseBuffer(ctx, "pink", 4),
  "brown-noise": (ctx) => createNoiseBuffer(ctx, "brown", 4),
};

export function getGeneratedBuffer(ctx: AudioContext, soundId: string): AudioBuffer | null {
  const generator = SOUND_GENERATORS[soundId];
  if (!generator) return null;
  return generator(ctx);
}

export function getCategoryForSound(soundId: string): SoundCategory {
  const categoryMap: Record<string, SoundCategory> = {
    rain: "nature", thunder: "nature", wind: "nature", ocean: "nature",
    forest: "nature", birds: "nature", creek: "nature",
    cafe: "urban", "city-traffic": "urban", keyboard: "urban", library: "urban",
    fireplace: "ambient", fan: "ambient", "ac-hum": "ambient", "wind-chimes": "ambient",
    "lofi-beats": "music", "soft-piano": "music", "ambient-pads": "music",
    "white-noise": "focus", "pink-noise": "focus", "brown-noise": "focus",
  };
  return categoryMap[soundId] ?? "nature";
}
