import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Edit, Trash2, Globe, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDate, truncate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { useUiStore } from '@/store/ui.store';
import { useDeletePrompt } from '@/hooks/usePrompts';
import { useToast } from '@/components/ui/Toast';
import { AI_MODEL_LABELS, AI_MODEL_COLORS } from '@/types/prompt.types';
import type { Prompt } from '@/types/prompt.types';

interface PromptCardProps {
  prompt: Prompt;
}

export function PromptCard({ prompt }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const { openPromptModal } = useUiStore();
  const deletePrompt = useDeletePrompt();
  const { show: showToast } = useToast();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt.body);
      setCopied(true);
      showToast('Copied to clipboard!');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      showToast('Failed to copy', 'error');
    }
  }

  function handleDelete() {
    if (confirm('Delete "' + prompt.title + '"? This cannot be undone.')) {
      deletePrompt.mutate(prompt.id);
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className="group relative rounded-xl border border-pb-border bg-pb-surface p-4 hover:border-pb-violet/40 hover:bg-pb-border/10 transition-colors"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-heading font-semibold text-pb-heading leading-snug line-clamp-2">
          {prompt.title}
        </h3>
        <button
          onClick={handleCopy}
          className={cn(
            'shrink-0 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200',
            copied
              ? 'bg-pb-success/15 text-pb-success'
              : 'bg-pb-border/60 text-pb-body hover:bg-pb-violet hover:text-white',
          )}
          aria-label={copied ? 'Copied!' : 'Copy prompt'}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Body preview */}
      <p className="text-sm text-pb-muted font-mono leading-relaxed mb-3 line-clamp-3">
        {truncate(prompt.body, 180)}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          {prompt.ai_model && (
            <Badge variant="model" color={AI_MODEL_COLORS[prompt.ai_model]}>
              {AI_MODEL_LABELS[prompt.ai_model]}
            </Badge>
          )}
          {prompt.tags.slice(0, 3).map((tag) => (
            <Badge key={tag.id} variant="tag">#{tag.name}</Badge>
          ))}
          {prompt.tags.length > 3 && (
            <Badge variant="tag">+{prompt.tags.length - 3}</Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {prompt.is_public ? (
            <Globe size={12} className="text-pb-success" aria-label="Public prompt" />
          ) : (
            <Lock size={12} className="text-pb-muted" aria-label="Private prompt" />
          )}
          <button
            onClick={() => openPromptModal(prompt.id)}
            className="rounded p-1.5 text-pb-muted hover:text-pb-body hover:bg-pb-border/50 transition-colors"
            aria-label="Edit prompt"
          >
            <Edit size={13} />
          </button>
          <button
            onClick={handleDelete}
            className="rounded p-1.5 text-pb-muted hover:text-pb-error hover:bg-pb-error/10 transition-colors"
            aria-label="Delete prompt"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Timestamp */}
      <p className="mt-2 text-xs text-pb-muted/70">{formatDate(prompt.updated_at)}</p>
    </motion.div>
  );
}
