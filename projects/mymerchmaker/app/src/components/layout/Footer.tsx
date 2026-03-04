"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Send,
  ShieldCheck,
  Truck,
  Printer,
  Mail,
  CheckCircle,
} from "lucide-react";
import { MerchMakerLogo } from "@/components/MerchMakerLogo";
import {
  TwitterXIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";
import { APP_NAME, ROUTES } from "@/lib/constants";
import { PRODUCT_CATEGORIES } from "@/types/product";

const SOCIAL_LINKS = [
  { Icon: TwitterXIcon, href: "#", label: "Follow us on X" },
  { Icon: InstagramIcon, href: "#", label: "Follow us on Instagram" },
  { Icon: TikTokIcon, href: "#", label: "Follow us on TikTok" },
  { Icon: YouTubeIcon, href: "#", label: "Subscribe on YouTube" },
] as const;

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Secure Payments", desc: "SSL-encrypted checkout" },
  { icon: Truck, label: "Worldwide Shipping", desc: "Delivered to your door" },
  { icon: Printer, label: "Print on Demand", desc: "No minimum orders" },
] as const;

const FOOTER_PRODUCTS = PRODUCT_CATEGORIES.slice(0, 6);

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      {/* Trust badges bar */}
      <div className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.label} className="flex items-center justify-center gap-3 text-center sm:justify-start sm:text-left">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <badge.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{badge.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand + Newsletter column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <MerchMakerLogo size={28} />
              <span className="text-lg font-bold text-gray-900 dark:text-gray-100">{APP_NAME}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Turn your ideas into custom products with AI. Upload photos, generate designs from
              text prompts, and order personalized merchandise printed and shipped to your door.
            </p>

            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Stay in the loop</h3>
              <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
                Get notified about new products, AI features, and exclusive deals.
              </p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600"
                >
                  <CheckCircle className="h-4 w-4" />
                  Thanks for subscribing!
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
                      aria-label="Email address for newsletter"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Subscribe</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Products */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Products</h3>
              <ul className="mt-3 space-y-2.5">
                {FOOTER_PRODUCTS.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={ROUTES.category(cat.slug)}
                      className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={ROUTES.products}
                    className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
                  >
                    View All
                  </Link>
                </li>
              </ul>
            </div>

            {/* Create */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Create</h3>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link
                    href={ROUTES.products}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Start Designing
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.products}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    AI Text-to-Image
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.products}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Style Transfer
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.products}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Design Templates
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.myDesigns}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    My Designs
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.wishlist}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    My Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support & Account */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Support</h3>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link
                    href={ROUTES.orders}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.auth}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.settings}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Account Settings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300">
              Privacy
            </Link>
            <span className="text-gray-300" aria-hidden="true">|</span>
            <Link href="/terms" className="text-xs text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300">
              Terms
            </Link>
            <span className="text-gray-300" aria-hidden="true">|</span>
            <span className="text-xs text-gray-400">Powered by print-on-demand</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
