import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function Privacy() {
  const navigate = useNavigate();
  return (
    <div className="px-4 py-6 max-w-lg mx-auto prose prose-sm dark:prose-invert">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-4 no-underline" aria-label="Go back">
        <ArrowLeft className="size-4" /> Back
      </button>
      <h1>Privacy Policy</h1>
      <p className="text-sm text-gray-500">Last updated: February 2026</p>

      <h2>What We Collect</h2>
      <p>
        NudgeHabit is a <strong>local-first</strong> application. By default, all your data (habits,
        entries, settings) is stored only on your device using IndexedDB. We do not collect, track,
        or transmit your data unless you explicitly opt in to cloud sync.
      </p>

      <h3>Without an Account (Default)</h3>
      <ul>
        <li>All data stays on your device</li>
        <li>No personal information collected</li>
        <li>No analytics or tracking cookies</li>
        <li>Essential cookies only (consent state, theme preference)</li>
      </ul>

      <h3>With an Account (Optional)</h3>
      <p>If you create an account for cloud sync, we store:</p>
      <ul>
        <li>Email address (for authentication)</li>
        <li>Habit data, entries, and settings (for sync)</li>
        <li>Subscription status (if Pro)</li>
      </ul>
      <p>This data is stored in Supabase (PostgreSQL) with row-level security. Only you can access your data.</p>

      <h2>Cookies & Storage</h2>
      <p>We use only essential browser storage:</p>
      <ul>
        <li><strong>localStorage:</strong> Theme preference, settings, cookie consent state</li>
        <li><strong>IndexedDB:</strong> Habit data, entries, grace days (your core app data)</li>
      </ul>
      <p>We do not use analytics cookies, tracking pixels, or third-party trackers.</p>

      <h2>Your Rights</h2>
      <ul>
        <li><strong>Export:</strong> Download all your data as JSON from Settings</li>
        <li><strong>Delete:</strong> Delete all local data from Settings. If you have an account, deleting your account removes all server-side data too.</li>
        <li><strong>Access:</strong> All your data is visible to you in the app at all times</li>
      </ul>

      <h2>Third-Party Services</h2>
      <ul>
        <li><strong>Supabase:</strong> Authentication and database (only if you create an account)</li>
        <li><strong>Stripe:</strong> Payment processing (only if you upgrade to Pro). We never see or store your card details.</li>
        <li><strong>Vercel:</strong> Hosting (no data collection)</li>
      </ul>

      <h2>Contact</h2>
      <p>Questions about privacy? Open an issue on our GitHub repository or email privacy@nudgehabit.app.</p>
    </div>
  );
}

export default Privacy;
