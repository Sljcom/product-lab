import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export interface CampaignContextData {
  name: string;
  gameSystem: string;
  tone: string;
  settingDescription: string | null;
  partySize: number | null;
  partyLevel: number | null;
  partyClasses: string[];
  contextSummary: string | null;
}

export async function getCampaignContext(
  campaignId: string,
  authHeader: string
): Promise<CampaignContextData> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );

  const { data, error } = await supabase
    .from("campaigns")
    .select("*")
    .eq("id", campaignId)
    .single();

  if (error || !data) {
    throw new Error(`Campaign not found: ${error?.message ?? "no data"}`);
  }

  return {
    name: data.name,
    gameSystem: data.game_system,
    tone: data.tone,
    settingDescription: data.setting_description,
    partySize: data.party_size,
    partyLevel: data.party_level,
    partyClasses: data.party_classes ?? [],
    contextSummary: data.context_summary,
  };
}

export function buildContextPrompt(ctx: CampaignContextData): string {
  const parts: string[] = [
    `Campaign: "${ctx.name}"`,
    `Game System: ${ctx.gameSystem === "dnd5e" ? "D&D 5th Edition" : ctx.gameSystem === "pf2e" ? "Pathfinder 2nd Edition" : "Generic Fantasy RPG"}`,
    `Tone: ${ctx.tone.replace("_", " ")}`,
  ];

  if (ctx.partySize && ctx.partyLevel) {
    parts.push(
      `Party: ${ctx.partySize} players, average level ${ctx.partyLevel}`
    );
  }
  if (ctx.partyClasses.length > 0) {
    parts.push(`Classes: ${ctx.partyClasses.join(", ")}`);
  }
  if (ctx.settingDescription) {
    parts.push(`Setting: ${ctx.settingDescription}`);
  }
  if (ctx.contextSummary) {
    parts.push(`Campaign Context: ${ctx.contextSummary}`);
  }

  return parts.join("\n");
}
