/**
 * Vercel Edge Function: AI Content Generation
 *
 * POST /api/generate
 * Body: { campaignId, type, params }
 *
 * This function:
 * 1. Validates the request and checks auth
 * 2. Checks daily generation limits
 * 3. Loads campaign context from Supabase
 * 4. Constructs a system prompt with campaign context
 * 5. Calls the AI API (Claude)
 * 6. Saves the generation to Supabase
 * 7. Returns structured content
 */

import { createClient } from "@supabase/supabase-js";

// Types for the request
interface GenerateRequest {
  campaignId: string;
  type: "npc" | "encounter" | "loot" | "recap";
  params: Record<string, unknown>;
}

// Free tier limit
const FREE_DAILY_LIMIT = 3;
const PRO_DAILY_LIMIT = 100;

export const config = {
  runtime: "edge",
};

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Get auth token from header
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const token = authHeader.slice(7);

  // Initialize Supabase with service role for admin operations
  const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return new Response(JSON.stringify({ error: "Server configuration error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  // Verify the user's JWT
  const supabaseAuth = createClient(
    supabaseUrl,
    process.env.VITE_SUPABASE_ANON_KEY ?? ""
  );
  const {
    data: { user },
    error: authError,
  } = await supabaseAuth.auth.getUser(token);

  if (authError || !user) {
    return new Response(JSON.stringify({ error: "Invalid token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Parse request body
  let body: GenerateRequest;
  try {
    body = (await request.json()) as GenerateRequest;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { campaignId, type, params } = body;

  if (!campaignId || !type || !params) {
    return new Response(
      JSON.stringify({ error: "Missing required fields: campaignId, type, params" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  // Check user profile and generation limits
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    return new Response(JSON.stringify({ error: "User profile not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Check if daily limit needs reset
  const resetAt = new Date(profile.daily_generations_reset_at as string);
  const now = new Date();
  let currentCount = profile.daily_generations_used as number;

  if (now > resetAt) {
    // Reset the counter
    const tomorrow = new Date(now);
    tomorrow.setUTCHours(0, 0, 0, 0);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);

    await supabase
      .from("profiles")
      .update({
        daily_generations_used: 0,
        daily_generations_reset_at: tomorrow.toISOString(),
      })
      .eq("id", user.id);

    currentCount = 0;
  }

  // Check limits
  const tier = profile.subscription_tier as string;
  const limit = tier === "free" ? FREE_DAILY_LIMIT : PRO_DAILY_LIMIT;

  if (currentCount >= limit) {
    return new Response(
      JSON.stringify({
        error: "Daily generation limit reached",
        limit,
        used: currentCount,
        tier,
      }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  }

  // Load campaign context
  const { data: campaign, error: campaignError } = await supabase
    .from("campaigns")
    .select("*")
    .eq("id", campaignId)
    .eq("user_id", user.id)
    .single();

  if (campaignError || !campaign) {
    return new Response(JSON.stringify({ error: "Campaign not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Build AI prompt
  const systemPrompt = buildSystemPrompt(
    campaign as CampaignRow,
    type
  );
  const userPrompt = buildUserPrompt(type, params);

  // Call AI API
  if (!anthropicKey) {
    return new Response(
      JSON.stringify({ error: "AI API not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const aiResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": anthropicKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      console.error("AI API error:", errText);
      return new Response(
        JSON.stringify({ error: "AI generation failed" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const aiData = (await aiResponse.json()) as {
      content: Array<{ type: string; text: string }>;
      usage: { input_tokens: number; output_tokens: number };
    };

    const textContent = aiData.content.find((c) => c.type === "text");
    if (!textContent) {
      return new Response(
        JSON.stringify({ error: "No content in AI response" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    // Parse the JSON from AI response
    let generatedContent: Record<string, unknown>;
    try {
      generatedContent = JSON.parse(textContent.text) as Record<string, unknown>;
    } catch {
      // If AI didn't return valid JSON, wrap it
      generatedContent = { raw: textContent.text };
    }

    // Save generation to database
    const { data: generation, error: genError } = await supabase
      .from("generations")
      .insert({
        campaign_id: campaignId,
        user_id: user.id,
        type,
        input_params: params,
        content: generatedContent,
        is_saved: false,
      })
      .select()
      .single();

    if (genError) {
      console.error("Failed to save generation:", genError);
    }

    // Increment daily count
    await supabase
      .from("profiles")
      .update({ daily_generations_used: currentCount + 1 })
      .eq("id", user.id);

    return new Response(
      JSON.stringify({
        id: generation?.id,
        type,
        content: generatedContent,
        tokensUsed: aiData.usage.input_tokens + aiData.usage.output_tokens,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Generation error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

// --- Prompt builders ---

interface CampaignRow {
  name: string;
  game_system: string;
  setting_description: string | null;
  tone: string;
  custom_tone: string | null;
  party_size: number | null;
  party_level: number | null;
  party_classes: string[];
  context_summary: string | null;
}

function buildSystemPrompt(campaign: CampaignRow, type: string): string {
  const systemName =
    campaign.game_system === "dnd5e"
      ? "Dungeons & Dragons 5th Edition"
      : campaign.game_system === "pf2e"
        ? "Pathfinder 2nd Edition"
        : "a generic fantasy RPG system";

  const toneDesc = campaign.custom_tone ?? campaign.tone.replace(/_/g, " ");

  let contextBlock = "";
  if (campaign.context_summary) {
    contextBlock = `\n\nCAMPAIGN CONTEXT (reference this when relevant):\n${campaign.context_summary}`;
  }

  return `You are a tabletop RPG content generator for ${systemName}. You create high-quality, ready-to-use ${type} content for dungeon masters.

CAMPAIGN: "${campaign.name}"
TONE: ${toneDesc}
${campaign.setting_description ? `WORLD: ${campaign.setting_description}` : ""}
${campaign.party_size ? `PARTY: ${campaign.party_size} players, level ${campaign.party_level ?? "unknown"}` : ""}
${campaign.party_classes.length > 0 ? `CLASSES: ${campaign.party_classes.join(", ")}` : ""}
${contextBlock}

RULES:
- Always respond with valid JSON matching the requested schema
- Be creative but consistent with the campaign's tone and world
- Reference campaign context when available to make content feel connected
- Use ${systemName}-appropriate mechanics and terminology
- Do NOT include copyrighted stat blocks or text from published material
- Generate original content that feels authentic to the system`;
}

function buildUserPrompt(
  type: string,
  params: Record<string, unknown>
): string {
  switch (type) {
    case "npc":
      return `Generate an NPC with the following parameters:
${JSON.stringify(params, null, 2)}

Respond with JSON in this exact format:
{
  "name": "string",
  "race": "string",
  "gender": "string",
  "age": "string (young/middle-aged/old/ancient)",
  "occupation": "string",
  "personality_traits": ["trait1", "trait2", "trait3"],
  "backstory": "2-3 sentence backstory",
  "secret": "A hidden motivation or secret",
  "appearance": "Physical description",
  "voice_notes": "How they speak, verbal tics, accent",
  "stat_block": { "str": 10, "dex": 10, "con": 10, "int": 10, "wis": 10, "cha": 10, "ac": 10, "hp": 10 }
}`;

    case "encounter":
      return `Generate a combat encounter with the following parameters:
${JSON.stringify(params, null, 2)}

Respond with JSON in this exact format:
{
  "difficulty": "string",
  "environment": "string",
  "narrative_hook": "Why this encounter happens, 1-2 sentences",
  "monsters": [
    { "name": "string", "count": 1, "stat_block": { "ac": 13, "hp": 22, "attack": "+4", "damage": "1d8+2" }, "tactics": "How this creature fights" }
  ],
  "terrain_details": "Description of the battlefield and notable features",
  "tactical_notes": "DM tips for running this encounter",
  "xp_reward": 200
}`;

    case "loot":
      return `Generate a loot table with the following parameters:
${JSON.stringify(params, null, 2)}

Respond with JSON in this exact format:
{
  "loot_type": "string",
  "items": [
    { "name": "string", "description": "string", "value": "50 gp", "rarity": "common/uncommon/rare/very rare/legendary", "mechanical_effect": "What it does mechanically, if anything" }
  ],
  "total_value": "string (e.g. '250 gp')"
}`;

    case "recap":
      return `Generate a session recap from these notes:
${JSON.stringify(params, null, 2)}

Respond with JSON in this exact format:
{
  "summary": "A narrative 2-4 paragraph recap of the session",
  "key_events": ["event1", "event2", "event3"],
  "new_npcs": ["NPC names introduced this session"],
  "new_locations": ["Location names visited this session"],
  "unresolved_threads": ["Plot threads left open"]
}`;

    default:
      return `Generate ${type} content with parameters: ${JSON.stringify(params)}. Respond with valid JSON.`;
  }
}
