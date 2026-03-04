// Supabase Edge Function: analyze-mood
// Analyzes transcribed text for mood and formats journal entry using GPT-4o-mini

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const MOOD_OPTIONS = [
  "happy",
  "sad",
  "anxious",
  "calm",
  "angry",
  "excited",
  "grateful",
  "nostalgic",
  "stressed",
  "neutral",
] as const;

interface AnalysisResult {
  formatted_entry: string;
  mood_primary: string;
  mood_secondary: string[];
  mood_intensity: number;
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "authorization, content-type",
      },
    });
  }

  try {
    // Verify auth
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const token = authHeader.replace("Bearer ", "");
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Invalid token" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "OpenAI API key not configured" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const body = (await req.json()) as { transcription: string };
    const { transcription } = body;

    if (!transcription || transcription.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: "No transcription provided" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = `You are a journal entry formatter and mood analyst. Given a raw voice transcription, you must:

1. Format it into a clean, readable journal entry:
   - Fix punctuation and capitalization
   - Remove filler words (um, uh, like, you know) while preserving the speaker's voice
   - Add paragraph breaks based on topic shifts
   - Keep the first-person perspective

2. Analyze the emotional tone and return:
   - primary mood: the single strongest emotion from this list: ${MOOD_OPTIONS.join(", ")}
   - secondary moods: 0-2 additional emotions present (from the same list)
   - intensity: a number from 0 to 1 indicating emotional intensity (0.5 = moderate)

Return ONLY valid JSON in this exact format:
{
  "formatted_entry": "The cleaned up journal entry text...",
  "mood_primary": "calm",
  "mood_secondary": ["grateful"],
  "mood_intensity": 0.6
}`;

    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: transcription },
          ],
          temperature: 0.3,
          max_tokens: 2000,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!openaiResponse.ok) {
      const errBody = await openaiResponse.text();
      console.error("OpenAI API error:", errBody);
      return new Response(
        JSON.stringify({ error: "Analysis failed" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const openaiResult = (await openaiResponse.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    const content = openaiResult.choices[0]?.message?.content;

    if (!content) {
      return new Response(
        JSON.stringify({ error: "Empty response from AI" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const analysis = JSON.parse(content) as AnalysisResult;

    // Validate mood values
    if (!MOOD_OPTIONS.includes(analysis.mood_primary as typeof MOOD_OPTIONS[number])) {
      analysis.mood_primary = "neutral";
    }
    analysis.mood_secondary = analysis.mood_secondary.filter((m) =>
      MOOD_OPTIONS.includes(m as typeof MOOD_OPTIONS[number])
    );
    analysis.mood_intensity = Math.max(0, Math.min(1, analysis.mood_intensity));

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
