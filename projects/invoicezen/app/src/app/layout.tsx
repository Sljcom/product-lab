import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { DevToolsPanel } from '@/components/DevToolsPanel';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "InvoiceZen — Dead-Simple Invoicing for Freelancers",
    template: "%s | InvoiceZen",
  },
  description: "Create a professional invoice in 60 seconds. Free for up to 5 invoices/month. No accounting degree required.",
  openGraph: {
    title: "InvoiceZen — Dead-Simple Invoicing for Freelancers",
    description: "Create a professional invoice in 60 seconds. Free for up to 5 invoices/month.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <DevToolsPanel />
      </body>
    </html>
  );
}
