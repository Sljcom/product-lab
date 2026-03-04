"use client";

import { useState } from "react";
import { User, Bell, CreditCard, Shield, Download, Trash2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";

export default function SettingsPage() {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User size={18} className="text-text-muted" />
            <h2 className="text-sm font-semibold text-text-primary">Profile</h2>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-elevated text-lg font-bold text-text-secondary">
              D
            </div>
            <div>
              <p className="font-medium text-text-primary">Demo User</p>
              <p className="text-sm text-text-muted">demo@coderadar.dev</p>
            </div>
          </div>
          <Input id="display-name" label="Display Name" defaultValue="Demo User" />
          <Input id="email" label="Email" type="email" defaultValue="demo@coderadar.dev" />
          <Button size="sm">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/settings/notifications">
          <Card hover className="p-5">
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-radar-400" />
              <div>
                <p className="font-medium text-text-primary">Notifications</p>
                <p className="text-xs text-text-muted">
                  Email reports and alert preferences
                </p>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/settings/billing">
          <Card hover className="p-5">
            <div className="flex items-center gap-3">
              <CreditCard size={20} className="text-radar-400" />
              <div>
                <p className="font-medium text-text-primary">Billing</p>
                <p className="text-xs text-text-muted">
                  Subscription and payment management
                </p>
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* Privacy & Data */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-text-muted" />
            <h2 className="text-sm font-semibold text-text-primary">
              Privacy & Data
            </h2>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">
                Export My Data
              </p>
              <p className="text-xs text-text-muted">
                Download all your data as JSON
              </p>
            </div>
            <Button size="sm" variant="secondary">
              <Download size={14} />
              Export
            </Button>
          </div>
          <div className="border-t border-surface-border-subtle pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Delete Account
                </p>
                <p className="text-xs text-text-muted">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button
                size="sm"
                variant="danger"
                onClick={() => setDeleteModalOpen(true)}
              >
                <Trash2 size={14} />
                Delete
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Account"
      >
        <p className="text-sm text-text-secondary">
          Are you sure you want to delete your account? This action is permanent
          and cannot be undone. All your data, scan results, and connected repos
          will be permanently deleted.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setDeleteModalOpen(false)}
          >
            Cancel
          </Button>
          <Button variant="danger" size="sm">
            Delete My Account
          </Button>
        </div>
      </Modal>
    </div>
  );
}
