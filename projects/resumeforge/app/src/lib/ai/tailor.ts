import { getAnthropicClient } from "./client";
import type { ExtractedJDKeywords } from "./keywords";

export interface TailorResult {
  tailoredText: string;
  addedKeywords: string[];
}

export async function tailorResume(
  resumeText: string,
  jdKeywords: ExtractedJDKeywords,
  missingKeywords: string[]
): Promise<TailorResult> {
  const client = getAnthropicClient();

  const message = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 4096,
    system: `You are an expert resume optimization specialist. Your task is to rewrite the provided resume to better match the target job description while following these critical rules:

1. MAINTAIN FACTUAL ACCURACY — Only reframe existing experience. Never fabricate skills, roles, or achievements.
2. SOUND HUMAN AND NATURAL — Rewrites must read like a professional wrote them, not like AI keyword-stuffed them.
3. INCORPORATE MISSING KEYWORDS — Naturally weave the missing keywords into relevant bullet points and sections.
4. PRESERVE STRUCTURE — Keep the same resume format and sections. Don't add or remove sections.
5. PRIORITIZE RELEVANT SKILLS — Reorder skills to put the most relevant ones first.
6. IMPROVE BULLET POINTS — Use strong action verbs, quantify achievements where possible.

Return ONLY the rewritten resume text. No explanations, no commentary.`,
    messages: [
      {
        role: "user",
        content: `Here is the original resume:

${resumeText}

---

Target job requirements:
- Hard Skills: ${jdKeywords.hardSkills.join(", ")}
- Technologies: ${jdKeywords.technologies.join(", ")}
- Soft Skills: ${jdKeywords.softSkills.join(", ")}
- Industry Terms: ${jdKeywords.industryTerms.join(", ")}
- Experience Level: ${jdKeywords.experienceLevel}

Missing keywords to incorporate (if factually possible): ${missingKeywords.join(", ")}

Rewrite the resume to better match these requirements. Return ONLY the rewritten resume text.`,
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Unexpected response type from AI");
  }

  // Determine which missing keywords were actually added
  const tailoredLower = textBlock.text.toLowerCase();
  const addedKeywords = missingKeywords.filter((kw) =>
    tailoredLower.includes(kw.toLowerCase())
  );

  return {
    tailoredText: textBlock.text,
    addedKeywords,
  };
}
