'use client';

import { useState } from 'react';
import PageContainer from '@/components/layout/PageContainer';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { Download, Trash2, User, Shield } from 'lucide-react';

export default function AccountPage() {
  const { showToast } = useToast();
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleExport() {
    setExportLoading(true);
    try {
      const res = await fetch('/api/account/export');
      if (!res.ok) throw new Error('Export failed');
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rentRadar-data-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Data exported successfully', 'success');
    } catch {
      showToast('Export failed. Please try again.', 'error');
    } finally {
      setExportLoading(false);
    }
  }

  async function handleDeleteAccount() {
    setDeleteLoading(true);
    try {
      const res = await fetch('/api/account', { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      showToast('Account deleted', 'success');
      window.location.href = '/';
    } catch {
      showToast('Failed to delete account. Please try again.', 'error');
      setDeleteLoading(false);
    }
  }

  return (
    <PageContainer narrow>
      <h1 className="font-heading text-h1 text-slate-dark mb-8">Account Settings</h1>

      {/* Profile section */}
      <div className="bg-white rounded-card border border-mist shadow-card p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <User className="size-5 text-radar-blue" />
          <h2 className="font-heading text-h4 text-slate-dark">Profile</h2>
        </div>
        <p className="text-sm text-haze">Profile editing coming soon.</p>
      </div>

      {/* Privacy & GDPR */}
      <div className="bg-white rounded-card border border-mist shadow-card p-6 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="size-5 text-radar-blue" />
          <h2 className="font-heading text-h4 text-slate-dark">Privacy & Data</h2>
        </div>
        <p className="text-sm text-storm mb-6">
          You have the right to export or delete all your personal data at any time, in accordance with GDPR.
        </p>

        {/* Export */}
        <div className="flex items-start justify-between gap-4 p-4 bg-fog rounded-card mb-3">
          <div>
            <p className="font-heading font-semibold text-slate-dark text-sm">Export your data</p>
            <p className="text-xs text-haze mt-0.5">Download all your reviews and saved properties as a JSON file</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            loading={exportLoading}
            className="shrink-0"
          >
            <Download className="size-4" />
            Export
          </Button>
        </div>

        {/* Delete account */}
        <div className="flex items-start justify-between gap-4 p-4 bg-rose-wash rounded-card border border-eviction-red/20">
          <div>
            <p className="font-heading font-semibold text-eviction-red text-sm">Delete account</p>
            <p className="text-xs text-storm mt-0.5">Permanently delete your account. Reviews will be anonymized.</p>
          </div>
          {!confirmDelete ? (
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete(true)}
              className="shrink-0"
            >
              <Trash2 className="size-4" />
              Delete
            </Button>
          ) : (
            <div className="flex gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDeleteAccount}
                loading={deleteLoading}
              >
                Confirm
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
