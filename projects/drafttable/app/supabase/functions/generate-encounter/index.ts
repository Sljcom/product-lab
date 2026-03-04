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

    const { campaignId, difficulty, environment, narrativeContext } =
      await req.json();
    const ctx = await getCampaignContext(campaignId, authHeader);
    const contextPrompt = buildContextPrompt(ctx);

    const systemPrompt = `You are a tabletop RPG encounter designer for ${ctx.gameSystem === "dnd5e" ? "D&D 5th Edition" : ctx.gameSystem === "pf2e" ? "Pathfinder 2nd Edition" : "fantasy RPGs"}. You understand encounter balance, challenge ratings, and tactical combat.

Campaign Context:
${contextPrompt}

Generate a balanced combat encounter. Return ONLY valid JSON matching this exact schema:
{
  "difficulty": "${difficulty}",
  "environment": "string (vivid description of the battle location)",
  "narrative_hook": "string (why this encounter happens, ties to campaign)",
  "monsters": [
    {
      "name": "string",
      "count": number,
      "stat_block": {"ac": number, "hp": number, "challenge_rating": "string"},
      "tactics": "string (how this monster fights)"
    }
  ],
  "terrain_details": "string (environmental hazards, cover, terrain features)",
  "tactical_notes": "string (DM tips for running this encounter)",
  "xp_reward": number
}`;

    const userPrompt = `Generate a ${difficulty} difficulty encounter${environment ? ` set in: ${environment}` : ""}.${narrativeContext ? `\nNarrative context: ${narrativeContext}` : ""}${ctx.partyLevel ? `\nParty level: ${ctx.partyLevel}, size: ${ctx.partySize ?? 4}` : ""}`;

    const aiResponse = await generateWithAI({
      systemPrompt,
      userPrompt,
      maxTokens: 1500,
    });

    let encounterData;
    try {
      const jsonMatch = aiResponse.content.match(/\{[\s\S]*\}/);
      encounterData = JSON.parse(jsonMatch?.[0] ?? aiResponse.content);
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
      generation_type: "encounter",
      tokens_used: aiResponse.tokensUsed,
      model_used: aiResponse.model,
    });

    return new Response(
      JSON.stringify({
        data: { ...encounterData, campaign_id: campaignId, is_saved: false },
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
