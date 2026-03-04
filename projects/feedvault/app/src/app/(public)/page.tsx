import Link from "next/link";
import { Rss, Bookmark, Clock, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import PrivacyShield from "@/components/illustrations/PrivacyShield";

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Your content,<br />your rules.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          FeedVault combines RSS feeds, bookmarks, and read-later into one clean, private hub.
          No tracking. No ads. No data selling.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Link href="/signup">
            <Button variant="primary" size="lg">Get started free</Button>
          </Link>
          <Link href="/pricing">
            <Button variant="secondary" size="lg">See pricing</Button>
          </Link>
        </div>
        {/* App mockup */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 h-72 sm:h-96 flex items-center justify-center shadow-sm">
          <p className="text-gray-400 text-sm">App screenshot</p>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Everything you need to read the web</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center px-4">
            <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Rss className="h-6 w-6 text-indigo-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">RSS Feeds</h3>
            <p className="text-sm text-gray-600">Subscribe to any website or blog. Import from Feedly, Miniflux, or any OPML file. Get updates delivered to you.</p>
          </div>
          <div className="text-center px-4">
            <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Bookmark className="h-6 w-6 text-amber-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Bookmarks</h3>
            <p className="text-sm text-gray-600">Save any URL from across the web. Import from Pocket, Pinboard, or browser exports. Organize with collections and tags.</p>
          </div>
          <div className="text-center px-4">
            <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Clock className="h-6 w-6 text-emerald-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Read Later</h3>
            <p className="text-sm text-gray-600">Queue articles and bookmarks for when you have time. Track reading progress. Clear your queue with satisfaction.</p>
          </div>
        </div>
      </section>

      {/* Privacy Promise */}
      <section className="bg-indigo-700 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="shrink-0">
              <PrivacyShield className="opacity-80" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-amber-400" aria-hidden="true" />
                <span className="text-amber-400 font-semibold text-sm uppercase tracking-wide">Privacy Promise</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">
                We don&apos;t sell your data.<br />We don&apos;t track your reading.<br />We don&apos;t show ads.
              </h2>
              <p className="text-indigo-200">
                FeedVault makes money from subscriptions — your data is never the product.
                Essential auth cookies only. No tracking, no analytics without permission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Simple pricing</h2>
        <p className="text-gray-600 text-center mb-10">Start free. Upgrade when you&apos;re ready.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Free", price: "$0/mo", desc: "50 feeds, 500 bookmarks, 3 collections" },
            { name: "Plus", price: "$3/mo", desc: "Unlimited everything + full-text search, tags, highlights" },
            { name: "Pro", price: "$5/mo", desc: "Everything in Plus + advanced filters, stats, priority support" },
          ].map(({ name, price, desc }) => (
            <div key={name} className="rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-1">{name}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-2">{price}</p>
              <p className="text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center mt-6">
          <Link href="/pricing" className="text-indigo-600 hover:underline text-sm font-medium">
            See full plan comparison
          </Link>
        </p>
      </section>

      {/* Pocket migration callout */}
      <section className="bg-amber-50 border-y border-amber-200">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Coming from Pocket?</h2>
          <p className="text-gray-700 mb-6">
            Pocket shut down in 2025. Import your entire Pocket library in seconds —
            all your saved articles, links, and reading history come with you.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Free import", "Keeps original URLs", "No article limit"].map((f) => (
              <span key={f} className="inline-flex items-center gap-1.5 text-sm text-emerald-700">
                <CheckCircle className="h-4 w-4" aria-hidden="true" />
                {f}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/signup">
              <Button variant="primary" size="md">Import my Pocket data</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
