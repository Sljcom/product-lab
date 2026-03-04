import Link from 'next/link';
import Logo from '@/components/illustrations/Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-mist mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Logo className="h-7 w-auto" />
            <p className="text-sm text-haze max-w-xs">
              Verified reviews of landlords and rental properties. Know before you sign.
            </p>
          </div>

          <nav className="flex flex-col sm:flex-row gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-wide text-haze">Platform</p>
              <Link href="/search" className="text-sm text-storm hover:text-slate-dark transition-colors">Search</Link>
              <Link href="/review/new" className="text-sm text-storm hover:text-slate-dark transition-colors">Write a Review</Link>
              <Link href="/dashboard" className="text-sm text-storm hover:text-slate-dark transition-colors">Dashboard</Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-heading font-semibold uppercase tracking-wide text-haze">Legal</p>
              <Link href="/privacy" className="text-sm text-storm hover:text-slate-dark transition-colors">Privacy Policy</Link>
              <Link href="/privacy#terms" className="text-sm text-storm hover:text-slate-dark transition-colors">Terms of Use</Link>
            </div>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-mist flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-haze">
            &copy; {new Date().getFullYear()} RentRadar. Empowering renters with verified information.
          </p>
          <p className="text-xs text-haze">
            <span className="text-verified-green font-semibold">Renter-first</span> — always free to read reviews.
          </p>
        </div>
      </div>
    </footer>
  );
}
