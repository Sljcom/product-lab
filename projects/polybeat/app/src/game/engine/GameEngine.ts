import { generateLevel } from "./BeatGenerator.ts";
import { AudioEngine } from "./AudioEngine.ts";
import { ScoreManager } from "./ScoreManager.ts";
import { Renderer } from "./Renderer.ts";
import { LANE_KEYS, SCORING } from "@/lib/constants.ts";
import type { Difficulty, GameScore, LevelConfig, HitGrade } from "@/types/game.ts";

export interface GameCallbacks {
  onCountdownTick: (count: number) => void;
  onGameStart: () => void;
  onGameEnd: (score: GameScore) => void;
  onHit: (grade: HitGrade, combo: number) => void;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private renderer: Renderer;
  private audio: AudioEngine;
  private scoreManager: ScoreManager;
  private level: LevelConfig | null = null;
  private animationId: number | null = null;
  private startTime = 0;
  private playing = false;
  private callbacks: GameCallbacks;
  private boundKeyDown: ((e: KeyboardEvent) => void) | null = null;
  private boundTouchStart: ((e: TouchEvent) => void) | null = null;
  private boundResize: (() => void) | null = null;
  private lastMetronomeBeat = -1;

  constructor(canvas: HTMLCanvasElement, callbacks: GameCallbacks) {
    this.canvas = canvas;
    this.renderer = new Renderer(canvas);
    this.audio = new AudioEngine();
    this.scoreManager = new ScoreManager();
    this.callbacks = callbacks;
  }

  async startGame(seed: number, difficulty: Difficulty): Promise<void> {
    // Initialize audio
    this.audio.init();
    await this.audio.resume();

    // Generate level
    this.level = generateLevel(seed, difficulty);
    this.scoreManager.reset();

    // Setup input
    this.setupInput();
    this.setupResize();

    // Countdown
    for (let i = 3; i > 0; i--) {
      this.callbacks.onCountdownTick(i);
      await this.sleep(1000);
    }

    // Start
    this.playing = true;
    this.startTime = performance.now() / 1000;
    this.callbacks.onGameStart();
    this.lastMetronomeBeat = -1;
    this.gameLoop();
  }

  private gameLoop = (): void => {
    if (!this.playing || !this.level) return;

    const currentTime = performance.now() / 1000 - this.startTime;

    // Check for missed notes (passed 100ms beyond hit zone)
    for (const note of this.level.notes) {
      if (this.scoreManager.isNoteHit(note.id)) continue;
      const timeDiff = (currentTime - note.time) * 1000;
      if (timeDiff > SCORING.good.window) {
        this.scoreManager.registerMiss(note.id);
        this.callbacks.onHit("miss", 0);
        this.audio.playMiss();
      }
    }

    // Metronome ticks
    if (this.level.bpm > 0) {
      const beatDuration = 60 / this.level.bpm;
      const currentBeat = Math.floor(currentTime / beatDuration);
      if (currentBeat > this.lastMetronomeBeat && currentTime > 0) {
        this.lastMetronomeBeat = currentBeat;
        this.audio.playMetronomeTick(undefined, currentBeat % 4 === 0);
      }
    }

    // Render
    const hitNotes = new Set(
      this.level.notes
        .filter((n) => this.scoreManager.isNoteHit(n.id))
        .map((n) => n.id),
    );

    this.renderer.render(
      currentTime,
      this.level,
      this.scoreManager.getCombo(),
      this.scoreManager.getScore(),
      this.scoreManager.getAccuracy(),
      hitNotes,
    );

    // Check if level is complete
    if (currentTime >= this.level.duration) {
      this.endGame();
      return;
    }

    this.animationId = requestAnimationFrame(this.gameLoop);
  };

  private handleInput(lane: number): void {
    if (!this.playing || !this.level) return;

    const currentTime = performance.now() / 1000 - this.startTime;
    const result = this.scoreManager.judgeHit(lane, currentTime, this.level.notes);
    const totalLanes = this.level.difficulty === "easy" ? 2 : 4;

    if (result) {
      this.audio.playLaneSound(result.note.lane);
      this.renderer.addHitEffect(result.note.lane, totalLanes, result.grade);
      this.callbacks.onHit(result.grade, this.scoreManager.getCombo());
    } else {
      // No note nearby — play a muted tap sound
      this.renderer.addHitEffect(lane, totalLanes, "miss");
    }
  }

  private setupInput(): void {
    this.boundKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const laneIndex = LANE_KEYS.indexOf(key as typeof LANE_KEYS[number]);
      if (laneIndex >= 0) {
        e.preventDefault();
        this.handleInput(laneIndex);
      }
    };

    this.boundTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      const totalLanes = this.level?.difficulty === "easy" ? 2 : 4;
      const rect = this.canvas.getBoundingClientRect();

      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        if (!touch) continue;
        const x = touch.clientX - rect.left;
        const laneWidth = rect.width / totalLanes;
        const lane = Math.min(Math.floor(x / laneWidth), totalLanes - 1);
        this.handleInput(lane);
      }
    };

    document.addEventListener("keydown", this.boundKeyDown);
    this.canvas.addEventListener("touchstart", this.boundTouchStart, { passive: false });
  }

  private setupResize(): void {
    this.boundResize = () => {
      this.renderer.resize();
    };
    window.addEventListener("resize", this.boundResize);
  }

  private endGame(): void {
    this.playing = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.callbacks.onGameEnd(this.scoreManager.getFinalScore());
  }

  setVolume(volume: number): void {
    this.audio.volume = volume;
  }

  destroy(): void {
    this.playing = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.boundKeyDown) {
      document.removeEventListener("keydown", this.boundKeyDown);
    }
    if (this.boundTouchStart) {
      this.canvas.removeEventListener("touchstart", this.boundTouchStart);
    }
    if (this.boundResize) {
      window.removeEventListener("resize", this.boundResize);
    }
    this.audio.destroy();
    this.renderer.destroy();
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
