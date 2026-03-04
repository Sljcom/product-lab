import Link from "next/link";
import {
  FileCheck2, QrCode, Shield, Zap, Users, CheckCircle2,
  Layers, MapPin, Heart, Leaf, ChevronRight,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import MarketingHeader from "@/components/layout/MarketingHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CookieConsent from "@/components/CookieConsent";
import TrustStats from "@/components/landing/TrustStats";
import Testimonials from "@/components/landing/Testimonials";
import LandingFAQ from "@/components/landing/LandingFAQ";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-snow">
      <MarketingHeader />

      {/* Hero */}
      <section className="py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-warning-light text-warning text-xs font-medium mb-6">
            <Shield className="h-3.5 w-3.5" />
            EU Digital Product Passport regulation starts 2026
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-6">
            Digital Product Passports
            <br />
            <span className="text-forge-teal">for small brands</span>
          </h1>
          <p className="text-lg text-charcoal max-w-2xl mx-auto mb-8">
            Create EU-compliant product passports in minutes. Enter your product details,
            get a hosted passport page and printable QR code. No enterprise software required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Start Free — 10 Products
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#demo">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                See a Demo Passport
              </Button>
            </Link>
          </div>
          <p className="text-xs text-slate mt-4">
            Free forever for up to 10 products. No credit card required.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white border-y border-cloud">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-12">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: FileCheck2,
                title: "1. Fill in your product details",
                description:
                  "Our guided wizard walks you through materials, origin, care instructions, and sustainability info — in plain language.",
              },
              {
                icon: Shield,
                title: "2. Auto-validate compliance",
                description:
                  "PassportForge checks your data against ESPR requirements and flags anything missing before the regulation deadline.",
              },
              {
                icon: QrCode,
                title: "3. Share via QR code",
                description:
                  "Get a beautiful hosted passport page and printable QR code. Attach it to your products — consumers scan and see everything.",
              },
            ].map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto w-14 h-14 rounded-card bg-forge-teal-light flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-forge-blue" />
                </div>
                <h3 className="font-medium text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-slate">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust stats */}
      <TrustStats />

      {/* Demo passport preview */}
      <section id="demo" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-4">
            What your customers see
          </h2>
          <p className="text-center text-slate mb-12 max-w-xl mx-auto">
            When a customer scans the QR code, they see a beautiful, branded passport page
            with all the details about your product.
          </p>

          <Card className="max-w-lg mx-auto overflow-hidden" padding="lg">
            <div className="h-1 -mt-6 -mx-6 mb-6 bg-gradient-to-r from-forge-teal via-forge-blue to-forge-teal" />
            <p className="text-sm text-ink font-medium mb-1">Artisan Studio</p>
            <h3 className="font-serif text-xl text-ink mb-3">Organic Cotton Tote Bag</h3>
            <p className="text-sm text-charcoal mb-6">
              Hand-sewn from 100% GOTS-certified organic cotton, sourced from family farms
              in Northern India.
            </p>

            <div className="space-y-5">
              <DemoSection icon={Layers} title="Materials">
                <div className="flex h-3 rounded-pill overflow-hidden mb-2">
                  <div className="w-[85%] bg-[#62B6CB]" />
                  <div className="w-[10%] bg-[#2D6A4F]" />
                  <div className="w-[5%] bg-[#CAA53D]" />
                </div>
                <div className="flex justify-between text-xs text-slate">
                  <span>Organic Cotton 85%</span>
                  <span>Hemp 10%</span>
                  <span>Metal 5%</span>
                </div>
              </DemoSection>

              <DemoSection icon={MapPin} title="Origin">
                <p className="text-sm text-charcoal">Made in Lisbon, Portugal</p>
              </DemoSection>

              <DemoSection icon={Heart} title="Care">
                <div className="flex flex-wrap gap-1.5">
                  {["Machine wash cold", "Hang dry", "Do not bleach"].map((c) => (
                    <span key={c} className="px-2 py-0.5 text-xs rounded-pill bg-mist text-charcoal">
                      {c}
                    </span>
                  ))}
                </div>
              </DemoSection>

              <DemoSection icon={Leaf} title="Sustainability">
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-pill bg-success-light text-leaf-green">
                    <CheckCircle2 className="h-3 w-3" />
                    GOTS Certified
                  </span>
                </div>
              </DemoSection>
            </div>

            <div className="mt-6 pt-4 border-t border-cloud text-center">
              <p className="text-[10px] text-slate">
                Verified by PassportForge
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 px-4 bg-white border-y border-cloud">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-12">
            Why PassportForge?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-sm font-semibold text-error mb-3">Enterprise DPP tools</h3>
              <ul className="space-y-2 text-sm text-charcoal">
                <li className="flex items-start gap-2">
                  <span className="text-error mt-0.5">-</span>
                  $500+/month pricing
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error mt-0.5">-</span>
                  Complex onboarding, PIM integration required
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error mt-0.5">-</span>
                  Designed for brands with 1000+ SKUs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-error mt-0.5">-</span>
                  Months of setup time
                </li>
              </ul>
            </Card>
            <Card className="border-forge-teal/30">
              <h3 className="text-sm font-semibold text-forge-blue mb-3">PassportForge</h3>
              <ul className="space-y-2 text-sm text-charcoal">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                  Free for 10 products, $9/month for unlimited
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                  Guided wizard — no technical knowledge needed
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                  Built for artisans with 10-500 SKUs
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                  Create your first passport in 10 minutes
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Features grid */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink text-center mb-12">
            Everything you need for EU compliance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Guided wizard", desc: "Step-by-step product data entry in plain language" },
              { icon: Shield, title: "ESPR validation", desc: "Auto-check compliance against EU regulations" },
              { icon: QrCode, title: "QR codes", desc: "Print-ready QR codes for every product" },
              { icon: Layers, title: "Material tracking", desc: "Visual composition charts and sourcing data" },
              { icon: Users, title: "Brand storytelling", desc: "Passport pages that double as marketing assets" },
              { icon: FileCheck2, title: "Bulk import", desc: "CSV upload for multiple products at once" },
            ].map((feature) => (
              <Card key={feature.title} hover>
                <feature.icon className="h-6 w-6 text-forge-blue mb-3" />
                <h3 className="font-medium text-ink mb-1">{feature.title}</h3>
                <p className="text-sm text-slate">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <LandingFAQ />

      {/* CTA */}
      <section className="py-16 px-4 bg-forge-blue">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-white mb-4">
            Ready to get compliant?
          </h2>
          <p className="text-forge-teal mb-8">
            Start creating Digital Product Passports today — free for up to 10 products.
          </p>
          <Link href="/signup">
            <Button variant="accent" size="lg">
              Get Started Free
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
      <CookieConsent />
    </div>
  );
}

function DemoSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-cloud">
        <Icon className="h-3.5 w-3.5 text-forge-teal" />
        <h4 className="text-xs font-medium text-ink">{title}</h4>
      </div>
      {children}
    </div>
  );
}
