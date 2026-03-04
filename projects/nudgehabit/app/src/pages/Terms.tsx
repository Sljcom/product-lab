import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function Terms() {
  const navigate = useNavigate();
  return (
    <div className="px-4 py-6 max-w-lg mx-auto prose prose-sm dark:prose-invert">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-4 no-underline" aria-label="Go back">
        <ArrowLeft className="size-4" /> Back
      </button>
      <h1>Terms of Service</h1>
      <p className="text-sm text-gray-500">Last updated: February 2026</p>

      <h2>Overview</h2>
      <p>
        NudgeHabit is a habit tracking application. By using the app, you agree to these terms.
      </p>

      <h2>Free & Pro Plans</h2>
      <p>
        The free tier includes core features (up to 5 habits, consistency score, grace days, basic garden).
        Pro features (unlimited habits, analytics, custom themes, cloud sync) require a paid subscription.
      </p>

      <h2>Subscriptions</h2>
      <ul>
        <li>Monthly and annual plans auto-renew until cancelled</li>
        <li>Lifetime plans are a one-time purchase</li>
        <li>Cancel anytime — you keep Pro access until the end of your billing period</li>
        <li>Refunds handled per Stripe's refund policy</li>
      </ul>

      <h2>Your Data</h2>
      <p>
        You own your data. We never sell or share it. See our Privacy Policy for details on data handling.
      </p>

      <h2>Acceptable Use</h2>
      <p>
        Don't abuse the service, attempt to access other users' data, or use automated tools to
        create accounts or manipulate the app.
      </p>

      <h2>Disclaimer</h2>
      <p>
        NudgeHabit is provided "as is." We do our best to keep the app reliable, but we can't
        guarantee 100% uptime or data preservation. Keep local backups of important data using the
        export feature.
      </p>

      <h2>Contact</h2>
      <p>Questions? Open an issue on our GitHub repository or email hello@nudgehabit.app.</p>
    </div>
  );
}

export default Terms;
