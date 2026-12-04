import type { Metadata } from 'next';
import { Inter, Work_Sans, Rubik_Distressed, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuraConsoleShield from '@/components/AuraConsoleShield';
import SiteGate from '@/components/SiteGate';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-work-sans',
  display: 'swap',
});

const rubikDistressed = Rubik_Distressed({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-grunge',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-sports',
  display: 'swap',
});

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
    <html lang="en" className={`dark scroll-smooth ${inter.variable} ${workSans.variable} ${rubikDistressed.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen bg-[#050408] text-[#f4f4f6] flex flex-col antialiased selection:bg-[#a855f7]/40 selection:text-[#39ff14]">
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
