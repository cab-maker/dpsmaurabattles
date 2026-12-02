'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { playUnlockSound } from '@/lib/sounds';
import RobertsPlumbingCover from '@/components/RobertsPlumbingCover';

const UNLOCK_KEY = 'ROBERTS_AURA';

export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isAnimatingAura, setIsAnimatingAura] = useState<boolean>(false);

  useEffect(() => {
    try {
      const sessionSaved = sessionStorage.getItem('aura_unlocked_session');
      if (sessionSaved === UNLOCK_KEY) {
        setIsUnlocked(true);
      } else {
        localStorage.removeItem('aura_unlocked');
        setIsUnlocked(false);
      }
    } catch {
      setIsUnlocked(false);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = isUnlocked
        ? 'Aura Battles — The School Arena'
        : "Robert's Plumbing & Heating — Southern Wisconsin Plumbing Solutions";
    }
  }, [isUnlocked]);

  const handleTriggerAura = () => {
    if (isAnimatingAura) return;
    setIsAnimatingAura(true);
    playUnlockSound();

    setTimeout(() => {
      try {
        sessionStorage.setItem('aura_unlocked_session', UNLOCK_KEY);
      } catch {
        // ignore
      }
      setIsUnlocked(true);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    }, 850);

    setTimeout(() => {
      setIsAnimatingAura(false);
    }, 1350);
  };

  return (
    <>
      {isUnlocked ? (
        children
      ) : (
        <RobertsPlumbingCover onTriggerAura={handleTriggerAura} />
      )}

      {/* Fullscreen Aura Burst Reveal Transition Overlay */}
      {isAnimatingAura && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex items-center justify-center bg-black/90 backdrop-blur-md animate-aura-wipe"
        >
          {/* Shockwave Ring 1 (Magenta/Lime Aura) */}
          <div className="absolute top-1/2 left-1/2 w-56 h-56 rounded-full border-4 border-[#ec008c] shadow-[0_0_80px_#ec008c] animate-aura-shockwave" />

          {/* Shockwave Ring 2 (Lime/Purple Aura) */}
          <div className="absolute top-1/2 left-1/2 w-56 h-56 rounded-full border-4 border-[#B2CF59] shadow-[0_0_80px_#a855f7] animate-aura-shockwave-delay" />

          {/* Center Ambient Glow */}
          <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#ec008c]/40 via-purple-600/35 to-[#B2CF59]/30 blur-[90px]" />

          {/* Slam Typography */}
          <div className="relative z-10 text-center px-6 animate-aura-text-slam select-none">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ec008c]/20 border border-[#ec008c]/50 text-[#ec008c] text-xs font-mono font-black uppercase tracking-widest mb-4">
              <Zap className="w-4 h-4 fill-[#ec008c]" />
              <span>AURA SURGE DETECTED</span>
              <Sparkles className="w-4 h-4" />
            </div>

            <div className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase text-white drop-shadow-[0_0_30px_rgba(236,0,140,0.8)]">
              +1,000,000 <span className="aura-text">AURA</span>
            </div>

            <p className="mt-3 text-sm sm:text-lg font-mono font-bold tracking-widest uppercase text-[#B2CF59]">
              ROBERT PLUMBING → ENTERING AURA BATTLES ARENA
            </p>
          </div>
        </div>
      )}
    </>
  );
}
