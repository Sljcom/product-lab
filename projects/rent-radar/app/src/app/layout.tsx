import type { Metadata } from 'next';
import { DM_Sans, Inter } from 'next/font/google';
import './globals.css';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import CookieConsent from '@/components/CookieConsent';
import { ToastProvider } from '@/components/ui/Toast';
import Providers from './providers';
import { DevToolsPanel } from '@/components/DevToolsPanel';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RentRadar — Verified Landlord & Rental Reviews',
  description:
    'Read and write verified reviews of landlords, buildings, and neighborhoods. Know before you sign your lease. 44M+ renters deserve better information.',
  keywords: 'landlord reviews, rental reviews, tenant reviews, apartment reviews, rental property ratings',
  openGraph: {
    title: 'RentRadar — Verified Landlord & Rental Reviews',
    description: 'Know your landlord before you sign. Verified tenant reviews for apartments and rental properties.',
    type: 'website',
    siteName: 'RentRadar',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RentRadar — Verified Landlord Reviews',
    description: 'Know your landlord before you sign.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-fog text-slate-dark antialiased">
        <Providers>
          <ToastProvider>
            <NavBar />
            {children}
            <Footer />
            <CookieConsent />
            <DevToolsPanel />
          </ToastProvider>
        </Providers>
      </body>
    </html>
  );
}
