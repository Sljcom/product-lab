import { SeededRandom } from "@/lib/seedrandom.ts";
import { DIFFICULTY_CONFIGS } from "@/lib/constants.ts";
import type { Difficulty, LevelConfig, Note } from "@/types/game.ts";

/**
 * Generates a deterministic set of notes from a seed and difficulty.
 * The same seed + difficulty always produces the same level.
 */
export function generateLevel(seed: number, difficulty: Difficulty): LevelConfig {
  const config = DIFFICULTY_CONFIGS[difficulty];
  const rng = new SeededRandom(seed);

  // Determine BPM
  const bpm = rng.nextInt(config.bpmMin, config.bpmMax);
  const beatDuration = 60 / bpm; // seconds per beat
  const duration = config.levelDuration;
  const totalBeats = Math.floor(duration / beatDuration);

  const notes: Note[] = [];
  let noteId = 0;

  // Generate notes beat by beat
  for (let beat = 0; beat < totalBeats; beat++) {
    const beatTime = beat * beatDuration;

    // Main beat — stronger chance of a note
    const isDownbeat = beat % 4 === 0;
    const mainDensity = isDownbeat
      ? config.noteDensity * 1.4
      : config.noteDensity;

    // Place notes on main beats
    if (rng.chance(mainDensity)) {
      const lane = rng.nextInt(0, config.lanes - 1);
      notes.push({
        id: noteId++,
        lane,
        time: beatTime + 2, // 2 second lead-in
        type: "normal",
      });
    }

    // Off-beat subdivisions
    if (config.offBeats && config.subdivisions >= 8) {
      const subStep = beatDuration / 2;
      if (rng.chance(config.noteDensity * 0.5)) {
        const lane = rng.nextInt(0, config.lanes - 1);
        notes.push({
          id: noteId++,
          lane,
          time: beatTime + subStep + 2,
          type: "normal",
        });
      }
    }

    // Polyrhythmic subdivisions (16th notes on hard)
    if (config.polyrhythms && config.subdivisions >= 16) {
      const subStep = beatDuration / 4;
      for (let sub = 1; sub < 4; sub += 2) {
        if (rng.chance(config.noteDensity * 0.25)) {
          const lane = rng.nextInt(0, config.lanes - 1);
          notes.push({
            id: noteId++,
            lane,
            time: beatTime + sub * subStep + 2,
            type: "normal",
          });
        }
      }
    }
  }

  // Sort notes by time
  notes.sort((a, b) => a.time - b.time);

  // Remove notes too close together on the same lane (< 150ms)
  const filtered: Note[] = [];
  const lastTimePerLane = new Map<number, number>();

  for (const note of notes) {
    const lastTime = lastTimePerLane.get(note.lane) ?? -1;
    if (note.time - lastTime >= 0.15) {
      filtered.push(note);
      lastTimePerLane.set(note.lane, note.time);
    }
  }

  return {
    seed,
    difficulty,
    bpm,
    notes: filtered,
    duration: duration + 2, // add lead-in time
  };
}
