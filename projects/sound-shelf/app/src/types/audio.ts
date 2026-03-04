export type SoundCategory = "nature" | "urban" | "noise" | "lofi";

export interface Sound {
  id: string;
  name: string;
  category: SoundCategory;
  icon: string;
  accentColor: string;
  storageKey: string;
  isPro: boolean;
  defaultVolume: number;
}

export interface ActiveSound {
  soundId: string;
  volume: number; // 0–1
  isPlaying: boolean;
}
