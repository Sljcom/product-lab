import { PIECE_DEFINITIONS } from "./pieces.js";
import { SeededRNG } from "./rng.js";

/**
 * 7-bag randomizer: generates one of each piece per bag.
 * Ensures fair piece distribution — you'll never go more than
 * 12 pieces without seeing a specific piece.
 */
export class PieceBag {
  private rng: SeededRNG;
  private currentBag: string[] = [];

  constructor(seed: number) {
    this.rng = new SeededRNG(seed);
    this.fillBag();
  }

  private fillBag(): void {
    this.currentBag = PIECE_DEFINITIONS.map((p) => p.id);
    this.rng.shuffle(this.currentBag);
  }

  next(): string {
    if (this.currentBag.length === 0) {
      this.fillBag();
    }
    return this.currentBag.pop()!;
  }

  peek(count: number): string[] {
    const result: string[] = [];
    const tempBag = [...this.currentBag];
    const tempRng = new SeededRNG(this.rng.nextInt(0, 2147483647));

    for (let i = 0; i < count; i++) {
      if (tempBag.length === 0) {
        const newBag = PIECE_DEFINITIONS.map((p) => p.id);
        tempRng.shuffle(newBag);
        tempBag.push(...newBag);
      }
      result.push(tempBag.pop()!);
    }

    return result;
  }
}
