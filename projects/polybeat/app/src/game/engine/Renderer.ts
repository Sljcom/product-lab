import { LANE_COLORS } from "@/lib/constants.ts";
import type { HitGrade, LevelConfig } from "@/types/game.ts";

interface HitEffect {
  x: number;
  y: number;
  color: string;
  grade: HitGrade;
  startTime: number;
  duration: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
  size: number;
}

const HIT_ZONE_Y_RATIO = 0.85; // hit zone at 85% from top
const NOTE_SPEED = 300; // pixels per second of fall speed
const NOTE_SIZE = 36;

export class Renderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private effects: HitEffect[] = [];
  private particles: Particle[] = [];
  private laneFlash = new Map<number, number>();
  private bgPulse = 0;
  private width = 0;
  private height = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.resize();
  }

  resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);
  }

  private get hitZoneY(): number {
    return this.height * HIT_ZONE_Y_RATIO;
  }

  private getLaneX(lane: number, totalLanes: number): number {
    const totalWidth = totalLanes * (NOTE_SIZE + 40);
    const startX = (this.width - totalWidth) / 2;
    return startX + lane * (NOTE_SIZE + 40) + (NOTE_SIZE + 40) / 2;
  }

  render(
    currentTime: number,
    level: LevelConfig,
    combo: number,
    score: number,
    accuracy: number,
    hitNotes: Set<number>,
  ): void {
    const { ctx } = this;
    const now = performance.now();

    // Clear
    ctx.fillStyle = `rgba(10, 10, 15, ${0.95 + this.bgPulse * 0.02})`;
    ctx.fillRect(0, 0, this.width, this.height);

    // Decay background pulse
    this.bgPulse *= 0.95;

    // Draw lanes
    this.drawLanes(level.notes[0] ? level.difficulty === "easy" ? 2 : 4 : 4, now);

    // Draw hit zone line
    this.drawHitZone(level.difficulty === "easy" ? 2 : 4);

    // Draw notes
    this.drawNotes(currentTime, level, hitNotes);

    // Draw particles
    this.updateAndDrawParticles(now);

    // Draw hit effects
    this.updateAndDrawEffects(now);

    // Draw HUD
    this.drawHUD(combo, score, accuracy, currentTime, level.duration);
  }

  private drawLanes(totalLanes: number, _now: number): void {
    const { ctx } = this;

    for (let i = 0; i < totalLanes; i++) {
      const x = this.getLaneX(i, totalLanes);
      const laneWidth = NOTE_SIZE + 20;

      // Lane background
      ctx.fillStyle = "rgba(18, 18, 26, 0.5)";
      ctx.fillRect(x - laneWidth / 2, 0, laneWidth, this.height);

      // Lane borders
      ctx.strokeStyle = "rgba(42, 42, 62, 0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - laneWidth / 2, 0);
      ctx.lineTo(x - laneWidth / 2, this.height);
      ctx.moveTo(x + laneWidth / 2, 0);
      ctx.lineTo(x + laneWidth / 2, this.height);
      ctx.stroke();

      // Lane flash on hit
      const flashTime = this.laneFlash.get(i);
      if (flashTime !== undefined) {
        const elapsed = performance.now() - flashTime;
        if (elapsed < 150) {
          const alpha = (1 - elapsed / 150) * 0.3;
          ctx.fillStyle = LANE_COLORS[i]!.replace(")", `, ${alpha})`).replace("var(--color-", "");
          // Use the actual hex color
          const colors = ["#00f5ff", "#ff00e5", "#ff6b35", "#8b5cf6"];
          ctx.fillStyle = `${colors[i]}${Math.floor(alpha * 255).toString(16).padStart(2, "0")}`;
          ctx.fillRect(x - laneWidth / 2, 0, laneWidth, this.height);
        } else {
          this.laneFlash.delete(i);
        }
      }
    }
  }

  private drawHitZone(totalLanes: number): void {
    const { ctx } = this;
    const y = this.hitZoneY;
    const firstX = this.getLaneX(0, totalLanes) - (NOTE_SIZE + 20) / 2;
    const lastX = this.getLaneX(totalLanes - 1, totalLanes) + (NOTE_SIZE + 20) / 2;

    // Glowing hit line
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#00f5ff";
    ctx.strokeStyle = "#00f5ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(firstX, y);
    ctx.lineTo(lastX, y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Target circles at each lane
    for (let i = 0; i < totalLanes; i++) {
      const x = this.getLaneX(i, totalLanes);
      ctx.strokeStyle = "rgba(136, 136, 160, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, NOTE_SIZE / 2 + 4, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  private drawNotes(
    currentTime: number,
    level: LevelConfig,
    hitNotes: Set<number>,
  ): void {
    const { ctx } = this;
    const totalLanes = level.difficulty === "easy" ? 2 : 4;
    const colors = ["#00f5ff", "#ff00e5", "#ff6b35", "#8b5cf6"];

    for (const note of level.notes) {
      if (hitNotes.has(note.id)) continue;

      const timeDiff = note.time - currentTime;
      const y = this.hitZoneY - timeDiff * NOTE_SPEED;

      // Only draw visible notes
      if (y < -NOTE_SIZE || y > this.height + NOTE_SIZE) continue;

      const x = this.getLaneX(note.lane, totalLanes);
      const color = colors[note.lane] ?? "#00f5ff";

      // Note glow
      ctx.shadowBlur = 12;
      ctx.shadowColor = color;

      // Draw note shape based on lane
      ctx.fillStyle = color;
      ctx.beginPath();

      switch (note.lane) {
        case 0: // Diamond
          ctx.moveTo(x, y - NOTE_SIZE / 2);
          ctx.lineTo(x + NOTE_SIZE / 2, y);
          ctx.lineTo(x, y + NOTE_SIZE / 2);
          ctx.lineTo(x - NOTE_SIZE / 2, y);
          break;
        case 1: // Circle
          ctx.arc(x, y, NOTE_SIZE / 2, 0, Math.PI * 2);
          break;
        case 2: // Square
          ctx.rect(x - NOTE_SIZE / 2, y - NOTE_SIZE / 2, NOTE_SIZE, NOTE_SIZE);
          break;
        case 3: // Hexagon
          for (let a = 0; a < 6; a++) {
            const angle = (Math.PI / 3) * a - Math.PI / 6;
            const px = x + (NOTE_SIZE / 2) * Math.cos(angle);
            const py = y + (NOTE_SIZE / 2) * Math.sin(angle);
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          break;
      }

      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  addHitEffect(lane: number, totalLanes: number, grade: HitGrade): void {
    const colors = ["#00f5ff", "#ff00e5", "#ff6b35", "#8b5cf6"];
    const gradeColors: Record<HitGrade, string> = {
      perfect: "#adff2f",
      great: "#00f5ff",
      good: "#ff6b35",
      miss: "#ff2d55",
    };

    const x = this.getLaneX(lane, totalLanes);
    const y = this.hitZoneY;

    this.effects.push({
      x,
      y,
      color: gradeColors[grade],
      grade,
      startTime: performance.now(),
      duration: 500,
    });

    // Particles on hit (not miss)
    if (grade !== "miss") {
      const color = colors[lane] ?? "#00f5ff";
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
        const speed = 100 + Math.random() * 150;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          life: 1,
          maxLife: 1,
          size: 3 + Math.random() * 3,
        });
      }

      this.laneFlash.set(lane, performance.now());
      this.bgPulse = Math.min(this.bgPulse + 0.3, 1);
    }
  }

  private updateAndDrawEffects(now: number): void {
    const { ctx } = this;
    const gradeLabels: Record<HitGrade, string> = {
      perfect: "PERFECT",
      great: "GREAT",
      good: "GOOD",
      miss: "MISS",
    };

    this.effects = this.effects.filter((e) => {
      const elapsed = now - e.startTime;
      if (elapsed > e.duration) return false;

      const progress = elapsed / e.duration;
      const alpha = 1 - progress;
      const scale = 1 + progress * 0.5;
      const offsetY = -progress * 40;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `bold ${Math.round(16 * scale)}px "Space Grotesk", sans-serif`;
      ctx.fillStyle = e.color;
      ctx.textAlign = "center";
      ctx.fillText(gradeLabels[e.grade], e.x, e.y + offsetY);
      ctx.restore();

      return true;
    });
  }

  private updateAndDrawParticles(now: number): void {
    const { ctx } = this;
    const dt = 1 / 60;

    this.particles = this.particles.filter((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 200 * dt; // gravity
      p.life -= dt * 2;

      if (p.life <= 0) return false;

      const alpha = p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      return true;
    });

    // Suppress unused variable
    void now;
  }

  private drawHUD(
    combo: number,
    score: number,
    accuracy: number,
    currentTime: number,
    duration: number,
  ): void {
    const { ctx } = this;
    const padding = 16;

    // Score (top-left)
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillStyle = "#f0f0f5";
    ctx.textAlign = "left";
    ctx.fillText(score.toLocaleString(), padding, 36);

    // Accuracy (top-right)
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    ctx.fillText(`${accuracy.toFixed(1)}%`, this.width - padding, 36);

    // Combo (top-center)
    if (combo > 0) {
      ctx.textAlign = "center";
      const comboScale = combo >= 20 ? 1.2 : combo >= 10 ? 1.1 : 1;
      ctx.font = `700 ${Math.round(28 * comboScale)}px "JetBrains Mono", monospace`;
      if (combo >= 20) ctx.fillStyle = "#ff6b35";
      else if (combo >= 10) ctx.fillStyle = "#adff2f";
      else ctx.fillStyle = "#00f5ff";
      ctx.fillText(`${combo}x`, this.width / 2, 36);
    }

    // Progress bar (bottom)
    const progress = Math.min(currentTime / duration, 1);
    const barY = this.height - 4;
    ctx.fillStyle = "rgba(42, 42, 62, 0.5)";
    ctx.fillRect(0, barY, this.width, 4);
    const gradient = ctx.createLinearGradient(0, barY, this.width * progress, barY);
    gradient.addColorStop(0, "#00f5ff");
    gradient.addColorStop(1, "#ff00e5");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, barY, this.width * progress, 4);
  }

  destroy(): void {
    this.effects = [];
    this.particles = [];
    this.laneFlash.clear();
  }
}
