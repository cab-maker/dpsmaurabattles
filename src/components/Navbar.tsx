'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldCheck, Zap, Plus } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Battles', href: '/battles' },
    { name: 'Rankings', href: '/leaderboard' },
    { name: 'Memes', href: '/memes' },
    { name: 'Group Chat', href: '/gc', badge: 'GC' },
    { name: 'Call', href: '/call', badge: 'LIVE' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#06040d]/95 backdrop-blur-md border-b-2 border-[#a855f7]/60 shadow-[0_4px_30px_rgba(168,85,247,0.2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          <Link href="/" className="flex items-center gap-2 group select-none shrink-0" aria-current={pathname === '/' ? 'page' : undefined}>
            <Zap className="w-6 h-6 text-[#39ff14] fill-[#39ff14] group-hover:rotate-12 transition-transform shrink-0" aria-hidden="true" />
            <span className="text-2xl sm:text-[28px] ppv-title whitespace-nowrap">
              AURA BATTLES
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`text-lg uppercase transition-all flex items-center gap-1.5 px-1 py-1 border-b-2 whitespace-nowrap ${
                    active
                      ? 'text-white border-[#39ff14]'
                      : 'text-neutral-200 border-transparent hover:text-white hover:border-[#a855f7]'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-sm border ${
                        item.badge === 'LIVE'
                          ? 'bg-black border-[#39ff14] text-white'
                          : 'bg-black border-[#a855f7] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('aura_unlocked_session');
                localStorage.removeItem('aura_unlocked');
                window.location.reload();
              }}
              title="Switch back to Robert's Plumbing Cover"
              className="px-3 py-1.5 rounded-sm bg-black hover:bg-[#140b24] border border-[#a855f7]/60 text-xs sm:text-sm text-white cursor-pointer transition-colors whitespace-nowrap"
            >
              PLUMBING COVER
            </button>

            <Link
              href="/admin"
              title="Admin Control"
              aria-label="Admin Portal"
              className={`p-2 rounded-sm border transition-all shrink-0 ${
                pathname.startsWith('/admin')
                  ? 'bg-[#a855f7]/30 border-[#39ff14] text-white'
                  : 'bg-black/70 border-white/25 text-white hover:border-[#39ff14]'
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
            </Link>

            <Link
              href="/submit"
              className="ppv-btn-green px-4 py-1.5 rounded-sm text-base gap-1 active:scale-95 whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>NEW BATTLE</span>
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/submit"
              className="ppv-btn-green px-3 py-1 rounded-sm text-base"
            >
              + BATTLE
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm border border-[#a855f7]/60 bg-black text-white cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[#39ff14]/60 bg-[#07050d] px-5 pt-4 pb-6 space-y-2 animate-ppv-enter">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-2 px-3 rounded-sm text-xl border ${
                  active
                    ? 'bg-[#a855f7]/25 border-[#39ff14] text-white'
                    : 'border-white/10 text-white hover:bg-white/5'
                }`}
              >
                <span>{item.name}</span>
                {item.badge && (
                  <span className="text-xs px-2 py-0.5 rounded-sm bg-black border border-[#39ff14] text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('aura_unlocked_session');
                localStorage.removeItem('aura_unlocked');
                window.location.reload();
              }}
              className="text-base text-white px-3 py-1 rounded-sm bg-black border border-[#a855f7]/60"
            >
              Plumbing Cover
            </button>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg text-white border border-[#39ff14] px-3 py-1 rounded-sm"
            >
              ADMIN
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
