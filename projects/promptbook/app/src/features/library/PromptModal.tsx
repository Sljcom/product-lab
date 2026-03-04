import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useUiStore } from '@/store/ui.store';
import { usePrompts, useCreatePrompt, useUpdatePrompt } from '@/hooks/usePrompts';
import { useToast } from '@/components/ui/Toast';
import { AI_MODEL_LABELS } from '@/types/prompt.types';
import type { AiModel } from '@/types/prompt.types';

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  body: z.string().min(1, 'Prompt text is required').max(10000),
  description: z.string().max(500).optional(),
  ai_model: z.string().optional(),
  is_public: z.boolean().optional(),
  tag_names: z.string().optional(), // comma-separated
});

type FormValues = z.infer<typeof schema>;

export function PromptModal() {
  const { promptModalOpen, editingPromptId, closePromptModal } = useUiStore();
  const { data: prompts } = usePrompts();
  const createPrompt = useCreatePrompt();
  const updatePrompt = useUpdatePrompt();
  const { show: showToast } = useToast();

  const editingPrompt = editingPromptId
    ? prompts?.find((p) => p.id === editingPromptId)
    : null;

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      body: '',
      description: '',
      ai_model: '',
      is_public: false,
      tag_names: '',
    },
  });

  useEffect(() => {
    if (editingPrompt) {
      reset({
        title: editingPrompt.title,
        body: editingPrompt.body,
        description: editingPrompt.description ?? '',
        ai_model: editingPrompt.ai_model ?? '',
        is_public: editingPrompt.is_public,
        tag_names: editingPrompt.tags.map((t) => t.name).join(', '),
      });
    } else {
      reset({ title: '', body: '', description: '', ai_model: '', is_public: false, tag_names: '' });
    }
  }, [editingPrompt, reset, promptModalOpen]);

  async function onSubmit(values: FormValues) {
    const tagNames = values.tag_names
      ? values.tag_names.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const data = {
      title: values.title,
      body: values.body,
      description: values.description || undefined,
      ai_model: (values.ai_model as AiModel) || undefined,
      is_public: values.is_public ?? false,
      tag_names: tagNames,
    };

    try {
      if (editingPromptId) {
        await updatePrompt.mutateAsync({ id: editingPromptId, ...data });
        showToast('Prompt updated');
      } else {
        await createPrompt.mutateAsync(data);
        showToast('Prompt saved');
      }
      closePromptModal();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save', 'error');
    }
  }

  const models = Object.keys(AI_MODEL_LABELS) as AiModel[];

  return (
    <Modal
      open={promptModalOpen}
      onClose={closePromptModal}
      title={editingPromptId ? 'Edit Prompt' : 'New Prompt'}
      size="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Title"
          placeholder="e.g., Blog post outline generator"
          {...register('title')}
          error={errors.title?.message}
        />

        <Textarea
          label="Prompt Text"
          placeholder="Write your prompt here..."
          rows={6}
          {...register('body')}
          error={errors.body?.message}
        />

        <Input
          label="Description (optional)"
          placeholder="What this prompt is for..."
          {...register('description')}
        />

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-pb-body block mb-1">AI Model</label>
            <select
              {...register('ai_model')}
              className="w-full rounded-lg border border-pb-border bg-pb-surface px-3 py-2 text-sm text-pb-heading focus:border-pb-violet focus:outline-none"
            >
              <option value="">Any model</option>
              {models.map((m) => (
                <option key={m} value={m}>{AI_MODEL_LABELS[m]}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2 pb-2">
            <input
              type="checkbox"
              id="is_public"
              {...register('is_public')}
              className="rounded border-pb-border accent-pb-violet"
            />
            <label htmlFor="is_public" className="text-sm text-pb-body cursor-pointer">
              Public
            </label>
          </div>
        </div>

        <Input
          label="Tags (comma-separated)"
          placeholder="writing, marketing, seo"
          {...register('tag_names')}
        />

        <div className="flex gap-2 justify-end pt-2">
          <Button type="button" variant="ghost" onClick={closePromptModal}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : editingPromptId ? 'Update Prompt' : 'Save Prompt'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
