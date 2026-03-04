import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateBingoCard } from "@/lib/generators/bingo";
import { generateWordSearch } from "@/lib/generators/wordsearch";

const GenerateSchema = z.object({
  type: z.enum(["bingo", "wordsearch"]),
  theme: z.string().min(1).max(100).trim(),
  customWords: z.array(z.string().max(50)).max(30).optional().default([]),
  useThemeWords: z.boolean().optional().default(true),
  gridSize: z.number().int().optional(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional().default("medium"),
  freeSpace: z.boolean().optional().default(true),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = GenerateSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid input", details: result.error.flatten() },
      { status: 400 }
    );
  }

  const { type, theme, customWords, useThemeWords, gridSize, difficulty, freeSpace } =
    result.data;

  if (type === "bingo") {
    const validGridSize = ([4, 5] as const).includes(gridSize as 4 | 5)
      ? (gridSize as 4 | 5)
      : 5;
    const card = generateBingoCard({
      theme,
      customWords,
      useThemeWords,
      gridSize: validGridSize,
      freeSpace,
    });
    return NextResponse.json({ card });
  } else {
    const validGridSize = ([10, 15, 20] as const).includes(gridSize as 10 | 15 | 20)
      ? (gridSize as 10 | 15 | 20)
      : 15;
    const wordSearch = generateWordSearch({
      theme,
      customWords,
      useThemeWords,
      gridSize: validGridSize,
      difficulty,
    });
    return NextResponse.json({ wordSearch });
  }
}
