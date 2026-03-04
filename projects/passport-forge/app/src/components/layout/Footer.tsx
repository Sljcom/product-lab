import Link from "next/link";
import Logo from "@/components/brand/Logo";

function Footer() {
  return (
    <footer className="bg-white border-t border-cloud py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo size="sm" />
            <p className="mt-3 text-sm text-slate">
              Simple, affordable Digital Product Passports for small brands and artisan makers.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink mb-3">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/pricing" className="text-sm text-slate hover:text-forge-blue transition-colors">Pricing</Link></li>
              <li><Link href="/blog" className="text-sm text-slate hover:text-forge-blue transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-slate hover:text-forge-blue transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-slate hover:text-forge-blue transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink mb-3">Support</h3>
            <ul className="space-y-2">
              <li><a href="mailto:support@passportforge.com" className="text-sm text-slate hover:text-forge-blue transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-cloud">
          <p className="text-xs text-slate text-center">
            &copy; {new Date().getFullYear()} PassportForge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
