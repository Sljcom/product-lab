import { Tag, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/ui.store';
import { useTags } from '@/hooks/useTags';
import { AI_MODEL_LABELS } from '@/types/prompt.types';
import type { AiModel } from '@/types/prompt.types';

const MODELS: AiModel[] = ['chatgpt', 'claude', 'gemini', 'midjourney', 'dalle', 'runway', 'general'];

export function LibrarySidebar() {
  const { activeTagId, setActiveTagId, activeModel, setActiveModel } = useUiStore();
  const { data: tags } = useTags();

  function clearFilters() {
    setActiveTagId(null);
    setActiveModel(null);
  }

  const hasFilter = activeTagId !== null || activeModel !== null;

  return (
    <div className="space-y-4">
      {/* AI Model filter */}
      <div>
        <div className="flex items-center gap-1.5 px-2 py-1 mb-1">
          <Sparkles size={12} className="text-pb-muted" />
          <span className="text-xs font-medium text-pb-muted uppercase tracking-wider">AI Model</span>
        </div>
        <div className="space-y-0.5">
          {MODELS.map((model) => (
            <button
              key={model}
              onClick={() => setActiveModel(activeModel === model ? null : model)}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors',
                activeModel === model
                  ? 'bg-pb-violet/15 text-pb-violet-light border-l-2 border-pb-violet'
                  : 'text-pb-body hover:bg-pb-border/30',
              )}
            >
              {AI_MODEL_LABELS[model]}
            </button>
          ))}
        </div>
      </div>

      {/* Tags filter */}
      {tags && tags.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 px-2 py-1 mb-1">
            <Tag size={12} className="text-pb-muted" />
            <span className="text-xs font-medium text-pb-muted uppercase tracking-wider">Tags</span>
          </div>
          <div className="space-y-0.5">
            {tags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => setActiveTagId(activeTagId === tag.id ? null : tag.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors',
                  activeTagId === tag.id
                    ? 'bg-pb-violet/15 text-pb-violet-light border-l-2 border-pb-violet'
                    : 'text-pb-body hover:bg-pb-border/30',
                )}
              >
                #{tag.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Clear filters */}
      {hasFilter && (
        <button
          onClick={clearFilters}
          className="w-full rounded-md px-3 py-1.5 text-xs text-pb-muted hover:text-pb-body hover:bg-pb-border/30 transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
