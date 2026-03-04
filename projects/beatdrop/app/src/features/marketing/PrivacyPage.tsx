import { motion } from "framer-motion";

function PrivacyPage() {
  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-12"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="font-heading text-3xl font-bold text-text-bright mb-6">
        Privacy Policy
      </h1>
      <div className="prose prose-invert prose-sm max-w-none text-text-body space-y-4">
        <p className="text-text-muted">Last updated: February 2026</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          What we collect
        </h2>
        <p>
          BeatDrop collects only the data necessary to provide our service:
        </p>
        <ul className="list-disc pl-5 text-text-muted space-y-1">
          <li>Email address and display name (if you create an account)</li>
          <li>Beat patterns and metadata you create and save</li>
          <li>Cookie consent preferences</li>
          <li>Anonymous usage analytics (only with your consent)</li>
        </ul>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          How we use your data
        </h2>
        <p>Your data is used to provide the BeatDrop service: saving beats, authentication, and community features. We never sell your data.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Cookies
        </h2>
        <p>Essential cookies (session, auth) are used without consent. Analytics cookies require your explicit opt-in.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Your rights
        </h2>
        <p>You can export all your data, delete your account, and change cookie preferences at any time from your settings page.</p>
        <h2 className="font-heading text-xl font-semibold text-text-bright">
          Contact
        </h2>
        <p>Questions about privacy? Reach us at privacy@beatdrop.app.</p>
      </div>
    </motion.div>
  );
}

export default PrivacyPage;
