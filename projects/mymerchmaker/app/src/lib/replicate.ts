const REPLICATE_BASE = "https://api.replicate.com/v1";

async function replicateFetch(path: string, options?: RequestInit) {
  const res = await fetch(`${REPLICATE_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.REPLICATE_API_TOKEN}`,
      "Content-Type": "application/json",
      Prefer: "wait",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Replicate API error ${res.status}: ${text}`);
  }

  return res.json();
}

export async function generateImage(prompt: string): Promise<string[]> {
  const result = await replicateFetch("/predictions", {
    method: "POST",
    body: JSON.stringify({
      model: "stability-ai/sdxl",
      input: {
        prompt,
        num_outputs: 4,
        width: 1024,
        height: 1024,
      },
    }),
  }) as { output?: string[] };

  return result.output ?? [];
}

export async function styleTransfer(imageUrl: string, style: string): Promise<string> {
  const stylePrompts: Record<string, string> = {
    cartoon: "cartoon style, animated, colorful, fun",
    "pop-art": "pop art style, bold colors, halftone dots, Andy Warhol",
    watercolor: "watercolor painting style, soft colors, artistic brushstrokes",
    "line-art": "minimalist line art, clean lines, black and white sketch",
    "pixel-art": "pixel art style, retro 8-bit, blocky",
    sticker: "sticker style, die-cut, white outline, cute, flat design",
  };

  const result = await replicateFetch("/predictions", {
    method: "POST",
    body: JSON.stringify({
      model: "stability-ai/sdxl",
      input: {
        prompt: `${stylePrompts[style] ?? style} version of the subject`,
        image: imageUrl,
        num_outputs: 1,
        width: 1024,
        height: 1024,
      },
    }),
  }) as { output?: string[] };

  const output = result.output?.[0];
  if (!output) throw new Error("Style transfer failed");
  return output;
}

export async function img2img(
  imageUrl: string,
  prompt: string,
  strength: number = 0.65
): Promise<string[]> {
  const result = await replicateFetch("/predictions", {
    method: "POST",
    body: JSON.stringify({
      model: "stability-ai/sdxl",
      input: {
        prompt,
        image: imageUrl,
        prompt_strength: strength,
        num_outputs: 4,
        width: 1024,
        height: 1024,
      },
    }),
  }) as { output?: string[] };

  return result.output ?? [];
}

export async function removeBackground(imageUrl: string): Promise<string> {
  const result = await replicateFetch("/predictions", {
    method: "POST",
    body: JSON.stringify({
      model: "cjwbw/rembg",
      input: { image: imageUrl },
    }),
  }) as { output?: string };

  if (!result.output) throw new Error("Background removal failed");
  return result.output;
}
