import { useState, useCallback } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { clearDatabase } from '@/lib/db';

export function DeleteAccount() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const isConfirmed = confirmText === 'DELETE';

  const [error, setError] = useState<string | null>(null);

  const handleDelete = useCallback(async () => {
    if (!isConfirmed) return;
    setDeleting(true);
    setError(null);
    try {
      await clearDatabase();
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete data. Please try again.');
      setDeleting(false);
    }
  }, [isConfirmed]);

  const handleCancel = useCallback(() => {
    setShowConfirm(false);
    setConfirmText('');
  }, []);

  if (!showConfirm) {
    return (
      <Button variant="danger" onClick={() => setShowConfirm(true)}>
        <Trash2 size={16} />
        Delete All Data
      </Button>
    );
  }

  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-0.5">
          <AlertTriangle size={20} className="text-red-600" />
        </div>
        <div>
          <h4 className="font-serif font-semibold text-red-900 mb-1">
            This action cannot be undone
          </h4>
          <p className="text-sm text-red-700 leading-relaxed">
            All your recipes, meal plans, and grocery lists will be permanently
            deleted from this device. If you have Pro cloud sync enabled, your
            cloud data will also be removed.
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="delete-confirm"
          className="block text-sm font-medium text-red-800 mb-1.5"
        >
          Type <span className="font-mono font-bold">DELETE</span> to confirm
        </label>
        <Input
          id="delete-confirm"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder="Type DELETE here"
          className={clsx(
            'font-mono',
            isConfirmed && 'border-red-400 focus:ring-red-500'
          )}
          autoComplete="off"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={!isConfirmed || deleting}
        >
          <Trash2 size={16} />
          {deleting ? 'Deleting...' : 'Confirm Delete'}
        </Button>
        <Button variant="ghost" onClick={handleCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
