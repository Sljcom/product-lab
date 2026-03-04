import Link from "next/link";
import MarketingHeader from "@/components/layout/MarketingHeader";
import Footer from "@/components/layout/Footer";
import Logo from "@/components/illustrations/Logo";
import { Calendar, Users, Camera, Receipt, Check, Star } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PetSitter Pro — Business Management for Independent Pet Sitters",
};

const FEATURES = [
  {
    icon: Users,
    title: "Client & Pet Profiles",
    description: "Store contact info, pet details, medications, feeding schedules, vet info, and key access notes — all in one place.",
  },
  {
    icon: Calendar,
    title: "Booking Calendar",
    description: "See your schedule at a glance. Add bookings, set recurring visits for regular clients, and manage your time.",
  },
  {
    icon: Camera,
    title: "Photo Visit Reports",
    description: "After each visit, send a beautiful photo report card to pet owners. Builds trust and delights clients.",
  },
  {
    icon: Receipt,
    title: "Invoicing & Payments",
    description: "Auto-generate invoices from completed bookings. Accept card payments online or log cash/check payments.",
  },
];

const TESTIMONIALS = [
  {
    quote: "I used to track everything in a spreadsheet. PetSitter Pro saves me hours every week. My clients love the visit report photos.",
    name: "Ashley M.",
    role: "Dog walker, Portland OR",
  },
  {
    quote: "Finally — business software that doesn't cost $40/month and isn't built for a 20-person team. This is exactly what I needed.",
    name: "Carlos R.",
    role: "Pet sitter, Austin TX",
  },
  {
    quote: "The invoice feature alone is worth it. I used to hate billing clients. Now I just tap a button and they get an email with a payment link.",
    name: "Priya K.",
    role: "Pet sitter, Chicago IL",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingHeader />
      <main>
        {/* Hero */}
        <section className="bg-white py-20 sm:py-28 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Star size={14} fill="currentColor" aria-hidden="true" />
              Built for independent pet sitters
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-900 leading-tight mb-6">
              Run your pet sitting business
              <span className="text-teal"> like a pro</span>
            </h1>
            <p className="text-lg sm:text-xl text-warm-600 max-w-2xl mx-auto mb-8">
              Client profiles, booking calendar, photo visit reports, invoicing, and payments — everything a solo pet sitter needs at $12/mo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-teal text-white font-bold px-8 py-4 rounded-2xl text-lg hover:bg-teal-dark transition-colors shadow-sm"
              >
                Start for free
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 text-warm-600 font-semibold px-8 py-4 rounded-2xl text-lg hover:text-warm-900 transition-colors"
              >
                Sign in
              </Link>
            </div>
            <p className="text-sm text-warm-400 mt-4">No credit card required &bull; Free to start</p>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 px-4 bg-warm-100">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-warm-900 mb-3">Everything you need to run your business</h2>
              <p className="text-warm-600 max-w-xl mx-auto">No payroll, no team management, no bloat. Just the tools a solo pet sitter actually uses.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div key={title} className="bg-white rounded-2xl shadow-card p-6">
                  <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-teal" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg text-warm-900 mb-2">{title}</h3>
                  <p className="text-warm-600 text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-warm-900 mb-3">Built for the way you work</h2>
            <p className="text-warm-600 mb-12">Most business software is designed for companies with staff. We built PetSitter Pro for the sitter who&apos;s running their whole business from their phone.</p>
            <div className="grid sm:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Add clients & pets", desc: "Store everything you need — contact info, pet details, vet numbers, feeding schedules." },
                { step: "2", title: "Book & send reports", desc: "Schedule visits, check in with GPS, and send photo reports clients love." },
                { step: "3", title: "Invoice & get paid", desc: "Auto-generate invoices from bookings. Clients pay online — you get paid fast." },
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center">
                  <div className="h-12 w-12 rounded-full bg-teal text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                    {step}
                  </div>
                  <h3 className="font-bold text-warm-900 mb-2">{title}</h3>
                  <p className="text-sm text-warm-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 bg-warm-100">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-warm-900 mb-12">Pet sitters love PetSitter Pro</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {TESTIMONIALS.map(({ quote, name, role }) => (
                <div key={name} className="bg-white rounded-2xl shadow-card p-6">
                  <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-amber-pro" fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-warm-700 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
                  <div>
                    <p className="font-bold text-warm-900 text-sm">{name}</p>
                    <p className="text-xs text-warm-600">{role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-warm-900 mb-2">Simple, honest pricing</h2>
              <p className="text-warm-600">No surprise fees. Cancel anytime.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Free */}
              <div className="bg-warm-100 rounded-2xl p-6">
                <h3 className="font-bold text-xl text-warm-900 mb-1">Free</h3>
                <p className="text-3xl font-bold text-warm-900 mb-1">$0</p>
                <p className="text-sm text-warm-600 mb-5">forever</p>
                <ul className="space-y-2 mb-6">
                  {["Up to 5 clients", "Basic booking calendar", "Visit reports (text only)", "Manual payment logging"].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-warm-700">
                      <Check size={14} className="text-success shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="block text-center bg-warm-200 text-warm-900 font-semibold px-4 py-2.5 rounded-xl hover:bg-warm-300 transition-colors text-sm">
                  Get started free
                </Link>
              </div>
              {/* Pro */}
              <div className="bg-teal rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-amber-pro text-white text-xs font-bold px-2 py-0.5 rounded-full">POPULAR</div>
                <h3 className="font-bold text-xl mb-1">Pro</h3>
                <p className="text-3xl font-bold mb-0.5">$12<span className="text-teal-light text-lg font-normal">/mo</span></p>
                <p className="text-sm text-teal-light mb-5">$108/yr (save 25%)</p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Unlimited clients & bookings",
                    "Photo visit reports (5 photos/visit)",
                    "Online invoice payments via Stripe",
                    "Client self-booking page",
                    "Priority support",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white">
                      <Check size={14} className="text-teal-light shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="block text-center bg-white text-teal font-bold px-4 py-2.5 rounded-xl hover:bg-teal-50 transition-colors text-sm">
                  Start free, upgrade anytime
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-teal">
          <div className="max-w-3xl mx-auto text-center">
            <Logo size="md" className="justify-center mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Stop managing your business on spreadsheets</h2>
            <p className="text-teal-light mb-8">Join pet sitters who use PetSitter Pro to run a more professional, stress-free business.</p>
            <Link href="/signup" className="inline-flex items-center gap-2 bg-white text-teal font-bold px-8 py-4 rounded-2xl hover:bg-warm-50 transition-colors text-lg">
              Start for free today
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
