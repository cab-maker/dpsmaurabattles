'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldCheck, Zap, Plus } from 'lucide-react';
import ScrollProgressBar from '@/components/ScrollProgressBar';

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
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-50 w-full bg-[#06040d]/95 backdrop-blur-md border-b-2 border-[#a855f7]/60 shadow-[0_4px_30px_rgba(168,85,247,0.2)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 min-h-16 py-2 sm:py-0 sm:min-h-20">
          
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 group select-none min-w-0 shrink-0" aria-current={pathname === '/' ? 'page' : undefined}>
            <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-[#39ff14] fill-[#39ff14] group-hover:rotate-12 transition-transform shrink-0" aria-hidden="true" />
            <span className="text-[17px] min-[380px]:text-xl sm:text-[28px] ppv-title whitespace-nowrap">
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

          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <Link
              href="/submit"
              className="ppv-btn-green px-2.5 sm:px-3 py-1.5 rounded-sm text-xs min-[380px]:text-sm whitespace-nowrap min-h-[44px]"
            >
              + BATTLE
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-sm border border-[#a855f7]/60 bg-black text-white cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[#39ff14]/60 bg-[#07050d] px-4 pt-4 pb-6 space-y-2 max-h-[calc(100dvh-4rem)] overflow-y-auto animate-ppv-enter">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between min-h-[48px] py-2.5 px-3.5 rounded-sm text-lg border ${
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

          <div className="pt-4 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('aura_unlocked_session');
                localStorage.removeItem('aura_unlocked');
                window.location.reload();
              }}
              className="text-sm text-white px-3.5 py-2 min-h-[44px] rounded-sm bg-black border border-[#a855f7]/60 cursor-pointer"
            >
              Plumbing Cover
            </button>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base text-white border border-[#39ff14] px-4 py-2 min-h-[44px] inline-flex items-center rounded-sm"
            >
              ADMIN
            </Link>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
