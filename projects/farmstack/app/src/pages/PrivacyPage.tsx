export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1
        className="text-3xl font-extrabold text-meadow-700 mb-2"
        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        Privacy Policy
      </h1>
      <p className="text-sm text-soil-400 mb-8">Last updated: 2026-02-17</p>

      <div className="prose prose-sm max-w-none text-soil-600 space-y-6">
        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>What we collect</h2>
          <p>
            FarmStack stores your farm state (crops, coins, progress) in your browser's{" "}
            <strong>localStorage</strong> — this data never leaves your device unless you choose to share
            your farm code. We do not collect your name, email, IP address, or any personally
            identifiable information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Cookies</h2>
          <p>
            FarmStack uses only <strong>essential localStorage entries</strong> to save your game state.
            No tracking cookies. No advertising cookies. No third-party cookies of any kind.
          </p>
          <p>
            If you decline cookies, your farm progress will not be saved between sessions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Analytics</h2>
          <p>
            FarmStack does not currently use any analytics services. If we add analytics in the future,
            we will ask for your explicit consent before activating them.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Third parties</h2>
          <p>
            We do not sell, share, or transfer your data to any third parties.
            We do not use advertising networks or data brokers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Your rights (GDPR)</h2>
          <p>
            Under GDPR, you have the right to access, correct, and delete your data. Since all data is
            stored in your browser's localStorage, you can delete it at any time by:
          </p>
          <ul className="list-disc list-inside mt-2 text-sm text-soil-500">
            <li>Opening browser settings → Clear browsing data → Cookies and site data</li>
            <li>Or using the "Reset game" option in the game settings</li>
          </ul>
          <p>
            There is no data held on our servers to delete — your farm lives only on your device.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Contact</h2>
          <p>
            If you have privacy questions or concerns, please contact us at:{" "}
            <a href="mailto:privacy@farmstack.example" className="text-meadow-600 hover:underline">
              privacy@farmstack.example
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
