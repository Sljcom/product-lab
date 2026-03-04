export interface ExportOptions {
  format: "css" | "tailwind" | "scss" | "json";
  prefix?: string;
  includeNames?: boolean;
}

export interface ExportResult {
  content: string;
  filename: string;
  mimeType: string;
}
