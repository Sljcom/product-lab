import { SCORING, MAX_COMBO_MULTIPLIER, GRADE_THRESHOLDS } from "@/lib/constants.ts";
import type { Note, HitGrade, HitResult, GameScore } from "@/types/game.ts";

export class ScoreManager {
  private results: HitResult[] = [];
  private combo = 0;
  private maxCombo = 0;
  private score = 0;
  private counts = { perfect: 0, great: 0, good: 0, miss: 0 };
  private hitNoteIds = new Set<number>();

  reset(): void {
    this.results = [];
    this.combo = 0;
    this.maxCombo = 0;
    this.score = 0;
    this.counts = { perfect: 0, great: 0, good: 0, miss: 0 };
    this.hitNoteIds.clear();
  }

  /** Judge a hit attempt against the closest note in the lane */
  judgeHit(
    lane: number,
    currentTime: number,
    notes: Note[],
  ): { grade: HitGrade; note: Note } | null {
    // Find the closest unhit note in this lane within the good window
    let closest: Note | null = null;
    let closestDelta = Infinity;

    for (const note of notes) {
      if (note.lane !== lane) continue;
      if (this.hitNoteIds.has(note.id)) continue;

      const delta = Math.abs(currentTime - note.time) * 1000; // to ms
      if (delta < closestDelta && delta <= SCORING.good.window) {
        closest = note;
        closestDelta = delta;
      }
    }

    if (!closest) return null;

    const deltaMs = closestDelta;
    let grade: HitGrade;

    if (deltaMs <= SCORING.perfect.window) {
      grade = "perfect";
    } else if (deltaMs <= SCORING.great.window) {
      grade = "great";
    } else {
      grade = "good";
    }

    this.hitNoteIds.add(closest.id);
    this.registerHit(grade, deltaMs, closest.id);

    return { grade, note: closest };
  }

  /** Register a miss for a note that passed the hit zone */
  registerMiss(noteId: number): void {
    if (this.hitNoteIds.has(noteId)) return;
    this.hitNoteIds.add(noteId);
    this.registerHit("miss", 0, noteId);
  }

  private registerHit(grade: HitGrade, deltaMs: number, noteId: number): void {
    this.counts[grade]++;

    if (grade === "miss") {
      this.combo = 0;
    } else {
      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }
      const multiplier = Math.min(Math.floor(this.combo / 10) + 1, MAX_COMBO_MULTIPLIER);
      this.score += SCORING[grade].points * multiplier;
    }

    this.results.push({
      noteId,
      grade,
      timeDelta: deltaMs,
    });
  }

  isNoteHit(noteId: number): boolean {
    return this.hitNoteIds.has(noteId);
  }

  getCombo(): number {
    return this.combo;
  }

  getScore(): number {
    return this.score;
  }

  getAccuracy(): number {
    const total = this.counts.perfect + this.counts.great + this.counts.good + this.counts.miss;
    if (total === 0) return 100;
    const weightedScore =
      this.counts.perfect * 100 +
      this.counts.great * 75 +
      this.counts.good * 50 +
      this.counts.miss * 0;
    return weightedScore / total;
  }

  getFinalScore(): GameScore {
    const accuracy = this.getAccuracy();
    let grade: GameScore["grade"];
    if (accuracy >= GRADE_THRESHOLDS.S) grade = "S";
    else if (accuracy >= GRADE_THRESHOLDS.A) grade = "A";
    else if (accuracy >= GRADE_THRESHOLDS.B) grade = "B";
    else if (accuracy >= GRADE_THRESHOLDS.C) grade = "C";
    else grade = "D";

    return {
      accuracy,
      score: this.score,
      maxCombo: this.maxCombo,
      perfect: this.counts.perfect,
      great: this.counts.great,
      good: this.counts.good,
      miss: this.counts.miss,
      grade,
    };
  }
}
