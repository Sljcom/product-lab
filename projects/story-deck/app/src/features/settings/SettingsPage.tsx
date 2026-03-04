import { useState } from "react";
import { User, Download, Trash2, Cookie, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/stores/useAuthStore";
import Button from "@/components/ui/Button";
import ExportData from "./ExportData";
import DeleteAccount from "./DeleteAccount";

type ActiveSection = "main" | "export" | "delete";

function SettingsPage() {
  const { user, profile } = useAuthStore();
  const [activeSection, setActiveSection] = useState<ActiveSection>("main");

  if (activeSection === "export") {
    return <ExportData onBack={() => setActiveSection("main")} />;
  }
  if (activeSection === "delete") {
    return <DeleteAccount onBack={() => setActiveSection("main")} />;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1
          className="text-3xl font-bold text-inkwell mb-8"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Settings
        </h1>

        {/* Account info */}
        <section className="rounded-2xl border border-aged bg-cream p-6 shadow-card mb-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-amber-muted flex items-center justify-center shrink-0">
              <User className="h-6 w-6 text-amber-story" />
            </div>
            <div>
              <p
                className="font-bold text-inkwell"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {profile?.display_name ?? "Story Author"}
              </p>
              <p className="text-sm text-sepia font-sans">{user?.email}</p>
            </div>
            <div className="ml-auto">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium font-sans ${
                  profile?.subscription_tier === "pro"
                    ? "bg-amber-muted text-amber-deep"
                    : "bg-aged text-sepia"
                }`}
              >
                {profile?.subscription_tier === "pro" ? "Pro" : "Free"}
              </span>
            </div>
          </div>
        </section>

        {/* Settings list */}
        <section className="rounded-2xl border border-aged bg-cream shadow-card overflow-hidden mb-4">
          <button
            onClick={() => setActiveSection("export")}
            className="w-full flex items-center gap-4 px-6 py-4 hover:bg-aged/40 transition-colors border-b border-aged last:border-b-0"
          >
            <div className="h-9 w-9 rounded-xl bg-forest/10 flex items-center justify-center shrink-0">
              <Download className="h-4 w-4 text-forest" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-medium text-inkwell font-sans">
                Export My Data
              </p>
              <p className="text-xs text-sepia font-sans">
                Download all your stories as JSON
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-sepia-light" />
          </button>

          <button
            onClick={() => {
              // Open cookie preferences
              const event = new CustomEvent("open-cookie-preferences");
              window.dispatchEvent(event);
            }}
            className="w-full flex items-center gap-4 px-6 py-4 hover:bg-aged/40 transition-colors"
          >
            <div className="h-9 w-9 rounded-xl bg-adventure/10 flex items-center justify-center shrink-0">
              <Cookie className="h-4 w-4 text-adventure" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-medium text-inkwell font-sans">
                Cookie Preferences
              </p>
              <p className="text-xs text-sepia font-sans">
                Manage your consent settings
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-sepia-light" />
          </button>
        </section>

        {/* Danger zone */}
        <section className="rounded-2xl border border-rose/20 bg-cream shadow-card p-6">
          <h2
            className="text-base font-bold text-rose mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Danger Zone
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-inkwell font-sans">
                Delete Account
              </p>
              <p className="text-xs text-sepia font-sans mt-0.5">
                Permanently delete your account and all stories
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setActiveSection("delete")}
              className="border-rose/30 text-rose hover:bg-rose/5"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </section>
      </motion.div>
    </div>
  );
}

export default SettingsPage;
