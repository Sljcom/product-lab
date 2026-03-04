import { PageContainer } from "@/components/layout/PageContainer";

export function TermsPage() {
  return (
    <PageContainer>
      <article className="prose prose-sm max-w-none">
        <h1>Terms of Service</h1>
        <p className="text-sm text-gray-500">Last updated: February 2026</p>

        <h2>Acceptance</h2>
        <p>By using TripKit, you agree to these terms. If you don't agree, don't use the service.</p>

        <h2>Your Account</h2>
        <p>You're responsible for your account security. Use a strong password and don't share your credentials.</p>

        <h2>Your Data</h2>
        <p>You own your data. We don't claim ownership of trips, activities, or content you create. See our Privacy Policy for how we handle your data.</p>

        <h2>Acceptable Use</h2>
        <p>Don't use TripKit for illegal purposes, spam, harassment, or any activity that violates others' rights.</p>

        <h2>Service Availability</h2>
        <p>We strive for high uptime but don't guarantee 100% availability. The offline feature helps ensure you can access your data even without internet.</p>

        <h2>Limitation of Liability</h2>
        <p>TripKit is provided "as is." We're not liable for trip planning outcomes, travel arrangements, or financial decisions made using the platform.</p>

        <h2>Changes</h2>
        <p>We may update these terms. Continued use after changes constitutes acceptance.</p>
      </article>
    </PageContainer>
  );
}
