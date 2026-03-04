import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Modal } from '@/components/Modal'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useAddTask } from '@/hooks/useTasks'
import { useCircleMembers } from '@/hooks/useCircle'
import { addTaskSchema, type AddTaskFormData } from '@/lib/validators'
import { useUIStore } from '@/stores/useUIStore'

export function AddTaskModal() {
  const { closeModal } = useUIStore()
  const addTask = useAddTask()
  const { data: members } = useCircleMembers()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddTaskFormData & { assigned_to?: string }>({
    resolver: zodResolver(addTaskSchema),
  })

  function onSubmit(data: AddTaskFormData & { assigned_to?: string }) {
    addTask.mutate(data, {
      onSuccess: () => closeModal(),
    })
  }

  return (
    <Modal modalKey="add-task" title="Add Task">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Task Title"
          placeholder="e.g., Pick up prescription from CVS"
          error={errors.title?.message}
          {...register('title')}
        />

        <div className="space-y-1">
          <label htmlFor="task-description" className="block text-sm font-medium text-stone-700">
            Description (optional)
          </label>
          <textarea
            id="task-description"
            placeholder="Add details..."
            rows={3}
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 placeholder:text-stone-400 resize-none"
            {...register('description')}
          />
        </div>

        <Input
          label="Due Date (optional)"
          type="date"
          error={errors.due_date?.message}
          {...register('due_date')}
        />

        {members && members.length > 0 && (
          <div className="space-y-1">
            <label htmlFor="task-assigned" className="block text-sm font-medium text-stone-700">
              Assign To (optional)
            </label>
            <select
              id="task-assigned"
              className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              {...register('assigned_to')}
            >
              <option value="">Unassigned — anyone can claim</option>
              {members.map((m) => (
                <option key={m.user_id} value={m.user_id}>
                  {m.profile?.full_name || 'Member'}
                </option>
              ))}
            </select>
          </div>
        )}

        {addTask.isError && (
          <p className="text-sm text-red-600">Failed to add task. Please try again.</p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button type="submit" loading={addTask.isPending}>
            Add Task
          </Button>
        </div>
      </form>
    </Modal>
  )
}
