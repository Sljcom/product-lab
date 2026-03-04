export type ShelfVisibility = "public" | "private";

export interface ShelfSound {
  id: string;
  volume: number; // 0–1
}

export interface Shelf {
  id: string;
  userId: string;
  name: string;
  slug: string;
  sounds: ShelfSound[];
  visibility: ShelfVisibility;
  playCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ShelfWithCreator extends Shelf {
  creator: {
    username: string;
    displayName: string | null;
  };
}
