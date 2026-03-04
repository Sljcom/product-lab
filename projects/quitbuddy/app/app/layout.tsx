import type { Metadata } from 'next';
import '@fontsource/fraunces/300.css';
import '@fontsource/fraunces/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import './globals.css';
import { CookieConsent } from '@/components/CookieConsent';
import { DevToolsPanel } from '@/components/DevToolsPanel';

export const metadata: Metadata = {
  title: 'QuitBuddy — Quit anything, together',
  description:
    'A private, judgment-free peer support community for quitting any habit — smoking, social media, sugar, alcohol, and more.',
  keywords: [
    'quit smoking app',
    'quit any habit',
    'habit support community',
    'anonymous support group',
    'sober community',
  ],
  openGraph: {
    title: 'QuitBuddy — Quit anything, together',
    description:
      'Private, anonymous peer support for quitting any habit. Daily check-ins, milestone badges, and real human accountability.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <CookieConsent />
        <DevToolsPanel />
      </body>
    </html>
  );
}
