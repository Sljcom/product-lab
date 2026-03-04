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

    const { campaignId, lootType, partyLevel, theme } = await req.json();
    const ctx = await getCampaignContext(campaignId, authHeader);
    const contextPrompt = buildContextPrompt(ctx);
    const level = partyLevel ?? ctx.partyLevel ?? 5;

    const lootTypeLabel =
      lootType === "hoard"
        ? "treasure hoard"
        : lootType === "shop"
          ? "shop inventory"
          : "individual loot drop";

    const systemPrompt = `You are a tabletop RPG loot generator for ${ctx.gameSystem === "dnd5e" ? "D&D 5th Edition" : ctx.gameSystem === "pf2e" ? "Pathfinder 2nd Edition" : "fantasy RPGs"}. You understand item rarity, level-appropriate treasure, and magic item balance.

Campaign Context:
${contextPrompt}

Generate a ${lootTypeLabel} appropriate for level ${level} characters. Return ONLY valid JSON matching this exact schema:
{
  "loot_type": "${lootType}",
  "party_level": ${level},
  "items": [
    {
      "name": "string",
      "description": "string (1-2 sentences)",
      "value": "string (e.g. '50 gp')",
      "rarity": "common" | "uncommon" | "rare" | "very_rare" | "legendary",
      "mechanical_effect": "string (game mechanics, if magical)"
    }
  ],
  "total_value": "string (e.g. '450 gp')"
}

Generate 4-8 items for hoards, 1-3 for individual drops, and 8-15 for shops.`;

    const userPrompt = `Generate a ${lootTypeLabel} for level ${level} characters.${theme ? `\nTheme/context: ${theme}` : ""}`;

    const aiResponse = await generateWithAI({
      systemPrompt,
      userPrompt,
      maxTokens: 1200,
    });

    let lootData;
    try {
      const jsonMatch = aiResponse.content.match(/\{[\s\S]*\}/);
      lootData = JSON.parse(jsonMatch?.[0] ?? aiResponse.content);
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
      generation_type: "loot",
      tokens_used: aiResponse.tokensUsed,
      model_used: aiResponse.model,
    });

    return new Response(
      JSON.stringify({
        data: { ...lootData, campaign_id: campaignId, is_saved: false },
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
