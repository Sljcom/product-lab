import type {
  Encounter,
  EncounterGenerationParams,
  GenerationResult,
  LootGenerationParams,
  LootTable,
  Npc,
  NPCGenerationParams,
  RecapGenerationParams,
  SessionRecap,
} from "@/types/generation";
import { supabase } from "@/lib/supabase";

function parseResponse<T>(
  response: { data: { result: T } | null; error: { message: string } | null },
  functionName: string
): T {
  if (response.error) {
    throw new Error(
      `Failed to call ${functionName}: ${response.error.message}`
    );
  }

  if (!response.data) {
    throw new Error(
      `No data returned from ${functionName}`
    );
  }

  return response.data.result;
}

export async function generateNPC(
  campaignId: string,
  params: NPCGenerationParams
): Promise<GenerationResult<Npc>> {
  const response = await supabase.functions.invoke<{
    result: GenerationResult<Npc>;
  }>("generate-npc", {
    body: { campaignId, ...params },
  });

  return parseResponse(response, "generate-npc");
}

export async function generateEncounter(
  campaignId: string,
  params: EncounterGenerationParams
): Promise<GenerationResult<Encounter>> {
  const response = await supabase.functions.invoke<{
    result: GenerationResult<Encounter>;
  }>("generate-encounter", {
    body: { campaignId, ...params },
  });

  return parseResponse(response, "generate-encounter");
}

export async function generateLoot(
  campaignId: string,
  params: LootGenerationParams
): Promise<GenerationResult<LootTable>> {
  const response = await supabase.functions.invoke<{
    result: GenerationResult<LootTable>;
  }>("generate-loot", {
    body: { campaignId, ...params },
  });

  return parseResponse(response, "generate-loot");
}

export async function generateRecap(
  campaignId: string,
  params: RecapGenerationParams
): Promise<GenerationResult<SessionRecap>> {
  const response = await supabase.functions.invoke<{
    result: GenerationResult<SessionRecap>;
  }>("generate-recap", {
    body: { campaignId, ...params },
  });

  return parseResponse(response, "generate-recap");
}
