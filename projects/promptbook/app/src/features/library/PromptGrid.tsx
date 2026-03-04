import { AnimatePresence } from 'framer-motion';
import { PromptCard } from './PromptCard';
import { EmptyLibraryIllustration, NoSearchResultsIllustration } from '@/components/illustrations/EmptyLibrary';
import { PromptCardSkeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { useUiStore } from '@/store/ui.store';
import type { Prompt } from '@/types/prompt.types';

interface PromptGridProps {
  prompts: Prompt[];
  isLoading?: boolean;
  hasFilters?: boolean;
  searchQuery?: string;
}

export function PromptGrid({ prompts, isLoading, hasFilters, searchQuery }: PromptGridProps) {
  const { openPromptModal } = useUiStore();

  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <PromptCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (prompts.length === 0 && !hasFilters && !searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyLibraryIllustration />
        <h2 className="mt-6 font-heading text-xl font-semibold text-pb-heading">
          Your prompt library is empty
        </h2>
        <p className="mt-2 max-w-xs text-sm text-pb-muted">
          Save your best AI prompts so you never re-type them again.
        </p>
        <Button className="mt-6" onClick={() => openPromptModal()}>
          Add your first prompt
        </Button>
      </div>
    );
  }

  if (prompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <NoSearchResultsIllustration />
        <h2 className="mt-6 font-heading text-xl font-semibold text-pb-heading">
          No prompts match{searchQuery ? ` "${searchQuery}"` : ' your filters'}
        </h2>
        <p className="mt-2 text-sm text-pb-muted">Try a different search or clear your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {prompts.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </AnimatePresence>
    </div>
  );
}
