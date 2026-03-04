export type ColorRole =
  | "primary"
  | "secondary"
  | "accent"
  | "neutralLight"
  | "neutralDark";

export interface ExtractedColor {
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
  role: ColorRole;
  label: string;
}

export interface ExtractedPalette {
  colors: ExtractedColor[];
  dominantHex: string;
  colorTemperature: "warm" | "cool" | "neutral";
}

export type ExtractionStatus =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; palette: ExtractedPalette }
  | { status: "error"; error: string };
