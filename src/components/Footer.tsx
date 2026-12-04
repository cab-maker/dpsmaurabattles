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
    <footer className="border-t-2 border-[#a855f7]/50 bg-[#050408] mt-16 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#39ff14] fill-[#39ff14]" aria-hidden="true" />
          <span className="text-xl ppv-title-green">AURA</span>
          <span className="text-xl ppv-title">BATTLES</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 ppv-sub text-xs sm:text-sm text-neutral-300">
          <Link href="/battles" className="hover:text-[#39ff14] transition-colors">Battles</Link>
          <Link href="/leaderboard" className="hover:text-[#39ff14] transition-colors">Rankings</Link>
          <Link href="/memes" className="hover:text-[#39ff14] transition-colors">Memes</Link>
          <Link href="/submit" className="hover:text-[#39ff14] transition-colors">Start Battle</Link>
          <Link href="/admin" className="hover:text-[#a855f7] transition-colors">Admin</Link>
        </div>

        <p className="text-xs font-mono text-neutral-400">
          © 2026 DPSM AURA ARENA
        </p>

      </div>
    </footer>
  );
}
