import { NextResponse } from "next/server";
import { scoreRequestSchema } from "@/validations/tailoring";
import { extractJobKeywords, flattenKeywords } from "@/lib/ai/keywords";
import { calculateMatchScore } from "@/lib/ai/score";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = scoreRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { resumeText, jobDescription } = parsed.data;

    const jdKeywords = await extractJobKeywords(jobDescription);
    const allKeywords = flattenKeywords(jdKeywords);
    const { score, keywords } = calculateMatchScore(resumeText, allKeywords);

    return NextResponse.json({ score, keywords });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Scoring failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
