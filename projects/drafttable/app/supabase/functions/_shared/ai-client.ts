interface AIGenerationOptions {
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
}

interface AIResponse {
  content: string;
  tokensUsed: number;
  model: string;
}

export async function generateWithAI(
  options: AIGenerationOptions
): Promise<AIResponse> {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY not configured");
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: options.maxTokens ?? 2000,
      system: options.systemPrompt,
      messages: [{ role: "user", content: options.userPrompt }],
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`AI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  const textBlock = data.content?.find(
    (block: { type: string }) => block.type === "text"
  );

  return {
    content: textBlock?.text ?? "",
    tokensUsed:
      (data.usage?.input_tokens ?? 0) + (data.usage?.output_tokens ?? 0),
    model: data.model ?? "claude-sonnet-4-20250514",
  };
}
