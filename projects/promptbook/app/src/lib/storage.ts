import type { Prompt, PromptFormData } from '@/types/prompt.types';
import { generateId } from './utils';

const STORAGE_KEY = 'pb_prompts';
const MAX_FREE_PROMPTS = 50;

function getAll(): Prompt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Prompt[];
  } catch {
    return [];
  }
}

function saveAll(prompts: Prompt[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
  } catch {
    // localStorage full or unavailable
  }
}

export const localPrompts = {
  getAll,

  count(): number {
    return getAll().length;
  },

  create(data: PromptFormData): Prompt | null {
    const all = getAll();
    if (all.length >= MAX_FREE_PROMPTS) return null; // Hit limit

    const now = new Date().toISOString();
    const prompt: Prompt = {
      id: generateId(),
      user_id: 'local',
      title: data.title,
      body: data.body,
      description: data.description,
      ai_model: data.ai_model,
      is_public: false,
      copy_count: 0,
      tags: [],
      created_at: now,
      updated_at: now,
    };

    saveAll([prompt, ...all]);
    return prompt;
  },

  update(id: string, data: Partial<PromptFormData>): Prompt | null {
    const all = getAll();
    const idx = all.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const updated: Prompt = {
      ...all[idx]!,
      ...data,
      updated_at: new Date().toISOString(),
    };
    all[idx] = updated;
    saveAll(all);
    return updated;
  },

  delete(id: string): void {
    saveAll(getAll().filter((p) => p.id !== id));
  },

  incrementCopyCount(id: string): void {
    const all = getAll();
    const idx = all.findIndex((p) => p.id === id);
    if (idx === -1 || !all[idx]) return;
    all[idx] = { ...all[idx]!, copy_count: all[idx]!.copy_count + 1 };
    saveAll(all);
  },
};

export const MAX_FREE_PROMPT_COUNT = MAX_FREE_PROMPTS;
