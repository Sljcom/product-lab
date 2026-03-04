"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/use-auth';
import { createClient } from '@/lib/supabase/client';
import { toast } from '@/components/ui/toast';
import Link from 'next/link';

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleExport() {
    setExporting(true);
    try {
      const supabase = createClient();
      if (!user) { setExporting(false); return; }
      const [debtsRes, paymentsRes, badgesRes] = await Promise.all([
        supabase.from('debts').select('*').eq('user_id', user.id),
        supabase.from('payments').select('*').eq('user_id', user.id),
        supabase.from('badges').select('*').eq('user_id', user.id),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        debts: debtsRes.data ?? [],
        payments: paymentsRes.data ?? [],
        badges: badgesRes.data ?? [],
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `debtfree-export-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('success', 'Data exported successfully');
    } catch {
      toast('error', 'Export failed');
    } finally {
      setExporting(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const supabase = createClient();
      if (!user) { setDeleting(false); return; }
      await supabase.from('payments').delete().eq('user_id', user.id);
      await supabase.from('debts').delete().eq('user_id', user.id);
      await supabase.from('badges').delete().eq('user_id', user.id);
      toast('success', 'Account data deleted');
      await signOut();
    } catch {
      toast('error', 'Delete failed');
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>

      <Card>
        <h2 className="font-semibold text-slate-900">Account</h2>
        <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
        <Button size="sm" variant="outline" className="mt-3" onClick={signOut}>
          Sign Out
        </Button>
      </Card>

      <Card>
        <h2 className="font-semibold text-slate-900">Data & Privacy</h2>
        <div className="mt-3 space-y-3">
          <Button size="sm" variant="outline" onClick={handleExport} loading={exporting}>
            Export My Data (JSON)
          </Button>
          <div>
            {!confirmDelete ? (
              <Button size="sm" variant="danger" onClick={() => setConfirmDelete(true)}>
                Delete Account & Data
              </Button>
            ) : (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
                <p className="text-sm text-rose-800 font-medium">
                  This will permanently delete all your data. This cannot be undone.
                </p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="danger" onClick={handleDelete} loading={deleting}>
                    Yes, Delete Everything
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setConfirmDelete(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold text-slate-900">Legal</h2>
        <div className="mt-2 flex gap-4">
          <Link href="/privacy" className="text-sm text-emerald-600 hover:text-emerald-700">Privacy Policy</Link>
          <Link href="/terms" className="text-sm text-emerald-600 hover:text-emerald-700">Terms of Service</Link>
        </div>
      </Card>
    </div>
  );
}
