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
    <footer className="border-t-2 border-[#a855f7]/50 bg-[#050408] mt-16 py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#39ff14] fill-[#39ff14]" aria-hidden="true" />
          <span className="text-2xl ppv-title">AURA BATTLES</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-lg text-white">
          <Link href="/battles" className="hover:underline">Battles</Link>
          <Link href="/leaderboard" className="hover:underline">Rankings</Link>
          <Link href="/memes" className="hover:underline">Memes</Link>
          <Link href="/submit" className="hover:underline">Start Battle</Link>
          <Link href="/admin" className="hover:underline">Admin</Link>
        </div>

        <p className="text-base text-neutral-300">
          © 2026 DPSM AURA ARENA
        </p>

      </div>
    </footer>
  );
}
