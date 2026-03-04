"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Download,
  Trash2,
  Cookie,
  AlertTriangle,
  Check,
  LogOut,
  User,
  Shield,
  ChevronRight,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SettingsSkeleton } from "@/components/skeletons/SettingsSkeleton";
import { SettingsIllustration } from "@/components/illustrations/SettingsIllustration";
import { supabase } from "@/lib/supabase/client";
import { clearConsent, getConsent } from "@/lib/consent";
import { ROUTES } from "@/lib/constants";
import Link from "next/link";

interface UserProfile {
  id: string;
  email: string;
  created_at: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Data export
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  // Delete account
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Cookie prefs
  const [cookieResetDone, setCookieResetDone] = useState(false);

  // Sign out
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          created_at: session.user.created_at,
        });
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  const handleExportData = async () => {
    if (!user) return;
    setExporting(true);
    setExportSuccess(false);
    setExportError(null);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const response = await fetch("/api/account", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (!response.ok) throw new Error("Export failed");

      const data = await response.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mymerchmaker-data-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportSuccess(true);
    } catch {
      setExportError("Failed to export data. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user || deleteConfirmText !== "DELETE") return;
    setDeleting(true);
    setDeleteError(null);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const response = await fetch("/api/account", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (!response.ok) throw new Error("Deletion failed");

      await supabase.auth.signOut();
      clearConsent();
      router.push(ROUTES.home);
    } catch {
      setDeleteError("Failed to delete account. Please try again.");
      setDeleting(false);
    }
  };

  const handleResetCookiePreferences = () => {
    clearConsent();
    setCookieResetDone(true);
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    router.push(ROUTES.home);
  };

  const consentState = typeof window !== "undefined" ? getConsent() : null;

  if (loading) {
    return <SettingsSkeleton />;
  }

  if (!user) {
    return (
      <motion.div
        className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SettingsIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Sign in to access settings
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          You need to be signed in to manage your account, export data, or
          update preferences.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href={ROUTES.auth}>
            <Button size="lg">Sign In</Button>
          </Link>
          <Link href={ROUTES.home}>
            <Button variant="outline" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Cookie preferences still available without auth */}
        <motion.div
          className="mx-auto mt-12 max-w-md"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <CookiePreferencesSection
            consentState={consentState}
            cookieResetDone={cookieResetDone}
            onReset={handleResetCookiePreferences}
          />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      <motion.div variants={fadeUp} transition={{ duration: 0.4 }} className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50">
            <Settings className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your account and privacy preferences
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-6">
        {/* Profile Section */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <User className="h-5 w-5 text-gray-400" />
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Profile</h2>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Email</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {user.email}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Member since</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {new Date(user.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                loading={signingOut}
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Appearance Section */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <Palette className="h-5 w-5 text-gray-400" />
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Appearance</h2>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Choose light, dark, or follow your system preference</p>
              </div>
              <ThemeToggle variant="full" />
            </div>
          </Card>
        </motion.div>

        {/* Data Export Section */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <Download className="h-5 w-5 text-gray-400" />
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Export Your Data</h2>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Download a copy of all your data — designs, orders, and AI usage
              history. The export is a JSON file you can open with any text
              editor.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleExportData}
                loading={exporting}
              >
                <Download className="h-4 w-4" />
                {exporting ? "Preparing..." : "Download My Data"}
              </Button>
              <AnimatePresence>
                {exportSuccess && (
                  <motion.span
                    className="flex items-center gap-1.5 text-sm text-green-600"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Check className="h-4 w-4" />
                    Downloaded
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            {exportError && (
              <p className="mt-2 text-sm text-red-600">{exportError}</p>
            )}
          </Card>
        </motion.div>

        {/* Cookie Preferences Section */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <CookiePreferencesSection
            consentState={consentState}
            cookieResetDone={cookieResetDone}
            onReset={handleResetCookiePreferences}
          />
        </motion.div>

        {/* Privacy Links */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <Shield className="h-5 w-5 text-gray-400" />
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Privacy & Legal</h2>
            </div>
            <div className="mt-4 space-y-1">
              <Link
                href="/privacy"
                className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              >
                Privacy Policy
                <ChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/terms"
                className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              >
                Terms of Service
                <ChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Card>
        </motion.div>

        {/* Delete Account Section */}
        <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
          <Card className="border-red-200 p-6 dark:border-red-800/50">
            <div className="flex items-center gap-3 border-b border-red-100 pb-4 dark:border-red-800/50">
              <Trash2 className="h-5 w-5 text-red-400" />
              <h2 className="font-semibold text-red-900 dark:text-red-400">Danger Zone</h2>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Permanently delete your account and all associated data. This
              action cannot be undone. Your order history will be retained for
              business records but will no longer be linked to your account.
            </p>

            <div className="mt-4">
              <AnimatePresence mode="wait">
                {!showDeleteConfirm ? (
                  <motion.div
                    key="delete-button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setShowDeleteConfirm(true)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete My Account
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="delete-confirm"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800/50 dark:bg-red-950/50">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-red-900">
                            Are you sure? This is permanent.
                          </p>
                          <p className="mt-1 text-sm text-red-700">
                            Type <strong>DELETE</strong> below to confirm.
                          </p>
                          <Input
                            className="mt-3"
                            value={deleteConfirmText}
                            onChange={(e) =>
                              setDeleteConfirmText(e.target.value)
                            }
                            placeholder='Type "DELETE" to confirm'
                            autoFocus
                          />
                          {deleteError && (
                            <p className="mt-2 text-sm text-red-600">
                              {deleteError}
                            </p>
                          )}
                          <div className="mt-3 flex gap-2">
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={handleDeleteAccount}
                              loading={deleting}
                              disabled={deleteConfirmText !== "DELETE"}
                            >
                              Permanently Delete
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setShowDeleteConfirm(false);
                                setDeleteConfirmText("");
                                setDeleteError(null);
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

interface CookiePreferencesSectionProps {
  consentState: {
    essential: true;
    functional: boolean;
    analytics: boolean;
    marketing: boolean;
    timestamp: string;
  } | null;
  cookieResetDone: boolean;
  onReset: () => void;
}

function CookiePreferencesSection({
  consentState,
  cookieResetDone,
  onReset,
}: CookiePreferencesSectionProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
        <Cookie className="h-5 w-5 text-gray-400" />
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">Cookie Preferences</h2>
      </div>
      {consentState ? (
        <>
          <div className="mt-4 space-y-2">
            <ConsentRow label="Essential" enabled={true} locked />
            <ConsentRow
              label="Functional"
              enabled={consentState.functional}
            />
            <ConsentRow label="Analytics" enabled={consentState.analytics} />
            <ConsentRow
              label="Marketing"
              enabled={consentState.marketing}
            />
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Preferences set on{" "}
            {new Date(consentState.timestamp).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm text-gray-500">
          No cookie preferences set yet. The consent banner will appear on
          your next page load.
        </p>
      )}
      <div className="mt-4">
        <AnimatePresence mode="wait">
          {cookieResetDone ? (
            <motion.span
              key="cookie-done"
              className="flex items-center gap-1.5 text-sm text-green-600"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Check className="h-4 w-4" />
              Preferences cleared — reloading...
            </motion.span>
          ) : (
            <motion.div
              key="cookie-button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Button variant="outline" size="sm" onClick={onReset}>
                <Cookie className="h-4 w-4" />
                Reset Cookie Preferences
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}

interface ConsentRowProps {
  label: string;
  enabled: boolean;
  locked?: boolean;
}

function ConsentRow({ label, enabled, locked }: ConsentRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
          enabled
            ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400"
            : "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
        }`}
      >
        {enabled ? "Enabled" : "Disabled"}
        {locked && (
          <span className="text-xs text-green-500">(required)</span>
        )}
      </span>
    </div>
  );
}
