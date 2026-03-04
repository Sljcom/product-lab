'use client';

import { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { LogOut, Download, Trash2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    setLoading(true);
    await supabase.auth.signOut();
    router.push('/');
  }

  async function handleExport() {
    setExportLoading(true);
    const res = await fetch('/api/export');
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'quitbuddy-data.csv';
      a.click();
      URL.revokeObjectURL(url);
    }
    setExportLoading(false);
  }

  async function handleDeleteAccount() {
    if (
      !confirm(
        'Are you sure? This will permanently delete your account, habits, and check-ins. This cannot be undone.'
      )
    ) {
      return;
    }

    const res = await fetch('/api/account', { method: 'DELETE' });
    if (res.ok) {
      router.push('/');
    }
  }

  return (
    <PageContainer narrow>
      <h1
        className="text-2xl font-medium text-[#2D3142] mb-6"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Profile & settings
      </h1>

      {/* Account info */}
      <Card className="mb-4">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-[#7A7F88] uppercase tracking-wide mb-1">
              Email
            </p>
            <p className="text-sm text-[#2D3142]">
              {user?.email ?? 'Anonymous user'}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#7A7F88] uppercase tracking-wide mb-1">
              Account ID
            </p>
            <p className="text-xs text-[#7A7F88] font-mono">
              {user?.id?.slice(0, 16)}...
            </p>
          </div>
        </div>
      </Card>

      {/* Pro upgrade */}
      <Card className="mb-4 border-[#9B89C4]/30 bg-[#9B89C4]/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#9B89C4]/15 flex items-center justify-center">
            <Sparkles size={18} className="text-[#9B89C4]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#2D3142]">
              QuitBuddy Pro
            </p>
            <p className="text-xs text-[#7A7F88]">
              Multiple habits, group creation, insights
            </p>
          </div>
          <Link href="/upgrade">
            <Button variant="secondary" size="sm">
              Upgrade
            </Button>
          </Link>
        </div>
      </Card>

      {/* Data */}
      <Card className="mb-4">
        <h2 className="text-sm font-semibold text-[#2D3142] mb-3">Your data</h2>
        <div className="space-y-2">
          <Button
            variant="secondary"
            fullWidth
            size="sm"
            onClick={handleExport}
            loading={exportLoading}
          >
            <Download size={14} />
            Export my check-ins (CSV)
          </Button>
        </div>
      </Card>

      {/* Account actions */}
      <Card>
        <h2 className="text-sm font-semibold text-[#2D3142] mb-3">Account</h2>
        <div className="space-y-2">
          <Button
            variant="ghost"
            fullWidth
            size="sm"
            onClick={handleSignOut}
            loading={loading}
            className="justify-start text-[#7A7F88]"
          >
            <LogOut size={14} />
            Sign out
          </Button>
          <Button
            variant="ghost"
            fullWidth
            size="sm"
            onClick={handleDeleteAccount}
            className="justify-start text-[#E8766A] hover:bg-[#E8766A]/10"
          >
            <Trash2 size={14} />
            Delete account & all data
          </Button>
        </div>
      </Card>

      <p className="text-xs text-center text-[#7A7F88] mt-6">
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>{' '}
        · QuitBuddy provides peer support, not clinical care.
      </p>
    </PageContainer>
  );
}
