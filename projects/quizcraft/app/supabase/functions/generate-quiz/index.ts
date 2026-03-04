// Supabase Edge Function — generates quiz questions via OpenAI
// Deploy with: supabase functions deploy generate-quiz

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");

interface GenerateRequest {
  topic: string;
  count: number;
  difficulty: string;
}

interface QuizQuestion {
  question_text: string;
  options: [string, string, string, string];
  correct_index: number;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  if (!OPENAI_API_KEY) {
    return new Response(JSON.stringify({ error: "OpenAI API key not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { topic, count = 10, difficulty = "medium" } = (await req.json()) as GenerateRequest;

    if (!topic || typeof topic !== "string") {
      return new Response(JSON.stringify({ error: "Topic is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const prompt = `Generate exactly ${count} multiple-choice trivia questions about "${topic}" at ${difficulty} difficulty level.

Each question must have:
- A clear question text
- Exactly 4 answer options
- The index (0-3) of the correct answer

Return ONLY a JSON array with this format:
[
  {
    "question_text": "What is...?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct_index": 0
  }
]

Requirements:
- Questions should be factually accurate
- Wrong answers should be plausible but clearly incorrect
- Vary question types (who, what, when, where, why, how)
- No duplicate questions
- ${difficulty === "easy" ? "Questions should be common knowledge" : difficulty === "hard" ? "Questions should challenge experts" : "Questions should be moderately challenging"}`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a trivia question generator. Always respond with valid JSON arrays only, no markdown." },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return new Response(JSON.stringify({ error: `OpenAI error: ${error}` }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return new Response(JSON.stringify({ error: "No response from AI" }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    const parsed = JSON.parse(content);
    const questions: QuizQuestion[] = parsed.questions ?? parsed;

    return new Response(JSON.stringify({ questions }), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Internal error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
});
