import { motion } from "framer-motion";

function TermsPage() {
  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-12"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="font-heading text-3xl font-bold text-text-bright mb-6">
        Terms of Service
      </h1>
      <div className="prose prose-invert prose-sm max-w-none text-text-body space-y-4">
        <p className="text-text-muted">Last updated: February 2026</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Acceptance of terms
        </h2>
        <p>By using BeatDrop, you agree to these terms. If you don&apos;t agree, please don&apos;t use the service.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Your content
        </h2>
        <p>Beats you create belong to you. By publishing a beat to the community feed, you grant other users permission to play and remix it with attribution.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Acceptable use
        </h2>
        <p>Don&apos;t use BeatDrop to distribute harmful, offensive, or infringing content. Don&apos;t abuse the platform or attempt to disrupt the service.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Subscriptions
        </h2>
        <p>Paid plans are billed monthly. You can cancel anytime. Refunds are handled on a case-by-case basis.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Limitation of liability
        </h2>
        <p>BeatDrop is provided &quot;as is.&quot; We do our best to keep the service running, but we can&apos;t guarantee 100% uptime.</p>
      </div>
    </motion.div>
  );
}

export default TermsPage;
