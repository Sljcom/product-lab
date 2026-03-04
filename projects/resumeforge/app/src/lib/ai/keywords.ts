import { getAnthropicClient } from "./client";

export interface ExtractedJDKeywords {
  hardSkills: string[];
  softSkills: string[];
  technologies: string[];
  industryTerms: string[];
  experienceLevel: string;
  jobTitle: string | null;
  companyName: string | null;
}

export async function extractJobKeywords(jobDescription: string): Promise<ExtractedJDKeywords> {
  const client = getAnthropicClient();

  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Extract key requirements from this job description. Return JSON only, no other text.

Job Description:
${jobDescription}

Return this exact JSON structure:
{
  "hardSkills": ["skill1", "skill2"],
  "softSkills": ["skill1", "skill2"],
  "technologies": ["tech1", "tech2"],
  "industryTerms": ["term1", "term2"],
  "experienceLevel": "entry/mid/senior/lead",
  "jobTitle": "extracted job title or null",
  "companyName": "extracted company name or null"
}`,
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Unexpected response type from AI");
  }

  const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to extract JSON from AI response");
  }

  return JSON.parse(jsonMatch[0]) as ExtractedJDKeywords;
}

export function flattenKeywords(extracted: ExtractedJDKeywords): string[] {
  return [
    ...extracted.hardSkills,
    ...extracted.softSkills,
    ...extracted.technologies,
    ...extracted.industryTerms,
  ];
}
