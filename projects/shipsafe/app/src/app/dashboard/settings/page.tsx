"use client";

import { useState } from "react";
import {
  User,
  CreditCard,
  Trash2,
  Download,
  Cookie,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { BUILDER_TOOLS } from "@/lib/constants";

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState("");
  const [builderTool, setBuilderTool] = useState("cursor");
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-navy">Settings</h1>
      <p className="mt-1 text-sm text-gray-500">
        Manage your account, subscription, and privacy preferences.
      </p>

      <div className="mt-8 space-y-6">
        {/* Profile */}
        <Card>
          <div className="flex items-center gap-2">
            <User className="size-5 text-indigo" />
            <h2 className="text-lg font-semibold text-navy">Profile</h2>
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value="user@example.com"
                disabled
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-sm text-gray-500"
              />
            </div>
            <div>
              <label
                htmlFor="displayName"
                className="block text-sm font-medium text-gray-700"
              >
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-sm text-gray-900 focus:border-indigo focus:outline-none focus:ring-2 focus:ring-indigo/20"
              />
            </div>
            <div>
              <label
                htmlFor="builderTool"
                className="block text-sm font-medium text-gray-700"
              >
                What do you build with?
              </label>
              <select
                id="builderTool"
                value={builderTool}
                onChange={(e) => setBuilderTool(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-sm text-gray-900 focus:border-indigo focus:outline-none focus:ring-2 focus:ring-indigo/20"
              >
                {BUILDER_TOOLS.map((tool) => (
                  <option key={tool.value} value={tool.value}>
                    {tool.label}
                  </option>
                ))}
              </select>
            </div>
            <Button size="sm">Save Changes</Button>
          </div>
        </Card>

        {/* Subscription */}
        <Card>
          <div className="flex items-center gap-2">
            <CreditCard className="size-5 text-indigo" />
            <h2 className="text-lg font-semibold text-navy">Subscription</h2>
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-3">
              <Badge variant="indigo" size="md">
                Free Plan
              </Badge>
              <span className="text-sm text-gray-500">
                3 scans per month, top 5 findings
              </span>
            </div>
            <div className="mt-4">
              <Button variant="secondary" size="sm">
                <Shield className="size-4" />
                Upgrade Plan
              </Button>
            </div>
          </div>
        </Card>

        {/* Privacy & Data */}
        <Card>
          <div className="flex items-center gap-2">
            <Cookie className="size-5 text-indigo" />
            <h2 className="text-lg font-semibold text-navy">Privacy & Data</h2>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Export My Data
                </p>
                <p className="text-xs text-gray-500">
                  Download all your scan data as JSON
                </p>
              </div>
              <Button variant="secondary" size="sm">
                <Download className="size-4" />
                Export
              </Button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Cookie Preferences
                </p>
                <p className="text-xs text-gray-500">
                  Manage your cookie consent settings
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  localStorage.removeItem("shipsafe-cookie-consent");
                  window.location.reload();
                }}
              >
                Reset
              </Button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-critical-bg p-3">
              <div>
                <p className="text-sm font-medium text-critical">
                  Delete Account
                </p>
                <p className="text-xs text-gray-500">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="size-4" />
                Delete
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <Card className="w-full max-w-sm">
            <h3 className="text-lg font-semibold text-critical">
              Delete Account
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              This action is permanent. All your scans, reports, and settings
              will be deleted forever.
            </p>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                Type <span className="font-bold">DELETE</span> to confirm
              </label>
              <input
                type="text"
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-sm focus:border-critical focus:outline-none focus:ring-2 focus:ring-critical/20"
                placeholder="DELETE"
              />
            </div>
            <div className="mt-4 flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirm("");
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                disabled={deleteConfirm !== "DELETE"}
                className="flex-1"
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
