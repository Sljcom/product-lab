import Fuse from 'fuse.js';
import type { Prompt } from '@/types/prompt.types';

export function createFuse(prompts: Prompt[]): Fuse<Prompt> {
  return new Fuse(prompts, {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'body', weight: 1 },
      { name: 'description', weight: 2 },
      { name: 'tags.name', weight: 2 },
      { name: 'ai_model', weight: 1 },
    ],
    threshold: 0.35,
    includeScore: true,
    minMatchCharLength: 2,
  });
}

export function searchPrompts(fuse: Fuse<Prompt> | null, query: string, prompts: Prompt[]): Prompt[] {
  if (!fuse || !query.trim()) return prompts;
  return fuse.search(query).map((r) => r.item);
}
