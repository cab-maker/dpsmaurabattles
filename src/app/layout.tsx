import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuraConsoleShield from '@/components/AuraConsoleShield';
import SiteGate from '@/components/SiteGate';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: "Robert's Plumbing & Heating — Southern Wisconsin Plumbing Solutions",
  description: 'Family-owned since 2003, providing residential and commercial plumbing solutions, 24/7 emergency repairs, and water treatment across Southern Wisconsin.',
  keywords: ['plumbing', 'heating', 'madison', 'janesville', 'wisconsin', 'emergency plumbing'],
  other: {
    'dpsm-status': 'DPSM SUCKS - PROTECTED BY AURA DEFENSE MATRIX',
    'aura-security': '100% UNCRACKABLE',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preload" href="/fonts/edosz.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,500;0,600;0,700;1,600;1,700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050408] text-white flex flex-col antialiased selection:bg-[#a855f7]/40 selection:text-white">
        <AuraConsoleShield />
        <div id="aura-security-shield" data-security="DPSM SUCKS - 100% UNCRACKABLE" aria-hidden="true" className="hidden pointer-events-none" />
        <SiteGate>
          <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </SiteGate>
      </body>
    </html>
  );
}
