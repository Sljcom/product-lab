import type { KeywordAnalysis } from "@/types/database";

export function calculateMatchScore(
  resumeText: string,
  jdKeywords: string[]
): { score: number; keywords: KeywordAnalysis } {
  const resumeLower = resumeText.toLowerCase();
  const matched: string[] = [];
  const missing: string[] = [];

  for (const keyword of jdKeywords) {
    const keywordLower = keyword.toLowerCase();
    // Check for exact match or partial match (e.g., "React" matches "React.js")
    if (
      resumeLower.includes(keywordLower) ||
      keywordLower.split(/\s+/).every((word) => resumeLower.includes(word))
    ) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  }

  const total = jdKeywords.length;
  const score = total > 0 ? Math.round((matched.length / total) * 100) : 0;

  return {
    score,
    keywords: {
      matched,
      missing,
      added: [],
    },
  };
}

export function getScoreColor(score: number): "red" | "yellow" | "green" {
  if (score < 50) return "red";
  if (score < 75) return "yellow";
  return "green";
}
