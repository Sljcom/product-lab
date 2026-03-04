import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { PromptGrid } from '@/features/library/PromptGrid';
import { LibrarySidebar } from '@/features/library/Sidebar';
import { PromptModal } from '@/features/library/PromptModal';
import { SearchModal } from '@/features/search/SearchModal';
import { useUiStore } from '@/store/ui.store';
import { usePrompts } from '@/hooks/usePrompts';
import type { Prompt } from '@/types/prompt.types';

export function AppPage() {
  const { activeTagId, activeModel, setSearchOpen, openPromptModal } = useUiStore();
  const { data: prompts, isLoading } = usePrompts();
  const navigate = useNavigate();

  // Global keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        openPromptModal();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [setSearchOpen, openPromptModal]);

  const filteredPrompts: Prompt[] = (prompts ?? []).filter((p) => {
    if (activeTagId && !p.tags.some((t) => t.id === activeTagId)) return false;
    if (activeModel && p.ai_model !== activeModel) return false;
    return true;
  });

  const hasFilters = activeTagId !== null || activeModel !== null;

  return (
    <>
      <AppShell sidebar={<LibrarySidebar />}>
        <div className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold text-pb-heading">My Prompts</h1>
              {prompts && (
                <p className="text-sm text-pb-muted mt-0.5">
                  {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''}
                  {hasFilters ? ' (filtered)' : ''}
                </p>
              )}
            </div>
            <button
              onClick={() => navigate('/app/import')}
              className="text-xs text-pb-muted hover:text-pb-body transition-colors"
            >
              Import prompts
            </button>
          </div>
          <PromptGrid
            prompts={filteredPrompts}
            isLoading={isLoading}
            hasFilters={hasFilters}
          />
        </div>
      </AppShell>

      <PromptModal />
      <SearchModal />
    </>
  );
}
