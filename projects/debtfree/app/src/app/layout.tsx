import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { DevToolsPanel } from '@/components/DevToolsPanel';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'DebtFree — Turn Your Debt Into a Winnable Game', template: '%s | DebtFree' },
  description: 'The privacy-first debt payoff tracker. Compare strategies, visualize progress, celebrate milestones.',
  openGraph: {
    title: 'DebtFree',
    description: 'Turn your debt into a winnable game',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>{children}</Providers>
        <DevToolsPanel />
      </body>
    </html>
  );
}
