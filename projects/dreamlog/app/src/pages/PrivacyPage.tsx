import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Shield, Database, Eye, Trash2, Lock } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-5"
    >
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={() => navigate(-1)}
          className="flex size-9 items-center justify-center rounded-full text-mist transition-colors hover:bg-dusk hover:text-moonlight"
          aria-label="Go back"
        >
          <ArrowLeft className="size-5" />
        </button>
        <h1 className="text-xl font-bold text-moonlight">Privacy Policy</h1>
      </div>

      <p className="text-sm leading-relaxed text-mist">
        DreamLog is built with privacy as a core principle. Here&apos;s exactly
        how your data is handled.
      </p>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Database className="size-5 text-teal" />
          <h3 className="font-semibold text-moonlight">Local-Only Storage</h3>
        </div>
        <p className="text-sm leading-relaxed text-mist">
          All your sleep data is stored locally on your device using IndexedDB.
          Your data never leaves your phone or browser. There is no server, no
          cloud database, and no account required.
        </p>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Eye className="size-5 text-lavender-light" />
          <h3 className="font-semibold text-moonlight">No Tracking</h3>
        </div>
        <p className="text-sm leading-relaxed text-mist">
          DreamLog does not use analytics, tracking pixels, or any third-party
          monitoring tools. We don&apos;t know who you are, what you log, or how
          you use the app. There are no cookies except what&apos;s essential for
          the app to function.
        </p>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="size-5 text-amber" />
          <h3 className="font-semibold text-moonlight">AI Analysis</h3>
        </div>
        <p className="text-sm leading-relaxed text-mist">
          Sleep pattern analysis runs entirely in your browser using statistical
          correlation algorithms. Your data is never sent to an AI service or
          external API. The &quot;AI&quot; in DreamLog is local math, not cloud ML.
        </p>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Trash2 className="size-5 text-coral" />
          <h3 className="font-semibold text-moonlight">Data Deletion</h3>
        </div>
        <p className="text-sm leading-relaxed text-mist">
          You can delete all your data at any time from Settings. Since data is
          stored only on your device, deleting it is immediate and permanent.
          You can also export your data as JSON or CSV before deleting.
        </p>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="size-5 text-mint" />
          <h3 className="font-semibold text-moonlight">GDPR Compliance</h3>
        </div>
        <ul className="space-y-1.5 text-sm text-mist">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" />
            No personal data is collected or transmitted
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" />
            No cookies used for tracking or analytics
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" />
            Full data export available (JSON, CSV)
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" />
            Complete data deletion from Settings
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" />
            No third-party data sharing
          </li>
        </ul>
      </Card>

      <p className="pb-4 text-center text-xs text-mist">
        Last updated: February 2026
      </p>
    </motion.div>
  );
}
