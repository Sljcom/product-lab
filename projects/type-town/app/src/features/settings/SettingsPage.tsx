import { motion } from "framer-motion";
import { Settings, Download, Trash2, Shield } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

function SettingsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-xl px-4 py-8"
    >
      <div className="mb-8">
        <h1 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand-text">
          <Settings className="size-6" />
          Settings
        </h1>
        <p className="mt-1 text-brand-text-secondary">
          Manage your account and preferences
        </p>
      </div>

      {/* Account Section */}
      <Card className="mb-4">
        <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-brand-text">
          <Shield className="size-5 text-brand-accent" />
          Account
        </h2>
        <p className="text-sm text-brand-text-secondary">
          Log in to access account settings like profile updates and subscription management.
        </p>
        <Button variant="secondary" className="mt-4" onClick={() => window.location.href = "/auth/login"}>
          Log in
        </Button>
      </Card>

      {/* Data Export */}
      <Card className="mb-4">
        <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-brand-text">
          <Download className="size-5 text-brand-success" />
          Export Data
        </h2>
        <p className="text-sm text-brand-text-secondary">
          Download all your race history and stats as a JSON file.
        </p>
        <Button variant="secondary" className="mt-4" disabled>
          <Download className="size-4" />
          Export My Data
        </Button>
        <p className="mt-2 text-xs text-brand-text-muted">
          Requires an account with race history
        </p>
      </Card>

      {/* Danger Zone */}
      <Card className="border-brand-error/30">
        <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-brand-error">
          <Trash2 className="size-5" />
          Danger Zone
        </h2>
        <p className="text-sm text-brand-text-secondary">
          Permanently delete your account and all associated data.
          This action cannot be undone.
        </p>
        <Button variant="danger" className="mt-4" disabled>
          <Trash2 className="size-4" />
          Delete Account
        </Button>
        <p className="mt-2 text-xs text-brand-text-muted">
          Requires an active account
        </p>
      </Card>
    </motion.div>
  );
}

export default SettingsPage;
