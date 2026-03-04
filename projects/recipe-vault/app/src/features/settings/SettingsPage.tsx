import { Link } from 'react-router-dom';
import {
  User,
  Crown,
  Database,
  Cookie,
  AlertTriangle,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ExportData } from './ExportData';
import { DeleteAccount } from './DeleteAccount';

export function SettingsPage() {
  const { user, isGuest } = useAuthStore();

  const handleReopenConsent = () => {
    // Clear the stored consent so the banner re-appears
    localStorage.removeItem('cookie-consent');
    window.location.reload();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-brand-text mb-1">
          Settings
        </h1>
        <p className="text-brand-text-secondary text-sm">
          Manage your account, data, and preferences.
        </p>
      </div>

      {/* Account Info */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <User size={20} className="text-brand-accent" />
          <h2 className="font-serif text-lg font-semibold text-brand-text">
            Account Info
          </h2>
        </div>
        {isGuest ? (
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-elevated text-xs font-medium text-brand-text-secondary border border-brand-border">
              Guest Mode
            </span>
            <p className="text-sm text-brand-text-muted">
              Your data is stored locally on this device.
            </p>
          </div>
        ) : (
          <p className="text-sm text-brand-text">
            {user?.email ?? 'No email set'}
          </p>
        )}
      </Card>

      {/* Subscription */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Crown size={20} className="text-brand-accent" />
          <h2 className="font-serif text-lg font-semibold text-brand-text">
            Subscription
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-elevated text-xs font-medium text-brand-text-secondary border border-brand-border">
            Free
          </span>
          <Link to="/upgrade">
            <Button variant="ghost" size="sm">
              Upgrade to Pro
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Database size={20} className="text-brand-accent" />
          <h2 className="font-serif text-lg font-semibold text-brand-text">
            Data Management
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-brand-text mb-1.5">
              Export Data
            </h3>
            <p className="text-xs text-brand-text-muted mb-3">
              Download all your recipes and meal plans as a JSON file.
            </p>
            <ExportData />
          </div>

          <hr className="border-brand-border" />

          <div>
            <h3 className="text-sm font-medium text-brand-text mb-1.5 flex items-center gap-1.5">
              <Upload size={14} className="text-brand-text-muted" />
              Import Data
            </h3>
            <p className="text-xs text-brand-text-muted">
              Coming soon. You will be able to import a previously exported JSON file.
            </p>
          </div>
        </div>
      </Card>

      {/* Cookie Preferences */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Cookie size={20} className="text-brand-accent" />
          <h2 className="font-serif text-lg font-semibold text-brand-text">
            Cookie Preferences
          </h2>
        </div>
        <p className="text-xs text-brand-text-muted mb-3">
          Re-open the cookie consent banner to update your preferences.
        </p>
        <Button variant="secondary" size="sm" onClick={handleReopenConsent}>
          Manage Cookie Preferences
        </Button>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border-red-200">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle size={20} className="text-red-600" />
          <h2 className="font-serif text-lg font-semibold text-red-900">
            Danger Zone
          </h2>
        </div>
        <p className="text-xs text-brand-text-muted mb-4">
          Permanently delete all your data from this device. This cannot be
          undone.
        </p>
        <DeleteAccount />
      </Card>
    </div>
  );
}
