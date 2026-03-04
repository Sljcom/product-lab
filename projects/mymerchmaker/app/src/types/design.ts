export interface Design {
  id: string;
  user_id: string | null;
  session_id: string | null;
  product_id: string;
  image_url: string;
  prompt: string | null;
  style: AIStyle | null;
  is_ai: boolean;
  created_at: string;
}

export type AIStyle = "cartoon" | "pop-art" | "watercolor" | "line-art" | "pixel-art" | "sticker";

export const AI_STYLES: Array<{ id: AIStyle; name: string; description: string }> = [
  { id: "cartoon", name: "Cartoon", description: "Fun, animated cartoon style" },
  { id: "pop-art", name: "Pop Art", description: "Bold colors, Andy Warhol inspired" },
  { id: "watercolor", name: "Watercolor", description: "Soft, artistic watercolor painting" },
  { id: "line-art", name: "Line Art", description: "Clean, minimalist line drawing" },
  { id: "pixel-art", name: "Pixel Art", description: "Retro pixel art style" },
  { id: "sticker", name: "Sticker", description: "Die-cut sticker style with outline" },
];

export interface AIGenerationRequest {
  prompt: string;
  count?: number;
}

export interface AIGenerationResponse {
  images: string[];
}

export interface AIStyleTransferRequest {
  image_url: string;
  style: AIStyle;
}

export interface AIStyleTransferResponse {
  image_url: string;
}
