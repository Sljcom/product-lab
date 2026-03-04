import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";
import { generateWithAI } from "../_shared/ai-client.ts";
import {
  getCampaignContext,
  buildContextPrompt,
} from "../_shared/campaign-context.ts";
import { checkRateLimit, incrementUsage } from "../_shared/rate-limiter.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const rateLimit = await checkRateLimit(user.id, authHeader);
    if (!rateLimit.allowed) {
      return new Response(
        JSON.stringify({
          error: "Daily generation limit reached",
          remaining: rateLimit.remaining,
          resetsAt: rateLimit.resetsAt,
        }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { campaignId, sessionNumber, rawNotes } = await req.json();
    const ctx = await getCampaignContext(campaignId, authHeader);
    const contextPrompt = buildContextPrompt(ctx);

    const systemPrompt = `You are a tabletop RPG session recap writer. You take DM notes from a session and turn them into a polished, narrative recap that reads like a story.

Campaign Context:
${contextPrompt}

Based on the DM's session notes, generate a structured recap. Reference established campaign elements where relevant. Return ONLY valid JSON matching this exact schema:
{
  "session_number": ${sessionNumber},
  "summary": "string (3-5 paragraph narrative recap of the session)",
  "key_events": ["string (major event 1)", "string (major event 2)"],
  "new_npcs": ["string (name of any new NPC introduced)"],
  "new_locations": ["string (name of any new location visited)"],
  "unresolved_threads": ["string (plot threads left open)"]
}`;

    const userPrompt = `Here are my session ${sessionNumber} notes. Please generate a narrative recap:\n\n${rawNotes}`;

    const aiResponse = await generateWithAI({
      systemPrompt,
      userPrompt,
      maxTokens: 2000,
    });

    let recapData;
    try {
      const jsonMatch = aiResponse.content.match(/\{[\s\S]*\}/);
      recapData = JSON.parse(jsonMatch?.[0] ?? aiResponse.content);
    } catch {
      return new Response(
        JSON.stringify({ error: "Failed to parse AI response" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    await incrementUsage(user.id);

    const serviceClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );
    await serviceClient.from("generations").insert({
      user_id: user.id,
      campaign_id: campaignId,
      generation_type: "recap",
      tokens_used: aiResponse.tokensUsed,
      model_used: aiResponse.model,
    });

    return new Response(
      JSON.stringify({
        data: {
          ...recapData,
          campaign_id: campaignId,
          raw_notes: rawNotes,
        },
        tokensUsed: aiResponse.tokensUsed,
        model: aiResponse.model,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
