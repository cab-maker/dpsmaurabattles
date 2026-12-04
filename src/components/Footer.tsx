'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname === '/gc' || pathname === '/call') {
    return null;
  }

  return (
    <footer className="border-t-2 border-[#a855f7]/50 bg-[#050408] mt-12 sm:mt-16 py-8 sm:py-10 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] sm:pb-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 text-center sm:text-left">
        
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#39ff14] fill-[#39ff14] shrink-0" aria-hidden="true" />
          <span className="text-xl sm:text-2xl ppv-title whitespace-nowrap">AURA BATTLES</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-base sm:text-lg text-white">
          <Link href="/battles" className="hover:underline py-1.5 px-1 inline-flex items-center min-h-[44px]">Battles</Link>
          <Link href="/leaderboard" className="hover:underline py-1.5 px-1 inline-flex items-center min-h-[44px]">Rankings</Link>
          <Link href="/memes" className="hover:underline py-1.5 px-1 inline-flex items-center min-h-[44px]">Memes</Link>
          <Link href="/submit" className="hover:underline py-1.5 px-1 inline-flex items-center min-h-[44px]">Start Battle</Link>
          <Link href="/admin" className="hover:underline py-1.5 px-1 inline-flex items-center min-h-[44px]">Admin</Link>
        </div>

        <p className="text-sm sm:text-base text-neutral-300">
          © 2026 DPSM AURA ARENA
        </p>

      </div>
    </footer>
  );
}
