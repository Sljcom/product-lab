// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdf = require("pdf-parse") as (buffer: Buffer) => Promise<{ text: string }>;

export async function parsePdf(buffer: Buffer): Promise<string> {
  const data = await pdf(buffer);
  if (!data.text || data.text.trim().length === 0) {
    throw new Error("Could not extract text from PDF. The file may be image-based or empty.");
  }
  return data.text.trim();
}
