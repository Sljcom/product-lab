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

    const { campaignId, role, mode, traits, connections } = await req.json();
    const ctx = await getCampaignContext(campaignId, authHeader);
    const contextPrompt = buildContextPrompt(ctx);

    const systemPrompt = `You are a tabletop RPG content generator specialized in creating NPCs. You understand ${ctx.gameSystem === "dnd5e" ? "D&D 5th Edition" : ctx.gameSystem === "pf2e" ? "Pathfinder 2nd Edition" : "fantasy RPG"} mechanics and lore.

Campaign Context:
${contextPrompt}

Generate an NPC that fits naturally into this campaign world. Return ONLY valid JSON matching this exact schema:
{
  "name": "string",
  "race": "string",
  "gender": "string",
  "age": "string (e.g. 'middle-aged', 'elderly')",
  "occupation": "string",
  "importance": "minor" | "supporting" | "major",
  "personality_traits": ["string", "string", "string"],
  "backstory": "string (2-4 sentences)",
  "secret": "string (1-2 sentences, something hidden about them)",
  "appearance": "string (2-3 sentences, physical description)",
  "voice_notes": "string (how they speak, mannerisms, accent)",
  "stat_block": null
}`;

    const detailedExtra =
      mode === "detailed"
        ? `\nMake the NPC detailed with a rich backstory, complex motivations, and connections to the campaign world.${traits?.length ? `\nPersonality traits to incorporate: ${traits.join(", ")}` : ""}${connections?.length ? `\nConnections to existing campaign elements: ${connections.join(", ")}` : ""}`
        : "\nKeep the NPC concise but interesting.";

    const userPrompt = `Generate an NPC with the role/type: "${role}".${detailedExtra}`;

    const aiResponse = await generateWithAI({
      systemPrompt,
      userPrompt,
      maxTokens: mode === "detailed" ? 1500 : 800,
    });

    let npcData;
    try {
      const jsonMatch = aiResponse.content.match(/\{[\s\S]*\}/);
      npcData = JSON.parse(jsonMatch?.[0] ?? aiResponse.content);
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

    // Log generation
    const serviceClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );
    await serviceClient.from("generations").insert({
      user_id: user.id,
      campaign_id: campaignId,
      generation_type: "npc",
      tokens_used: aiResponse.tokensUsed,
      model_used: aiResponse.model,
    });

    return new Response(
      JSON.stringify({
        data: { ...npcData, campaign_id: campaignId, is_saved: false },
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
