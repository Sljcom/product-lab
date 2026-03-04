import * as Tone from "tone";
import type { Pattern, SynthConfig } from "@/types/beat";
import { getKit } from "./kits";
import { MAX_STEPS } from "@/lib/constants";

type SynthNode =
  | Tone.MembraneSynth
  | Tone.MetalSynth
  | Tone.NoiseSynth
  | Tone.Synth
  | Tone.FMSynth
  | Tone.AMSynth
  | Tone.MonoSynth;

let synths: SynthNode[] = [];
let synthConfigs: SynthConfig[] = [];
let sequenceIds: number[] = [];
let isInitialized = false;
let currentKitId = "";

function createSynthForConfig(config: SynthConfig): SynthNode {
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

function triggerSound(
  synth: SynthNode,
  config: SynthConfig,
  time: number,
): void {
  if (synth instanceof Tone.NoiseSynth) {
    synth.triggerAttackRelease(config.duration, time);
  } else if (synth instanceof Tone.MetalSynth) {
    synth.triggerAttackRelease(config.duration, time);
  } else {
    synth.triggerAttackRelease(config.note, config.duration, time);
  }
}

export async function initAudio(): Promise<void> {
  if (isInitialized) return;
  await Tone.start();
  isInitialized = true;
}

export async function loadKit(kitId: string): Promise<void> {
  if (kitId === currentKitId && synths.length > 0) return;

  // Dispose old synths
  synths.forEach((s) => s.dispose());
  synths = [];

  const kit = getKit(kitId);
  synthConfigs = kit.tracks.map((t) => t.synth);
  synths = synthConfigs.map((config) => createSynthForConfig(config));
  currentKitId = kitId;
}

export function setBpm(bpm: number): void {
  Tone.getTransport().bpm.value = bpm;
}

export function schedulePattern(
  pattern: Pattern,
  onStep: (step: number) => void,
): void {
  clearSchedule();

  const transport = Tone.getTransport();

  for (let step = 0; step < MAX_STEPS; step++) {
    const time = `0:0:${step}`;
    const id = transport.schedule((t) => {
      onStep(step);
      pattern.forEach((row, trackIndex) => {
        if (row[step] && synths[trackIndex] && synthConfigs[trackIndex]) {
          triggerSound(synths[trackIndex]!, synthConfigs[trackIndex]!, t);
        }
      });
    }, time);
    sequenceIds.push(id);
  }

  transport.loop = true;
  transport.loopStart = 0;
  transport.loopEnd = "1m";
}

export function clearSchedule(): void {
  const transport = Tone.getTransport();
  sequenceIds.forEach((id) => transport.clear(id));
  sequenceIds = [];
}

export function play(): void {
  Tone.getTransport().start();
}

export function pause(): void {
  Tone.getTransport().pause();
}

export function stop(): void {
  Tone.getTransport().stop();
}

export function getTransportState(): "started" | "stopped" | "paused" {
  return Tone.getTransport().state;
}

export function setTrackVolume(trackIndex: number, volume: number): void {
  const synth = synths[trackIndex];
  if (synth) {
    synth.volume.value = volume <= -40 ? -Infinity : volume;
  }
}

export function setMasterVolume(volume: number): void {
  Tone.getDestination().volume.value = volume <= -40 ? -Infinity : volume;
}

export function disposeAll(): void {
  clearSchedule();
  stop();
  synths.forEach((s) => s.dispose());
  synths = [];
  synthConfigs = [];
  currentKitId = "";
  isInitialized = false;
}

/** Render a beat pattern offline into an AudioBuffer for export */
export async function renderOffline(
  pattern: Pattern,
  kitId: string,
  bpm: number,
  durationSeconds: number,
): Promise<Tone.ToneAudioBuffer> {
  const kit = getKit(kitId);
  const stepDuration = 60 / bpm / 4; // 16th note duration
  const loopDuration = stepDuration * MAX_STEPS;
  const totalLoops = Math.ceil(durationSeconds / loopDuration);
  const totalDur = totalLoops * loopDuration;

  return await Tone.Offline(({ transport }) => {
    transport.bpm.value = bpm;

    const offSynths = kit.tracks.map((tr) => createSynthForConfig(tr.synth));

    for (let loop = 0; loop < totalLoops; loop++) {
      for (let step = 0; step < MAX_STEPS; step++) {
        const time = loop * loopDuration + step * stepDuration;
        pattern.forEach((row, trackIndex) => {
          if (row[step] && offSynths[trackIndex] && kit.tracks[trackIndex]) {
            triggerSound(
              offSynths[trackIndex]!,
              kit.tracks[trackIndex]!.synth,
              time,
            );
          }
        });
      }
    }

    transport.start(0);
  }, totalDur);
}
