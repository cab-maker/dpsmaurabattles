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
          
          {/* PPV Distressed Grunge Brand */}
          <Link href="/" className="flex items-center gap-2 group select-none" aria-current={pathname === '/' ? 'page' : undefined}>
            <Zap className="w-6 h-6 text-[#39ff14] fill-[#39ff14] drop-shadow-[0_0_12px_rgba(57,255,20,0.9)] group-hover:rotate-12 transition-transform" aria-hidden="true" />
            <span className="text-2xl sm:text-3xl ppv-title-green">
              AURA
            </span>
            <span className="text-2xl sm:text-3xl ppv-title">
              BATTLES
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`ppv-sub text-sm transition-all flex items-center gap-1.5 px-1 py-1 border-b-2 ${
                    active
                      ? 'text-[#39ff14] border-[#39ff14] drop-shadow-[0_0_10px_rgba(57,255,20,0.6)]'
                      : 'text-neutral-200 border-transparent hover:text-[#d8b4fe] hover:border-[#a855f7]'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-sm font-black not-italic tracking-wider ${
                        item.badge === 'LIVE'
                          ? 'bg-[#39ff14] text-black'
                          : 'bg-[#a855f7]/30 text-[#d8b4fe] border border-[#a855f7]/60'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('aura_unlocked_session');
                localStorage.removeItem('aura_unlocked');
                window.location.reload();
              }}
              title="Switch back to Robert's Plumbing Cover"
              className="px-2.5 py-1 rounded-sm bg-black hover:bg-[#140b24] border border-[#a855f7]/40 text-[10px] font-mono font-bold text-neutral-300 hover:text-[#39ff14] cursor-pointer transition-colors"
            >
              PLUMBING COVER
            </button>

            <Link
              href="/admin"
              title="Admin Control"
              aria-label="Admin Portal"
              className={`p-2 rounded-sm border transition-all ${
                pathname.startsWith('/admin')
                  ? 'bg-[#a855f7]/25 border-[#39ff14] text-[#39ff14]'
                  : 'bg-black/60 border-white/15 text-neutral-300 hover:text-white hover:border-[#a855f7]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>

            <Link
              href="/submit"
              className="ppv-btn-green px-4 py-2 rounded-sm text-xs flex items-center gap-1 active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span>NEW BATTLE</span>
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/submit"
              className="ppv-btn-green px-3 py-1.5 rounded-sm text-xs"
            >
              + BATTLE
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm border border-[#a855f7]/50 bg-black text-white hover:text-[#39ff14] cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[#39ff14]/50 bg-[#07050d] px-5 pt-4 pb-6 space-y-2">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-2.5 px-3 rounded-sm ppv-sub text-base border ${
                  active
                    ? 'bg-[#a855f7]/20 border-[#39ff14] text-[#39ff14]'
                    : 'border-white/5 text-white hover:bg-white/5'
                }`}
              >
                <span>{item.name}</span>
                {item.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#39ff14] text-black not-italic font-black">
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
              className="text-xs font-mono text-[#39ff14] font-bold"
            >
              🔧 Switch to Plumbing Cover
            </button>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="ppv-sub text-xs text-[#d8b4fe] hover:text-white border border-[#a855f7]/50 px-3 py-1 rounded-sm"
            >
              ADMIN
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
