import { useState, useEffect, useRef } from 'react';
import Fuse from 'fuse.js';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/ui.store';
import { usePrompts } from '@/hooks/usePrompts';
import { useToast } from '@/components/ui/Toast';
import { Badge } from '@/components/ui/Badge';
import { AI_MODEL_LABELS } from '@/types/prompt.types';
import type { Prompt } from '@/types/prompt.types';

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useUiStore();
  const { data: prompts } = usePrompts();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Prompt[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { show: showToast } = useToast();

  const fuse = prompts
    ? new Fuse(prompts, {
        keys: ['title', 'body', 'description', 'tags.name'],
        threshold: 0.35,
        includeScore: true,
      })
    : null;

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setResults(prompts?.slice(0, 8) ?? []);
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen, prompts]);

  useEffect(() => {
    if (!fuse || !query.trim()) {
      setResults(prompts?.slice(0, 8) ?? []);
      setSelectedIndex(0);
      return;
    }
    const res = fuse.search(query).slice(0, 8).map((r) => r.item);
    setResults(res);
    setSelectedIndex(0);
  }, [query, prompts]); // eslint-disable-line react-hooks/exhaustive-deps

  async function copyPrompt(prompt: Prompt) {
    try {
      await navigator.clipboard.writeText(prompt.body);
      showToast('Copied to clipboard!');
      setSearchOpen(false);
    } catch {
      showToast('Failed to copy', 'error');
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      copyPrompt(results[selectedIndex]!);
    }
  }

  if (!searchOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.97 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="mx-auto mt-24 max-w-xl w-full rounded-xl border border-pb-border bg-pb-surface shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search input */}
          <div className="flex items-center gap-3 border-b border-pb-border px-4 py-3">
            <Search size={18} className="text-pb-muted shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search prompts..."
              className="flex-1 bg-transparent text-pb-heading placeholder:text-pb-muted focus:outline-none text-base"
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="rounded p-1 text-pb-muted hover:text-pb-body transition-colors"
              aria-label="Close search"
            >
              <X size={16} />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-80 overflow-y-auto py-2">
            {results.length === 0 ? (
              <div className="py-8 text-center text-sm text-pb-muted">
                No prompts found
              </div>
            ) : (
              results.map((prompt, idx) => (
                <button
                  key={prompt.id}
                  onClick={() => copyPrompt(prompt)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    'flex w-full items-start gap-3 px-4 py-3 text-left transition-colors',
                    idx === selectedIndex ? 'bg-pb-border/40' : 'hover:bg-pb-border/20',
                  )}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-pb-heading truncate">{prompt.title}</p>
                    <p className="text-xs text-pb-muted mt-0.5 truncate">{prompt.body.slice(0, 80)}...</p>
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {prompt.ai_model && (
                        <Badge variant="model">{AI_MODEL_LABELS[prompt.ai_model]}</Badge>
                      )}
                      {prompt.tags.slice(0, 2).map((t) => (
                        <Badge key={t.id} variant="tag">#{t.name}</Badge>
                      ))}
                    </div>
                  </div>
                  {idx === selectedIndex && (
                    <div className="flex items-center gap-1 text-xs text-pb-muted shrink-0 mt-1">
                      <ArrowRight size={12} />
                      <span>Copy</span>
                    </div>
                  )}
                </button>
              ))
            )}
          </div>

          {/* Footer hint */}
          <div className="border-t border-pb-border px-4 py-2 flex items-center gap-3 text-xs text-pb-muted">
            <span><kbd className="rounded border border-pb-border px-1">↑↓</kbd> Navigate</span>
            <span><kbd className="rounded border border-pb-border px-1">↵</kbd> Copy</span>
            <span><kbd className="rounded border border-pb-border px-1">Esc</kbd> Close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
