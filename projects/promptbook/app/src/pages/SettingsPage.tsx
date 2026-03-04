import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Trash2, User } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { PromptModal } from '@/features/library/PromptModal';
import { SearchModal } from '@/features/search/SearchModal';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { usePrompts } from '@/hooks/usePrompts';
import { useSubscription } from '@/hooks/useSubscription';
import { useToast } from '@/components/ui/Toast';
import { supabase } from '@/lib/supabase';

export function SettingsPage() {
  const { user, profile } = useAuth();
  const { data: prompts } = usePrompts();
  const { isPro } = useSubscription();
  const { show: showToast } = useToast();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);

  function exportData() {
    if (!prompts) return;
    const json = JSON.stringify(prompts, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'promptbook-export.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported successfully');
  }

  async function deleteAccount() {
    if (!confirm('Delete your account and all your prompts? This cannot be undone.')) return;
    if (!supabase || !user) return;

    setDeleting(true);
    try {
      // Export first
      exportData();
      await supabase.from('prompts').delete().eq('user_id', user.id);
      await supabase.from('profiles').delete().eq('id', user.id);
      await supabase.auth.signOut();
      navigate('/');
      showToast('Account deleted. Your data export was downloaded.');
    } catch {
      showToast('Failed to delete account. Contact support.', 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <AppShell>
        <div className="max-w-2xl mx-auto p-6 space-y-8">
          <h1 className="font-heading text-2xl font-bold text-pb-heading">Settings</h1>

          {/* Account */}
          <section className="rounded-xl border border-pb-border bg-pb-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <User size={18} className="text-pb-violet" />
              <h2 className="font-heading font-semibold text-pb-heading">Account</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-pb-body">
                <span className="text-pb-muted">Email</span>
                <span>{user?.email ?? 'Not signed in'}</span>
              </div>
              <div className="flex justify-between text-pb-body">
                <span className="text-pb-muted">Plan</span>
                <span className={isPro ? 'text-pb-violet-light font-medium' : ''}>
                  {isPro ? 'Pro' : 'Free'}
                </span>
              </div>
              {profile?.username && (
                <div className="flex justify-between text-pb-body">
                  <span className="text-pb-muted">Username</span>
                  <span>@{profile.username}</span>
                </div>
              )}
            </div>
          </section>

          {/* Data */}
          <section className="rounded-xl border border-pb-border bg-pb-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <Download size={18} className="text-pb-violet" />
              <h2 className="font-heading font-semibold text-pb-heading">Your Data</h2>
            </div>
            <p className="text-sm text-pb-muted mb-4">
              Export all your prompts as JSON. This is your data — take it anywhere.
            </p>
            <Button variant="secondary" onClick={exportData}>
              <Download size={15} />
              Export all prompts (JSON)
            </Button>
          </section>

          {/* Danger zone */}
          {user && (
            <section className="rounded-xl border border-pb-error/30 bg-pb-error/5 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Trash2 size={18} className="text-pb-error" />
                <h2 className="font-heading font-semibold text-pb-error">Danger Zone</h2>
              </div>
              <p className="text-sm text-pb-muted mb-4">
                Permanently delete your account and all your prompts. Your data will be exported first.
              </p>
              <Button variant="danger" onClick={deleteAccount} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete my account'}
              </Button>
            </section>
          )}
        </div>
      </AppShell>

      <PromptModal />
      <SearchModal />
    </>
  );
}
