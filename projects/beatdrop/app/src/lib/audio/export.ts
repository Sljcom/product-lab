import * as Tone from "tone";
import type { Pattern, SynthConfig } from "@/types/beat";
import { getKit } from "./kits";

/**
 * Renders a beat pattern to a WAV audio buffer using Tone.Offline.
 * Returns a Blob of the rendered audio.
 */
export async function renderBeatToWav(
  pattern: Pattern,
  kitId: string,
  bpm: number,
  loops: number = 4,
): Promise<Blob> {
  const kit = getKit(kitId);
  const secondsPerBeat = 60 / bpm;
  const stepsPerBeat = 4; // 16th notes
  const secondsPerStep = secondsPerBeat / stepsPerBeat;
  const totalSteps = 16 * loops;
  const duration = totalSteps * secondsPerStep + 0.5; // extra buffer at end

  const buffer = await Tone.Offline(({ transport }) => {
    transport.bpm.value = bpm;

    // Create synths for each track
    const synths: Tone.ToneAudioNode[] = kit.tracks.map((track) =>
      createOfflineSynth(track.synth),
    );

    // Schedule all notes
    for (let loop = 0; loop < loops; loop++) {
      for (let step = 0; step < 16; step++) {
        const globalStep = loop * 16 + step;
        const time = globalStep * secondsPerStep;

        pattern.forEach((row, trackIndex) => {
          if (row[step] && synths[trackIndex]) {
            const synth = synths[trackIndex]!;
            const config = kit.tracks[trackIndex]!.synth;
            scheduleOfflineNote(synth, config, time);
          }
        });
      }
    }

    transport.start(0);
  }, duration);

  return bufferToWav(buffer);
}

function createOfflineSynth(config: SynthConfig): Tone.ToneAudioNode {
  const opts = config.options;
  switch (config.type) {
    case "membrane":
      return new Tone.MembraneSynth(
        opts as ConstructorParameters<typeof Tone.MembraneSynth>[0],
      ).toDestination();
    case "metal":
      return new Tone.MetalSynth(
        opts as ConstructorParameters<typeof Tone.MetalSynth>[0],
      ).toDestination();
    case "noise":
      return new Tone.NoiseSynth(
        opts as ConstructorParameters<typeof Tone.NoiseSynth>[0],
      ).toDestination();
    case "mono":
      return new Tone.MonoSynth(
        opts as ConstructorParameters<typeof Tone.MonoSynth>[0],
      ).toDestination();
    case "fm":
      return new Tone.FMSynth(
        opts as ConstructorParameters<typeof Tone.FMSynth>[0],
      ).toDestination();
    case "am":
      return new Tone.AMSynth(
        opts as ConstructorParameters<typeof Tone.AMSynth>[0],
      ).toDestination();
  }
}

function scheduleOfflineNote(
  synth: Tone.ToneAudioNode,
  config: SynthConfig,
  time: number,
): void {
  if (synth instanceof Tone.NoiseSynth) {
    synth.triggerAttackRelease(config.duration, time);
  } else if (synth instanceof Tone.MetalSynth) {
    synth.triggerAttackRelease(config.duration, time);
  } else if (
    synth instanceof Tone.MembraneSynth ||
    synth instanceof Tone.Synth ||
    synth instanceof Tone.FMSynth ||
    synth instanceof Tone.AMSynth ||
    synth instanceof Tone.MonoSynth
  ) {
    synth.triggerAttackRelease(config.note, config.duration, time);
  }
}

/**
 * Converts a ToneAudioBuffer to a WAV Blob.
 */
function bufferToWav(buffer: Tone.ToneAudioBuffer): Blob {
  const audioBuffer = buffer.get();
  if (!audioBuffer) throw new Error("Failed to get audio buffer");

  const numChannels = audioBuffer.numberOfChannels;
  const sampleRate = audioBuffer.sampleRate;
  const length = audioBuffer.length;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = length * blockAlign;
  const headerSize = 44;

  const wavBuffer = new ArrayBuffer(headerSize + dataSize);
  const view = new DataView(wavBuffer);

  // WAV header
  writeString(view, 0, "RIFF");
  view.setUint32(4, headerSize - 8 + dataSize, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true); // fmt chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(view, 36, "data");
  view.setUint32(40, dataSize, true);

  // Interleave channels and write PCM data
  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(audioBuffer.getChannelData(c));
  }

  let offset = headerSize;
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c]![i]!));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
      offset += 2;
    }
  }

  return new Blob([wavBuffer], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, str: string): void {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

/**
 * Triggers a download of the audio blob.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
